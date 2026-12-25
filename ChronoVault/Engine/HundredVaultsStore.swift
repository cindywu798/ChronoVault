import Foundation
import SwiftUI

enum VaultModal: Identifiable, Equatable {
    case clue
    case mechA
    case safe
    case door
    case hint

    var id: String {
        switch self {
        case .clue: return "clue"
        case .mechA: return "mechA"
        case .safe: return "safe"
        case .door: return "door"
        case .hint: return "hint"
        }
    }
}

enum VaultInventoryItem: String, Identifiable, Equatable, Hashable {
    case tool
    case keyHalfA
    case keyHalfB
    case masterKey

    var id: String { rawValue }
}

@MainActor
final class HundredVaultsStore: ObservableObject {
    @Published var completedRooms: Set<Int>
    @Published var unlockAllMode: Bool {
        didSet { UserDefaults.standard.set(unlockAllMode, forKey: Self.unlockAllKey) }
    }
    @Published var selectedChapter: Int = 1
    @Published var currentRoomNumber: Int = 1

    // Current room runtime state
    @Published var activeModal: VaultModal? = nil
    @Published var inventory: [VaultInventoryItem] = []
    @Published var selectedItem: VaultInventoryItem? = nil

    @Published var toolFound: Bool = false
    @Published var clueUnlocked: Bool = false
    @Published var mechASolved: Bool = false
    @Published var halfATaken: Bool = false
    @Published var primarySolved: Bool = false
    @Published var primaryLootTaken: Bool = false
    @Published var roomEscaped: Bool = false
    @Published var glintActive: Bool = false
    @Published var hintTier: Int = 1
    @Published var bannerText: String? = nil
    @Published var bannerPositive: Bool = false

    // Primary lock interactive buffers
    @Published var digitValues: [Int] = []
    @Published var wordIndices: [Int] = [] // 0..25 -> A..Z
    @Published var runeInput: [Int] = []
    @Published var organInput: [Int] = []
    @Published var pickedWeights: Set<Int> = []
    @Published var pickedCards: Set<Int> = []
    @Published var matrixRight: [Int] = []

    // Tactile mechanism buffers (disjoint from primary lock in dualLockCraft!)
    @Published var pipeRots: [Int] = []
    @Published var gearAngles: [Int] = []
    @Published var mazePos: Int = 0
    @Published var mazeHasRelic: Bool = false
    @Published var lightStates: [Bool] = []

    private var bannerTask: Task<Void, Never>?
    private var glintTask: Task<Void, Never>?

    private static let completedKey = "ChronoVault.vaults100.completed"
    private static let unlockAllKey = "ChronoVault.vaults100.unlockAll"
    private static let lastRoomKey = "ChronoVault.vaults100.lastRoom"

    init() {
        let saved = UserDefaults.standard.array(forKey: Self.completedKey) as? [Int] ?? []
        self.completedRooms = Set(saved)
        self.unlockAllMode = UserDefaults.standard.bool(forKey: Self.unlockAllKey)
        let last = UserDefaults.standard.integer(forKey: Self.lastRoomKey)
        let startNum = (1...100).contains(last) ? last : 1
        self.currentRoomNumber = startNum
        self.selectedChapter = ((startNum - 1) / 10) + 1
        loadRoom(startNum, announce: false)
    }

    var currentRoom: VaultRoomSpec {
        HundredVaultsCatalog.room(currentRoomNumber)
    }

    var highestUnlockedRoom: Int {
        if unlockAllMode { return 100 }
        let maxDone = completedRooms.max() ?? 0
        return min(100, maxDone + 1)
    }

    func isRoomUnlocked(_ number: Int) -> Bool {
        unlockAllMode || number <= highestUnlockedRoom || completedRooms.contains(number)
    }

    func completedCount(in chapter: Int) -> Int {
        let range = ((chapter - 1) * 10 + 1)...(chapter * 10)
        return completedRooms.filter { range.contains($0) }.count
    }

    func toggleUnlockAll(lang: AppLanguage) {
        unlockAllMode.toggle()
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        let msg = unlockAllMode
            ? LText("All 100 Vaults unlocked for free exploration!", "已开启全 100 室自由探索模式！").value(for: lang)
            : LText("Sequential progression restored.", "已恢复顺序闯关模式。").value(for: lang)
        showBanner(msg, positive: true)
    }

    func loadRoom(_ number: Int, announce: Bool = true, lang: AppLanguage = .en) {
        let clamped = max(1, min(100, number))
        currentRoomNumber = clamped
        selectedChapter = ((clamped - 1) / 10) + 1
        UserDefaults.standard.set(clamped, forKey: Self.lastRoomKey)

        let spec = HundredVaultsCatalog.room(clamped)
        activeModal = nil
        inventory = []
        selectedItem = nil
        toolFound = (spec.flow != .toolClueSafe)
        clueUnlocked = (spec.flow != .toolClueSafe)
        mechASolved = (spec.flow != .dualLockCraft)
        halfATaken = (spec.flow != .dualLockCraft)
        primarySolved = false
        primaryLootTaken = false
        roomEscaped = false
        hintTier = 1

        initBuffers(for: spec.primaryPuzzle)
        if let sec = spec.secondaryPuzzle {
            initBuffers(for: sec)
        }

        if announce {
            HapticsManager.shared.brassTap()
            SoundManager.shared.playBrassClick()
            showBanner(spec.roomTitle.value(for: lang), positive: false)
        }
    }

    private func initBuffers(for puzzle: VaultPuzzleSpec) {
        switch puzzle.kind {
        case .cipherLock, .algebraLock, .sequenceLock:
            digitValues = Array(repeating: 0, count: max(2, puzzle.digitsAnswer.count))
        case .wordLock:
            wordIndices = Array(repeating: 0, count: max(4, puzzle.wordAnswer.count))
        case .runeSequence:
            runeInput = []
        case .organNotes:
            organInput = []
        case .balanceSum:
            pickedWeights = []
        case .deductionPick:
            pickedCards = []
        case .mirrorMatrix:
            matrixRight = Array(repeating: 0, count: max(3, puzzle.matrixAnswer.count))
        case .pipeConnect:
            pipeRots = puzzle.pipe?.initRots ?? []
        case .gearSync:
            gearAngles = puzzle.gear?.initAngles ?? []
        case .mazeGrid:
            mazePos = puzzle.maze?.start ?? 0
            mazeHasRelic = (puzzle.maze?.relicIndex == nil)
        case .lightsOut:
            lightStates = puzzle.lights?.initStates ?? []
        }
    }

    func resetCurrentRoom(lang: AppLanguage) {
        loadRoom(currentRoomNumber, announce: false, lang: lang)
        HapticsManager.shared.brassTap()
        SoundManager.shared.playGearMesh()
        showBanner(LText("Vault reset.", "本室机关已重置。").value(for: lang), positive: false)
    }

    // MARK: - Scene Interactions

    func triggerGlint() {
        glintTask?.cancel()
        glintActive = true
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        glintTask = Task {
            try? await Task.sleep(nanoseconds: 2_200_000_000)
            guard !Task.isCancelled else { return }
            glintActive = false
        }
    }

    func collectTool(lang: AppLanguage) {
        guard !toolFound else { return }
        toolFound = true
        if !inventory.contains(.tool) {
            inventory.append(.tool)
        }
        selectedItem = .tool
        HapticsManager.shared.unlockSuccess()
        SoundManager.shared.playPickup()
        let name = currentRoom.toolName.value(for: lang)
        showBanner(LText("Acquired \(name)!", "获得「\(name)」！").value(for: lang), positive: true)
    }

    func openClueOrMechA(lang: AppLanguage) {
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        if currentRoom.flow == .dualLockCraft {
            activeModal = .mechA
        } else {
            activeModal = .clue
        }
    }

    func unlockClueWithTool(lang: AppLanguage) {
        guard !clueUnlocked else { return }
        if selectedItem == .tool || inventory.contains(.tool) {
            inventory.removeAll { $0 == .tool }
            if selectedItem == .tool { selectedItem = nil }
            clueUnlocked = true
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(LText("Sealed dossier decoded!", "加密档案已破译显现！").value(for: lang), positive: true)
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            let tName = currentRoom.toolName.value(for: lang)
            showBanner(LText("Find \(tName) in the room first!", "请先在房间中找到「\(tName)」！").value(for: lang), positive: false)
        }
    }

    func openSafe() {
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        activeModal = .safe
    }

    func openDoor() {
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        activeModal = .door
    }

    func openHint() {
        hintTier = 1
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        activeModal = .hint
    }

    func selectInventory(_ item: VaultInventoryItem) {
        selectedItem = (selectedItem == item) ? nil : item
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
    }

    func collectMechALoot(lang: AppLanguage) {
        guard mechASolved, !halfATaken else { return }
        halfATaken = true
        if !inventory.contains(.keyHalfA) { inventory.append(.keyHalfA) }
        selectedItem = .keyHalfA
        HapticsManager.shared.unlockSuccess()
        SoundManager.shared.playPickup()
        showBanner(LText("Collected Relic Key Bow (A)!", "获得「秘钥柄部 (A)」！").value(for: lang), positive: true)
        activeModal = nil
    }

    func collectPrimaryLoot(lang: AppLanguage) {
        guard primarySolved, !primaryLootTaken else { return }
        primaryLootTaken = true
        if currentRoom.flow == .dualLockCraft {
            if !inventory.contains(.keyHalfB) { inventory.append(.keyHalfB) }
            selectedItem = .keyHalfB
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playPickup()
            showBanner(LText("Collected Relic Key Blade (B)! Combine A + B!", "获得「秘钥齿部 (B)」！请合成总钥匙！").value(for: lang), positive: true)
        } else {
            if !inventory.contains(.masterKey) { inventory.append(.masterKey) }
            selectedItem = .masterKey
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playPickup()
            let kName = currentRoom.keyName.value(for: lang)
            showBanner(LText("Acquired \(kName)!", "获得「\(kName)」！").value(for: lang), positive: true)
        }
        activeModal = nil
    }

    var canCombineKeyHalves: Bool {
        inventory.contains(.keyHalfA) && inventory.contains(.keyHalfB)
    }

    func combineKeyHalves(lang: AppLanguage) {
        guard canCombineKeyHalves else { return }
        inventory.removeAll { $0 == .keyHalfA || $0 == .keyHalfB }
        if !inventory.contains(.masterKey) { inventory.append(.masterKey) }
        selectedItem = .masterKey
        HapticsManager.shared.unlockSuccess()
        SoundManager.shared.playCraft()
        let kName = currentRoom.keyName.value(for: lang)
        showBanner(LText("Forged \(kName)! Unlock the Vault Door!", "成功锻造「\(kName)」！快去开启密室大门！").value(for: lang), positive: true)
    }

    func tryUnlockDoor(lang: AppLanguage) {
        guard !roomEscaped else { return }
        if inventory.contains(.masterKey) {
            inventory.removeAll { $0 == .masterKey }
            selectedItem = nil
            roomEscaped = true
            activeModal = nil
            completedRooms.insert(currentRoomNumber)
            UserDefaults.standard.set(Array(completedRooms).sorted(), forKey: Self.completedKey)
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playEscapeFanfare()
            showBanner(LText("Vault #\(currentRoomNumber) Breached!", "成功逃离第 \(currentRoomNumber) 室！").value(for: lang), positive: true)
        } else if canCombineKeyHalves {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(LText("Combine Key Bow (A) + Key Blade (B) in your Satchel first!", "请先在道具栏中将 A 与 B 合成总钥匙！").value(for: lang), positive: false)
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(LText("Sealed shut! Crack the vault mechanism to claim the key.", "大门紧锁！请先破解室内的机关获取钥匙。").value(for: lang), positive: false)
        }
    }

    // MARK: - Puzzle Actions (Primary & Secondary)

    private func markSolved(isSecondary: Bool, lang: AppLanguage) {
        if isSecondary {
            guard !mechASolved else { return }
            mechASolved = true
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(LText("Mechanism A Cracked! Claim Key Bow (A)!", "机关 A 已破解！点击上方按钮拾取秘钥柄！").value(for: lang), positive: true)
        } else {
            guard !primarySolved else { return }
            primarySolved = true
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(LText("Vault Lock Disengaged! Claim your key!", "密码锁已开启！点击上方按钮拾取钥匙！").value(for: lang), positive: true)
        }
    }

    func stepDigit(at idx: Int, delta: Int, lang: AppLanguage) {
        guard !primarySolved, idx >= 0, idx < digitValues.count else { return }
        digitValues[idx] = (digitValues[idx] + delta + 10) % 10
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        if digitValues == currentRoom.primaryPuzzle.digitsAnswer {
            markSolved(isSecondary: false, lang: lang)
        }
    }

    func stepWordLetter(at idx: Int, delta: Int, lang: AppLanguage) {
        guard !primarySolved, idx >= 0, idx < wordIndices.count else { return }
        wordIndices[idx] = (wordIndices[idx] + delta + 26) % 26
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        let letters = Array("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
        let typed = String(wordIndices.map { letters[$0] })
        if typed == currentRoom.primaryPuzzle.wordAnswer {
            markSolved(isSecondary: false, lang: lang)
        }
    }

    func tapRune(_ idx: Int, lang: AppLanguage) {
        guard !primarySolved else { return }
        let target = currentRoom.primaryPuzzle.runeAnswer
        let step = runeInput.count
        if step < target.count && idx == target[step] {
            runeInput.append(idx)
            HapticsManager.shared.brassTap()
            SoundManager.shared.playBrassClick()
            if runeInput.count == target.count {
                markSolved(isSecondary: false, lang: lang)
            }
        } else {
            runeInput = []
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(LText("Wrong rune sequence — reset.", "符文顺序有误，已重置。").value(for: lang), positive: false)
        }
    }

    func tapOrganPipe(_ idx: Int, lang: AppLanguage) {
        SoundManager.shared.playOrganPipe(index: idx)
        HapticsManager.shared.brassTap()
        guard !primarySolved else { return }
        let target = currentRoom.primaryPuzzle.organAnswer
        let step = organInput.count
        if step < target.count && idx == target[step] {
            organInput.append(idx)
            if organInput.count == target.count {
                markSolved(isSecondary: false, lang: lang)
            }
        } else {
            organInput = []
            HapticsManager.shared.lockedError()
            showBanner(LText("Discordant note — melody reset.", "音律不谐，已重置序列。").value(for: lang), positive: false)
        }
    }

    func toggleWeight(_ idx: Int, lang: AppLanguage) {
        guard !primarySolved else { return }
        if pickedWeights.contains(idx) {
            pickedWeights.remove(idx)
        } else {
            pickedWeights.insert(idx)
        }
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        let spec = currentRoom.primaryPuzzle
        let sum = pickedWeights.reduce(0) { $0 + (idxValid($1, spec.weights.count) ? spec.weights[$1] : 0) }
        let countOK = (spec.weightRequiredCount == nil) || (pickedWeights.count == spec.weightRequiredCount)
        if sum == spec.weightTarget && countOK {
            markSolved(isSecondary: false, lang: lang)
        }
    }

    func toggleDeductionCard(_ idx: Int, lang: AppLanguage) {
        guard !primarySolved else { return }
        if pickedCards.contains(idx) {
            pickedCards.remove(idx)
        } else {
            pickedCards.insert(idx)
        }
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        let targetSet = Set(currentRoom.primaryPuzzle.pickAnswer)
        if pickedCards == targetSet {
            markSolved(isSecondary: false, lang: lang)
        }
    }

    func cycleMatrixRow(_ row: Int, lang: AppLanguage) {
        guard !primarySolved, row >= 0, row < matrixRight.count else { return }
        matrixRight[row] = (matrixRight[row] + 1) % HundredVaultsCatalog.matrixSymbols.count
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        if matrixRight == currentRoom.primaryPuzzle.matrixAnswer {
            markSolved(isSecondary: false, lang: lang)
        }
    }

    // MARK: - Tactile Mechanisms (Pipe, Gear, Maze, Lights-Out)

    func rotatePipe(_ idx: Int, isSecondary: Bool, lang: AppLanguage) {
        let solved = isSecondary ? mechASolved : primarySolved
        guard !solved, idx >= 0, idx < pipeRots.count else { return }
        let puzzle = isSecondary ? currentRoom.secondaryPuzzle : currentRoom.primaryPuzzle
        guard let pipe = puzzle?.pipe else { return }
        pipeRots[idx] = (pipeRots[idx] + 1) % 4
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playGearMesh()
        if Self.simulatePipe(spec: pipe, rots: pipeRots).solved {
            markSolved(isSecondary: isSecondary, lang: lang)
        }
    }

    func tapGear(_ idx: Int, isSecondary: Bool, lang: AppLanguage) {
        let solved = isSecondary ? mechASolved : primarySolved
        guard !solved else { return }
        let puzzle = isSecondary ? currentRoom.secondaryPuzzle : currentRoom.primaryPuzzle
        guard let gear = puzzle?.gear, idx >= 0, idx < gear.couplings.count else { return }
        for target in gear.couplings[idx] {
            if target >= 0 && target < gearAngles.count {
                gearAngles[target] = (gearAngles[target] + 1) % 4
            }
        }
        HapticsManager.shared.heavyMechanism()
        SoundManager.shared.playGearMesh()
        if gearAngles.allSatisfy({ $0 == 0 }) {
            markSolved(isSecondary: isSecondary, lang: lang)
        }
    }

    func resetGears(isSecondary: Bool) {
        let puzzle = isSecondary ? currentRoom.secondaryPuzzle : currentRoom.primaryPuzzle
        guard let gear = puzzle?.gear else { return }
        gearAngles = gear.initAngles
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
    }

    func moveMaze(dr: Int, dc: Int, isSecondary: Bool, lang: AppLanguage) {
        let solved = isSecondary ? mechASolved : primarySolved
        guard !solved else { return }
        let puzzle = isSecondary ? currentRoom.secondaryPuzzle : currentRoom.primaryPuzzle
        guard let maze = puzzle?.maze else { return }
        let n = maze.gridSize
        let r = mazePos / n
        let c = mazePos % n
        let nr = r + dr
        let nc = c + dc
        guard nr >= 0, nr < n, nc >= 0, nc < n else {
            HapticsManager.shared.lockedError()
            return
        }
        let next = nr * n + nc
        if maze.walls.contains(next) {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            return
        }
        mazePos = next
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        if let relic = maze.relicIndex, next == relic, !mazeHasRelic {
            mazeHasRelic = true
            SoundManager.shared.playPickup()
            showBanner(LText("★ Key Relic collected! Now reach the vault exit!", "已拾取 ★ 秘钥芯片！快前往终点出口！").value(for: lang), positive: true)
        }
        if next == maze.goal {
            if mazeHasRelic {
                markSolved(isSecondary: isSecondary, lang: lang)
            } else {
                HapticsManager.shared.lockedError()
                SoundManager.shared.playErrorThud()
                showBanner(LText("Collect the golden ★ Relic first!", "请先拾取金色 ★ 秘钥芯片！").value(for: lang), positive: false)
            }
        }
    }

    func resetMaze(isSecondary: Bool) {
        let puzzle = isSecondary ? currentRoom.secondaryPuzzle : currentRoom.primaryPuzzle
        guard let maze = puzzle?.maze else { return }
        mazePos = maze.start
        mazeHasRelic = (maze.relicIndex == nil)
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
    }

    func toggleLight(_ idx: Int, isSecondary: Bool, lang: AppLanguage) {
        let solved = isSecondary ? mechASolved : primarySolved
        guard !solved, idx >= 0, idx < lightStates.count else { return }
        let puzzle = isSecondary ? currentRoom.secondaryPuzzle : currentRoom.primaryPuzzle
        guard let lights = puzzle?.lights else { return }
        if lights.coupled {
            for t in lights.couplings[idx] {
                if t >= 0 && t < lightStates.count { lightStates[t].toggle() }
            }
        } else {
            lightStates[idx].toggle()
        }
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        let isWon = lights.coupled ? lightStates.allSatisfy({ $0 }) : (lightStates == lights.targetStates)
        if isWon {
            markSolved(isSecondary: isSecondary, lang: lang)
        }
    }

    func resetLights(isSecondary: Bool) {
        let puzzle = isSecondary ? currentRoom.secondaryPuzzle : currentRoom.primaryPuzzle
        guard let lights = puzzle?.lights else { return }
        lightStates = lights.initStates
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
    }

    // MARK: - Pipe BFS Simulator

    static func pipeOpenings(shape: Int, rotation: Int) -> Int {
        let r = ((rotation % 4) + 4) % 4
        let base: Int
        switch shape {
        case 0: base = 1 | 4         // Straight: N, S
        case 1: base = 1 | 2         // Elbow: N, E
        default: base = 1 | 2 | 8    // Tee: N, E, W
        }
        var res = 0
        for bit in 0..<4 {
            if (base & (1 << bit)) != 0 {
                res |= (1 << ((bit + r) % 4))
            }
        }
        return res
    }

    static func simulatePipe(spec: VaultPipeSpec, rots: [Int]) -> (lit: Set<Int>, solved: Bool) {
        let n = spec.gridSize
        guard rots.count == n * n, spec.shapes.count == n * n else { return ([], false) }
        var lit = Set<Int>()
        var queue: [Int] = []
        if (pipeOpenings(shape: spec.shapes[0], rotation: rots[0]) & 8) != 0 {
            lit.insert(0)
            queue.append(0)
        }
        var head = 0
        let dirs: [(Int, Int, Int, Int)] = [(1, -1, 0, 4), (2, 0, 1, 8), (4, 1, 0, 1), (8, 0, -1, 2)]
        while head < queue.count {
            let cur = queue[head]
            head += 1
            let r = cur / n
            let c = cur % n
            let o = pipeOpenings(shape: spec.shapes[cur], rotation: rots[cur])
            for (bit, dr, dc, opp) in dirs {
                if (o & bit) != 0 {
                    let nr = r + dr
                    let nc = c + dc
                    if nr >= 0 && nr < n && nc >= 0 && nc < n {
                        let ni = nr * n + nc
                        if !lit.contains(ni) && (pipeOpenings(shape: spec.shapes[ni], rotation: rots[ni]) & opp) != 0 {
                            lit.insert(ni)
                            queue.append(ni)
                        }
                    }
                }
            }
        }
        let goal = n * n - 1
        let solved = lit.contains(goal) && (pipeOpenings(shape: spec.shapes[goal], rotation: rots[goal]) & 2) != 0
        return (lit, solved)
    }

    // MARK: - Helpers

    private func idxValid(_ i: Int, _ count: Int) -> Bool {
        i >= 0 && i < count
    }

    func showBanner(_ text: String, positive: Bool) {
        bannerTask?.cancel()
        bannerText = text
        bannerPositive = positive
        bannerTask = Task {
            try? await Task.sleep(nanoseconds: 2_600_000_000)
            guard !Task.isCancelled else { return }
            bannerText = nil
        }
    }
}
