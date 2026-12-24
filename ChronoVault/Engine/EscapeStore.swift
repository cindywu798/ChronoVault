import Combine
import Foundation
import SwiftUI

struct ChapterSessionState: Codable {
    var currentWall: WallDirection = .north
    var inventory: [ItemID] = []
    var journalEntries: [ClueEntry] = []
    var elapsedSeconds: Int = 0
    var hintsUsed: Int = 0
    var escaped: Bool = false

    // MARK: Chapter I — The Horologist's Study
    var studyLoupeTaken: Bool = false
    var studyDeskDigits: [Int] = [0, 0, 0, 0] // target: 4, 7, 2, 6
    var studyDeskUnlocked: Bool = false
    var studyDeskLootTaken: Bool = false

    var studyPortraitTilted: Bool = false
    var studyPlaqueMagnified: Bool = false

    var studySafeDials: [Int] = [0, 0, 0] // 0:Moon, 1:Sun, 2:Star, 3:Saturn, 4:Comet -> target [0, 1, 3]
    var studySafeUnlocked: Bool = false
    var studyWeightTaken: Bool = false

    var studyWeightHung: Bool = false
    var studyClockHour: Int = 12   // 1..12 -> target 3
    var studyClockMinute: Int = 0  // 0,5,10,...,55 -> target 45
    var studyClockSolved: Bool = false
    var studyKeyBowTaken: Bool = false

    var studyCrankAttached: Bool = false
    var studyGramophonePlayed: Bool = false

    var studyBookProgress: [Int] = [] // target sequence: [0 (Leaf), 1 (Gear), 2 (Sun), 3 (Star)]
    var studyBookshelfSolved: Bool = false
    var studyKeyBladeTaken: Bool = false

    var studyGearInserted: Bool = false
    var studyGearAngles: [Int] = [1, 2, 1] // 0..3 -> target [0, 0, 0]
    var studyGearsSolved: Bool = false // unlocks door deadbolts

    // MARK: Chapter II — The Botanical Conservatory
    var consWeight3Taken: Bool = false
    var consWeight8Taken: Bool = false
    var consTerrariumDigits: [Int] = [1, 1, 1, 1] // target: 5, 3, 6, 4
    var consTerrariumUnlocked: Bool = false
    var consTerrariumLootTaken: Bool = false

    var consScalePlacedWeights: [Int] = [] // values from {3, 5, 8}, target sum == 11 (3 + 8)
    var consScaleSolved: Bool = false
    var consWrenchTaken: Bool = false

    var consPrismInserted: Bool = false
    // Mirrors M1(3,0), M2(3,1), Prism(1,1), M3(1,2): 0 = '/', 1 = '\'
    // Target: M1='\', M2='/', Prism='/', M3='\' => [1, 0, 0, 1]
    var consMirrorStates: [Int] = [0, 1, 1, 0]
    var consPrismSolved: Bool = false // unlocks birdcage
    var consMedallionRightTaken: Bool = false

    var consWrenchAttached: Bool = false
    // Valves: +42, +35, +19, -12 => target 65 PSI (true, true, false, true)
    var consValvesOpen: [Bool] = [false, false, false, false]
    var consBoilerSolved: Bool = false // releases gate hydraulics

    // MARK: Chapter III — The Celestial Observatory
    var obsLensKeyTaken: Bool = false
    var obsTelescopeUnlocked: Bool = false

    var obsCabinetDigits: [Int] = [0, 0, 0, 0] // target: 8, 1, 9, 4
    var obsCabinetUnlocked: Bool = false
    var obsCabinetLootTaken: Bool = false

    // 5-pipe organ: indices 0..4 => pipes I, II, III, IV, V; target order III(2), I(0), V(4), II(1)
    var obsOrganProgress: [Int] = []
    var obsOrganSolved: Bool = false
    var obsSaturnRingTaken: Bool = false

    // Concentric Astrolabe Disc: 3 rings 0..11 clock hours; target Outer=0(XII), Middle=4(IV), Inner=8(VIII)
    var obsDiscRings: [Int] = [3, 9, 2]
    var obsDiscSolved: Bool = false
    var obsAstrolabeCoreTaken: Bool = false

    var obsFuseInserted: Bool = false
    var obsSaturnRingPlaced: Bool = false
    var obsConduits: [ConduitTile] = ChapterSessionState.initialConduits()
    var obsConduitsSolved: Bool = false // energizes orrery & unlocks vault bolts

    static func initialConduits() -> [ConduitTile] {
        [
            ConduitTile(shape: .straight, rotation: 0), // (0,0) needs rot 1 (W-E)
            ConduitTile(shape: .elbow,    rotation: 0), // (0,1) needs rot 2 (S-W)
            ConduitTile(shape: .elbow,    rotation: 1), // (0,2)
            ConduitTile(shape: .elbow,    rotation: 2), // (1,0)
            ConduitTile(shape: .tee,      rotation: 3), // (1,1) needs rot 1 (N-E-S)
            ConduitTile(shape: .elbow,    rotation: 0), // (1,2) needs rot 2 (S-W)
            ConduitTile(shape: .elbow,    rotation: 1), // (2,0)
            ConduitTile(shape: .straight, rotation: 0), // (2,1)
            ConduitTile(shape: .elbow,    rotation: 2)  // (2,2) needs rot 0 (N-E)
        ]
    }
}

struct SunbeamSegment: Hashable {
    let fromCol: Double
    let fromRow: Double
    let toCol: Double
    let toRow: Double
}

@MainActor
final class EscapeStore: ObservableObject {
    @Published var language: AppLanguage {
        didSet {
            guard !suppressPersistence else { return }
            UserDefaults.standard.set(language.rawValue, forKey: "ChronoVault.language")
        }
    }

    @Published var route: AppRoute = .title
    @Published var activeChapter: ChapterID = .study
    @Published var sessions: [ChapterID: ChapterSessionState]
    @Published var records: [ChapterID: ChapterRecord]

    @Published var activeCloseUp: CloseUpID? = nil
    @Published var selectedItem: ItemID? = nil
    @Published var isCombineMode: Bool = false
    @Published var inspectingItem: ItemID? = nil

    @Published var showNotebook: Bool = false
    @Published var showJournal: Bool = false
    @Published var showHintSheet: Bool = false
    @Published var showSettings: Bool = false
    @Published var showEscapeVictory: Bool = false
    @Published var glintHighlightActive: Bool = false

    @Published var bannerMessage: String? = nil
    @Published var bannerIsPositive: Bool = false
    @Published var lastCraftedItem: ItemID? = nil

    @Published var soundEnabled: Bool {
        didSet { SoundManager.shared.isSoundEnabled = soundEnabled }
    }
    @Published var ambientEnabled: Bool {
        didSet { SoundManager.shared.isAmbientEnabled = ambientEnabled }
    }
    @Published var hapticsEnabled: Bool {
        didSet { HapticsManager.shared.isEnabled = hapticsEnabled }
    }

    private var suppressPersistence = false
    private var bannerTask: Task<Void, Never>?
    private var timerCancellable: AnyCancellable?

    init() {
        let savedLang = UserDefaults.standard.string(forKey: "ChronoVault.language")
            .flatMap(AppLanguage.init(rawValue:)) ?? .en
        self.language = savedLang
        self.soundEnabled = SoundManager.shared.isSoundEnabled
        self.ambientEnabled = SoundManager.shared.isAmbientEnabled
        self.hapticsEnabled = HapticsManager.shared.isEnabled

        self.sessions = Self.loadSessions()
        self.records = Self.loadRecords()

        timerCancellable = Timer.publish(every: 1.0, on: .main, in: .common)
            .autoconnect()
            .sink { [weak self] _ in
                self?.tickTimer()
            }
    }

    // MARK: - Current Session Convenience

    var session: ChapterSessionState {
        get { sessions[activeChapter] ?? ChapterSessionState() }
        set {
            sessions[activeChapter] = newValue
            persistState()
        }
    }

    var currentWall: WallDirection {
        get { session.currentWall }
        set {
            var s = session
            s.currentWall = newValue
            session = s
        }
    }

    func t(_ text: LText) -> String {
        text.value(for: language)
    }

    func t(_ en: String, _ zh: String) -> String {
        language == .en ? en : zh
    }

    func toggleLanguage() {
        language = language.toggled
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
    }

    // MARK: - Navigation & Lifecycle

    func openChapter(_ chapter: ChapterID) {
        activeChapter = chapter
        activeCloseUp = nil
        selectedItem = nil
        isCombineMode = false
        showNotebook = false
        showJournal = false
        showHintSheet = false
        showEscapeVictory = false
        route = .playing(chapter)
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        showBanner(t(chapter.title), positive: false)
    }

    func turnLeft() {
        withAnimation(.easeInOut(duration: 0.28)) {
            currentWall = currentWall.leftWall
        }
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
    }

    func turnRight() {
        withAnimation(.easeInOut(duration: 0.28)) {
            currentWall = currentWall.rightWall
        }
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
    }

    func turnTo(_ wall: WallDirection) {
        guard wall != currentWall else { return }
        withAnimation(.easeInOut(duration: 0.28)) {
            currentWall = wall
        }
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
    }

    func openCloseUp(_ id: CloseUpID) {
        activeCloseUp = id
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        autoLogClueIfApplicable(for: id)
    }

    func closeCloseUp() {
        activeCloseUp = nil
        HapticsManager.shared.brassTap()
    }

    func resetChapter(_ chapter: ChapterID) {
        sessions[chapter] = ChapterSessionState()
        if activeChapter == chapter {
            activeCloseUp = nil
            selectedItem = nil
            isCombineMode = false
            showEscapeVictory = false
            showNotebook = false
        }
        persistState()
        HapticsManager.shared.heavyMechanism()
        SoundManager.shared.playGearMesh()
        showBanner(t("Chapter reset to initial sealed state.", "本章节机关已重置为初始状态。"), positive: false)
    }

    func triggerGlintScan() {
        glintHighlightActive = true
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        Task {
            try? await Task.sleep(nanoseconds: 2_600_000_000)
            glintHighlightActive = false
        }
    }

    private func tickTimer() {
        guard case .playing(let ch) = route,
              activeChapter == ch,
              !(sessions[ch]?.escaped ?? false),
              !showEscapeVictory else { return }
        var s = session
        s.elapsedSeconds += 1
        sessions[ch] = s
        if s.elapsedSeconds % 15 == 0 {
            persistState()
        }
    }

    func formattedTime(_ seconds: Int) -> String {
        let m = seconds / 60
        let s = seconds % 60
        return String(format: "%02d:%02d", m, s)
    }

    // MARK: - Banner & Journal

    func showBanner(_ message: String, positive: Bool = false) {
        bannerTask?.cancel()
        withAnimation(.spring(response: 0.32, dampingFraction: 0.85)) {
            bannerMessage = message
            bannerIsPositive = positive
        }
        bannerTask = Task {
            try? await Task.sleep(nanoseconds: 3_400_000_000)
            guard !Task.isCancelled else { return }
            withAnimation(.easeOut(duration: 0.25)) {
                bannerMessage = nil
            }
        }
    }

    private func addJournalClue(_ entry: ClueEntry) {
        var s = session
        guard !s.journalEntries.contains(where: { $0.id == entry.id }) else { return }
        s.journalEntries.append(entry)
        session = s
    }

    private func autoLogClueIfApplicable(for closeUp: CloseUpID) {
        switch closeUp {
        case .studyJournal:
            addJournalClue(ClueEntry(
                id: "study_note",
                title: LText("Vance's Desk Note", "范斯的书房便签"),
                body: LText(
                    "Count the glowing wing spots on the four Atlas moths in Roman order (I → IV) to open my workbench drawer. Check behind my portrait with a proper loupe.",
                    "按罗马数字顺序（I → IV）数出四只大皇蛾翅膀上的金斑数量，即可打开工作台抽屉。用放大镜查看我肖像后的铭牌。"
                ),
                tag: LText("East Wall", "东墙")
            ))
        case .studySpecimens:
            addJournalClue(ClueEntry(
                id: "study_moths",
                title: LText("Moth Wing Spots", "大皇蛾金斑计数"),
                body: LText("Specimen counts observed: I = 4, II = 7, III = 2, IV = 6.", "标本计数记录：I = 4，II = 7，III = 2，IV = 6。"),
                tag: LText("East Wall", "东墙")
            ))
        case .consFolio:
            addJournalClue(ClueEntry(
                id: "cons_folio",
                title: LText("Botanist's Pressed Folio", "植物学家压花手稿"),
                body: LText(
                    "Count the stained-glass petals Left → Right for the terrarium. Balance the 11g Amber Seed Pod on the apothecary scale. Set boiler pressure to exactly 65 PSI.",
                    "从左到右数彩绘花窗的花瓣数以解锁生态箱。用天平配平11克琥珀种子荚。将蒸汽炉精确调至 65 PSI。"
                ),
                tag: LText("East Wall", "东墙")
            ))
        case .consTransom:
            addJournalClue(ClueEntry(
                id: "cons_petals",
                title: LText("Stained-Glass Petals", "彩绘玻璃花瓣数"),
                body: LText("Transom blossom petals (Left → Right): 5, 3, 6, 4.", "花窗花瓣数（从左至右）：5、3、6、4。"),
                tag: LText("North Wall", "北墙")
            ))
        case .obsLetter:
            addJournalClue(ClueEntry(
                id: "obs_letter",
                title: LText("Vance's Final Letter", "范斯的最后书信"),
                body: LText(
                    "Unlock the refractor eyepiece to read the Sky Coordinates. Play the 5-pipe Astro-Organ from dimmest (1-ray) to brightest (4-ray) star. Align the Astrolabe Disc per the enamel Star Chart.",
                    "解开望远镜目镜盖读取天穹坐标。按星芒由暗到亮（1芒→4芒）弹奏五管风琴。对照靛蓝星图对齐三环星盘。"
                ),
                tag: LText("East Wall", "东墙")
            ))
        case .obsStarChart:
            addJournalClue(ClueEntry(
                id: "obs_chart",
                title: LText("Enamel Star Chart", "靛蓝珐琅星图"),
                body: LText(
                    "Astrolabe alignment: Outer Star ★ = XII (12), Middle Moon ☽ = IV (4), Inner Sun ☀ = VIII (8).",
                    "星盘刻度：外环北极星 ★ = XII (12点)，中环新月 ☽ = IV (4点)，内环炽阳 ☀ = VIII (8点)。"
                ),
                tag: LText("North Wall", "北墙")
            ))
        default:
            break
        }
    }

    // MARK: - Inventory & Item Crafting

    func addItem(_ item: ItemID) {
        var s = session
        guard !s.inventory.contains(item) else { return }
        s.inventory.append(item)
        session = s
        HapticsManager.shared.unlockSuccess()
        SoundManager.shared.playPickup()
        showBanner(t("Collected: \(item.name.en)", "获得道具：\(item.name.zh)"), positive: true)
    }

    func removeItem(_ item: ItemID) {
        var s = session
        s.inventory.removeAll { $0 == item }
        session = s
        if selectedItem == item { selectedItem = nil }
    }

    func tapInventoryItem(_ item: ItemID) {
        if isCombineMode {
            if let first = selectedItem {
                if first == item {
                    selectedItem = nil
                    isCombineMode = false
                    HapticsManager.shared.brassTap()
                    return
                }
                if let crafted = ItemID.craftResult(for: first, and: item) {
                    var s = session
                    s.inventory.removeAll { $0 == first || $0 == item }
                    s.inventory.append(crafted)
                    session = s
                    selectedItem = crafted
                    isCombineMode = false
                    lastCraftedItem = crafted
                    HapticsManager.shared.unlockSuccess()
                    SoundManager.shared.playCraft()
                    showBanner(t("Crafted: \(crafted.name.en)!", "成功合成：\(crafted.name.zh)！"), positive: true)
                } else {
                    isCombineMode = false
                    HapticsManager.shared.lockedError()
                    SoundManager.shared.playErrorThud()
                    showBanner(t("These two artifacts do not fit together.", "这两件物品无法组合在一起。"), positive: false)
                }
            } else {
                selectedItem = item
                HapticsManager.shared.brassTap()
            }
            return
        }

        if selectedItem == item {
            selectedItem = nil
        } else {
            selectedItem = item
        }
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
    }

    func toggleCombineMode() {
        isCombineMode.toggle()
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
        if isCombineMode {
            if let first = selectedItem {
                showBanner(
                    t("Select another artifact to combine with \(first.name.en).", "请选择另一件道具与「\(first.name.zh)」组合。"),
                    positive: false
                )
            } else {
                showBanner(t("Tap two compatible artifacts to combine them.", "依次点击两件可匹配的道具进行合成。"), positive: false)
            }
        }
    }

    // MARK: - CHAPTER I ACTIONS (The Horologist's Study)

    func pickupStudyLoupe() {
        guard !session.studyLoupeTaken else { return }
        var s = session
        s.studyLoupeTaken = true
        session = s
        addItem(.loupe)
    }

    func stepStudyDeskDigit(at index: Int, delta: Int) {
        guard !session.studyDeskUnlocked else { return }
        var s = session
        s.studyDeskDigits[index] = (s.studyDeskDigits[index] + delta + 10) % 10
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        if s.studyDeskDigits == [4, 7, 2, 6] {
            s.studyDeskUnlocked = true
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(t("The brass rollers click open—drawer unlocked!", "四位黄铜滚轮解锁成功，抽屉弹开！"), positive: true)
        } else {
            session = s
        }
    }

    func collectStudyDeskLoot() {
        guard session.studyDeskUnlocked && !session.studyDeskLootTaken else { return }
        var s = session
        s.studyDeskLootTaken = true
        session = s
        addItem(.crank)
        addItem(.brassGear)
        showBanner(t("Collected Winding Crank & Medium Brass Gear!", "获得：黄铜摇柄、中型黄铜齿轮！"), positive: true)
    }

    func tiltStudyPortrait() {
        if !session.studyPortraitTilted {
            var s = session
            s.studyPortraitTilted = true
            session = s
            HapticsManager.shared.heavyMechanism()
            SoundManager.shared.playGearMesh()
            showBanner(t("Behind the portrait lies a micro-engraved brass plaque.", "肖像画后隐藏着一块微雕黄铜铭牌。"), positive: false)
        } else if !session.studyPlaqueMagnified {
            if selectedItem == .loupe {
                var s = session
                s.studyPlaqueMagnified = true
                session = s
                HapticsManager.shared.unlockSuccess()
                SoundManager.shared.playUnlockChime()
                addJournalClue(ClueEntry(
                    id: "study_plaque",
                    title: LText("Micro-Engraved Plaque", "肖像后微雕铭牌"),
                    body: LText(
                        "Revealed via Brass Loupe: Grandfather Clock = 03:45 (III : IX). Astronomical Safe = Moon ☽ · Sun ☀ · Saturn ♄.",
                        "放大镜揭示：落地座钟时刻 = 03:45（时针指III，分针指IX）。星象密码箱 = 新月 ☽ · 太阳 ☀ · 土星 ♄。"
                    ),
                    tag: LText("North Wall", "北墙")
                ))
                showBanner(t("Loupe reveals: Clock 03:45 and Safe ☽ ☀ ♄!", "放大镜清晰映出：座钟 03:45，密码箱 ☽ ☀ ♄！"), positive: true)
            } else {
                HapticsManager.shared.lockedError()
                SoundManager.shared.playErrorThud()
                showBanner(t("Too tiny to read. Equip the Brass Loupe first.", "铭文过于细微，请先装备「黄铜放大镜」。"), positive: false)
            }
        }
    }

    func stepStudySafeDial(at index: Int) {
        guard !session.studySafeUnlocked else { return }
        var s = session
        s.studySafeDials[index] = (s.studySafeDials[index] + 1) % 5
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        if s.studySafeDials == [0, 1, 3] { // Moon, Sun, Saturn
            s.studySafeUnlocked = true
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(t("Astronomical Safe unlocked!", "星象三环密码箱已开启！"), positive: true)
        } else {
            session = s
        }
    }

    func collectStudyPendulumWeight() {
        guard session.studySafeUnlocked && !session.studyWeightTaken else { return }
        var s = session
        s.studyWeightTaken = true
        session = s
        addItem(.pendulumWeight)
    }

    func hangPendulumWeight() {
        guard !session.studyWeightHung else { return }
        if selectedItem == .pendulumWeight {
            removeItem(.pendulumWeight)
            var s = session
            s.studyWeightHung = true
            session = s
            HapticsManager.shared.heavyMechanism()
            SoundManager.shared.playGearMesh()
            showBanner(t("Pendulum weight hooked! Now set the hands to 03:45.", "座钟铅锤已挂好！现在将指针调至 03:45。"), positive: true)
            checkStudyClockSolved()
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("The pendulum chain is empty. Equip the Pendulum Weight.", "钟锤链条空着，请装备「座钟铅锤」。"), positive: false)
        }
    }

    func stepStudyClockHour(_ delta: Int) {
        guard !session.studyClockSolved else { return }
        var s = session
        var next = s.studyClockHour + delta
        if next > 12 { next = 1 }
        if next < 1 { next = 12 }
        s.studyClockHour = next
        session = s
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        checkStudyClockSolved()
    }

    func stepStudyClockMinute(_ deltaMinutes: Int) {
        guard !session.studyClockSolved else { return }
        var s = session
        s.studyClockMinute = (s.studyClockMinute + deltaMinutes + 60) % 60
        session = s
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        checkStudyClockSolved()
    }

    private func checkStudyClockSolved() {
        var s = session
        guard !s.studyClockSolved, s.studyWeightHung, s.studyClockHour == 3, s.studyClockMinute == 45 else { return }
        s.studyClockSolved = true
        session = s
        HapticsManager.shared.unlockSuccess()
        SoundManager.shared.playUnlockChime()
        showBanner(t("The grandfather clock chimes! A hidden bezel opens.", "座钟敲响清越报时声，表盘暗格弹开了！"), positive: true)
    }

    func collectStudyKeyBow() {
        guard session.studyClockSolved && !session.studyKeyBowTaken else { return }
        var s = session
        s.studyKeyBowTaken = true
        session = s
        addItem(.keyBow)
    }

    func interactGramophone() {
        if !session.studyCrankAttached {
            if selectedItem == .crank {
                removeItem(.crank)
                var s = session
                s.studyCrankAttached = true
                session = s
                HapticsManager.shared.heavyMechanism()
                SoundManager.shared.playGearMesh()
                showBanner(t("Winding Crank attached! Tap again to play the brass cylinder.", "摇柄已装上！再次点击转动发条播放留声机。"), positive: true)
            } else {
                HapticsManager.shared.lockedError()
                SoundManager.shared.playErrorThud()
                showBanner(t("Missing its crank handle. Equip the Winding Crank.", "缺少手摇发条柄，请装备「黄铜摇柄」。"), positive: false)
            }
            return
        }

        var s = session
        s.studyGramophonePlayed = true
        session = s
        HapticsManager.shared.unlockSuccess()
        SoundManager.shared.playGramophoneMelody()
        addJournalClue(ClueEntry(
            id: "study_gramophone",
            title: LText("Gramophone Horn Markings", "留声机喇叭铭文"),
            body: LText(
                "Bookshelf emblem order: 1. Leaf (Emerald) → 2. Gear (Crimson) → 3. Sun (Amber) → 4. Star (Cobalt).",
                "书架典籍按压顺序：1. 树叶（祖母绿）→ 2. 齿轮（绯红）→ 3. 太阳（琥珀）→ 4. 星辰（钴蓝）。"
            ),
            tag: LText("South Wall", "南墙")
        ))
        showBanner(t("Horn etching revealed: Leaf → Gear → Sun → Star!", "铜喇叭奏响乐曲并显露顺序：树叶 → 齿轮 → 太阳 → 星辰！"), positive: true)
    }

    func pressStudyBook(_ index: Int) {
        guard !session.studyBookshelfSolved else { return }
        let target = [0, 1, 2, 3] // Leaf, Gear, Sun, Star
        var s = session
        let expected = target[s.studyBookProgress.count]
        if index == expected {
            s.studyBookProgress.append(index)
            HapticsManager.shared.brassTap()
            SoundManager.shared.playBrassClick()
            if s.studyBookProgress == target {
                s.studyBookshelfSolved = true
                session = s
                HapticsManager.shared.unlockSuccess()
                SoundManager.shared.playUnlockChime()
                showBanner(t("All four volumes lock in—a secret niche slides open!", "四册典籍依次归位，上方暗格滑开了！"), positive: true)
            } else {
                session = s
            }
        } else {
            s.studyBookProgress = []
            session = s
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("The books spring back. Check the gramophone order.", "书脊弹回原位，请对照留声机给出的纹章顺序。"), positive: false)
        }
    }

    func collectStudyKeyBlade() {
        guard session.studyBookshelfSolved && !session.studyKeyBladeTaken else { return }
        var s = session
        s.studyKeyBladeTaken = true
        session = s
        addItem(.keyBlade)
    }

    func insertStudyGear() {
        guard !session.studyGearInserted else { return }
        if selectedItem == .brassGear {
            removeItem(.brassGear)
            var s = session
            s.studyGearInserted = true
            session = s
            HapticsManager.shared.heavyMechanism()
            SoundManager.shared.playGearMesh()
            showBanner(t("Gear seated! Align all three golden arrows straight UP.", "黄铜齿轮已装入！转动齿轮让三个金色箭头同时朝上。"), positive: true)
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("Center spindle is missing a gear. Equip the Medium Brass Gear.", "中央轴心缺失齿轮，请装备「中型黄铜齿轮」。"), positive: false)
        }
    }

    func rotateStudyGear(_ index: Int) {
        guard session.studyGearInserted && !session.studyGearsSolved else { return }
        var s = session
        // Coupled turning: 0->(0,1), 1->(1,2), 2->(2,0)
        s.studyGearAngles[index] = (s.studyGearAngles[index] + 1) % 4
        let coupled = (index + 1) % 3
        s.studyGearAngles[coupled] = (s.studyGearAngles[coupled] + 1) % 4
        HapticsManager.shared.heavyMechanism()
        SoundManager.shared.playGearMesh()
        if s.studyGearAngles == [0, 0, 0] {
            s.studyGearsSolved = true
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(t("Gears aligned! Heavy iron bolts retract from the oak door!", "三枚齿轮完全对齐，书房大门的铁闩应声收回！"), positive: true)
        } else {
            session = s
        }
    }

    func resetStudyGears() {
        guard !session.studyGearsSolved else { return }
        var s = session
        s.studyGearAngles = [1, 2, 1]
        session = s
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()
    }

    func attemptStudyEscape() {
        if !session.studyGearsSolved {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("Steel deadbolts bar the door. Solve the West Wall gear train first.", "厚重铁闩仍在锁死状态，请先解开西墙的联动齿轮机关。"), positive: false)
            return
        }
        if selectedItem == .masterKey {
            removeItem(.masterKey)
            completeCurrentChapter()
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("The deadbolts are clear! Equip the assembled Master Brass Key.", "铁闩已解除！请装备组合完成的「钟表师总钥匙」。"), positive: false)
        }
    }

    // MARK: - CHAPTER II ACTIONS (The Botanical Conservatory)

    func pickupConsWeight3() {
        guard !session.consWeight3Taken else { return }
        var s = session
        s.consWeight3Taken = true
        session = s
        addItem(.weight3g)
    }

    func pickupConsWeight8() {
        guard !session.consWeight8Taken else { return }
        var s = session
        s.consWeight8Taken = true
        session = s
        addItem(.weight8g)
    }

    func stepConsTerrariumDigit(at index: Int, delta: Int) {
        guard !session.consTerrariumUnlocked else { return }
        var s = session
        s.consTerrariumDigits[index] = (s.consTerrariumDigits[index] + delta + 10) % 10
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        if s.consTerrariumDigits == [5, 3, 6, 4] {
            s.consTerrariumUnlocked = true
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(t("Glass terrarium clasp opens!", "玻璃生态箱的植物锁扣解开了！"), positive: true)
        } else {
            session = s
        }
    }

    func collectConsTerrariumLoot() {
        guard session.consTerrariumUnlocked && !session.consTerrariumLootTaken else { return }
        var s = session
        s.consTerrariumLootTaken = true
        session = s
        addItem(.prismLens)
        addItem(.medallionLeft)
        showBanner(t("Collected Quartz Prism & Sun Disc (Left)!", "获得：石英折射棱镜、太阳徽章（左半）！"), positive: true)
    }

    /// Available bench weights on the Apothecary Scale: 5g is always on the desk; 3g & 8g require collection.
    func toggleScaleWeight(_ grams: Int) {
        guard !session.consScaleSolved else { return }
        if grams == 3 && !session.consWeight3Taken && !session.consScalePlacedWeights.contains(3) {
            showBanner(t("Find the 3g weight near the Herbarium Press first.", "请先在东墙压花夹旁拾取 3g 砝码。"), positive: false)
            HapticsManager.shared.lockedError()
            return
        }
        if grams == 8 && !session.consWeight8Taken && !session.consScalePlacedWeights.contains(8) {
            showBanner(t("Find the 8g weight near the West Wall potting shelf first.", "请先在西墙花盆架旁拾取 8g 砝码。"), positive: false)
            HapticsManager.shared.lockedError()
            return
        }

        var s = session
        if let idx = s.consScalePlacedWeights.firstIndex(of: grams) {
            s.consScalePlacedWeights.remove(at: idx)
        } else {
            s.consScalePlacedWeights.append(grams)
        }
        let total = s.consScalePlacedWeights.reduce(0, +)
        HapticsManager.shared.brassTap()
        SoundManager.shared.playBrassClick()

        if total == 11 {
            s.consScaleSolved = true
            // Remove consumed weights cleanly from satchel
            s.inventory.removeAll { $0 == .weight3g || $0 == .weight8g }
            if selectedItem == .weight3g || selectedItem == .weight8g { selectedItem = nil }
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(t("Exact 11g equilibrium! The brass plinth drawer springs open.", "天平精准平衡在 11g！底座暗屉弹开了！"), positive: true)
        } else {
            session = s
        }
    }

    func collectConsWrench() {
        guard session.consScaleSolved && !session.consWrenchTaken else { return }
        var s = session
        s.consWrenchTaken = true
        session = s
        addItem(.valveWrench)
    }

    func insertConsPrism() {
        guard !session.consPrismInserted else { return }
        if selectedItem == .prismLens {
            removeItem(.prismLens)
            var s = session
            s.consPrismInserted = true
            session = s
            HapticsManager.shared.heavyMechanism()
            SoundManager.shared.playBrassClick()
            showBanner(t("Quartz Prism mounted! Rotate the mirrors to strike the Ruby Crystal.", "石英棱镜已就位！旋转镜片让日光精准命中红宝石晶体。"), positive: true)
            checkConsPrismSolved()
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("The pedestal socket is empty. Equip the Quartz Prism.", "中央棱镜座为空，请装备「石英折射棱镜」。"), positive: false)
        }
    }

    func rotateConsMirror(_ index: Int) {
        guard !session.consPrismSolved else { return }
        if index == 2 && !session.consPrismInserted {
            insertConsPrism()
            return
        }
        var s = session
        s.consMirrorStates[index] = (s.consMirrorStates[index] + 1) % 2
        session = s
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        checkConsPrismSolved()
    }

    /// Computes live optical ray bounce segments on the 4x3 prism table.
    func computeSunbeamTrace() -> (segments: [SunbeamSegment], hitCrystal: Bool) {
        let m = session.consMirrorStates
        let prismReady = session.consPrismInserted
        var segs: [SunbeamSegment] = []

        // Grid centers: col 0..3, row 0..2
        // Source enters left edge of (0,0) -> travels Right to M1 at (3,0)
        segs.append(SunbeamSegment(fromCol: -0.45, fromRow: 0, toCol: 3, toRow: 0))

        // M1 at (3,0): 0='/' reflects Right->Up (exit top), 1='\' reflects Right->Down to M2(3,1)
        if m[0] == 0 {
            segs.append(SunbeamSegment(fromCol: 3, fromRow: 0, toCol: 3, toRow: -0.45))
            return (segs, false)
        }
        segs.append(SunbeamSegment(fromCol: 3, fromRow: 0, toCol: 3, toRow: 1))

        // M2 at (3,1): 0='/' reflects Down->Left to Prism(1,1), 1='\' reflects Down->Right (exit right)
        if m[1] == 1 {
            segs.append(SunbeamSegment(fromCol: 3, fromRow: 1, toCol: 3.45, toRow: 1))
            return (segs, false)
        }

        if !prismReady {
            // Passes straight across empty pedestal to left edge
            segs.append(SunbeamSegment(fromCol: 3, fromRow: 1, toCol: -0.45, toRow: 1))
            return (segs, false)
        }
        segs.append(SunbeamSegment(fromCol: 3, fromRow: 1, toCol: 1, toRow: 1))

        // Quartz Prism at (1,1): 0='/' reflects Left->Down to M3(1,2), 1='\' reflects Left->Up (exit top)
        if m[2] == 1 {
            segs.append(SunbeamSegment(fromCol: 1, fromRow: 1, toCol: 1, toRow: -0.45))
            return (segs, false)
        }
        segs.append(SunbeamSegment(fromCol: 1, fromRow: 1, toCol: 1, toRow: 2))

        // M3 at (1,2): 1='\' reflects Down->Right to Ruby Crystal at (3,2), 0='/' reflects Down->Left (exit left)
        if m[3] == 0 {
            segs.append(SunbeamSegment(fromCol: 1, fromRow: 2, toCol: -0.45, toRow: 2))
            return (segs, false)
        }
        segs.append(SunbeamSegment(fromCol: 1, fromRow: 2, toCol: 3, toRow: 2))
        return (segs, true)
    }

    private func checkConsPrismSolved() {
        guard !session.consPrismSolved else { return }
        if computeSunbeamTrace().hitCrystal {
            var s = session
            s.consPrismSolved = true
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(t("Ruby Crystal charged! The North Wall birdcage latch clicks open!", "红宝石充能成功！北墙悬吊鸟笼的锁扣应声弹开！"), positive: true)
        }
    }

    func collectConsMedallionRight() {
        guard session.consPrismSolved && !session.consMedallionRightTaken else { return }
        var s = session
        s.consMedallionRightTaken = true
        session = s
        addItem(.medallionRight)
    }

    func attachConsWrench() {
        guard !session.consWrenchAttached else { return }
        if selectedItem == .valveWrench {
            removeItem(.valveWrench)
            var s = session
            s.consWrenchAttached = true
            session = s
            HapticsManager.shared.heavyMechanism()
            SoundManager.shared.playGearMesh()
            showBanner(t("Valves loosened! Dial the boiler to exactly 65 PSI.", "阀门已松动！组合开关使压力表精确指向 65 PSI。"), positive: true)
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("The brass valves are seized shut. Equip the Brass Valve Wrench.", "黄铜阀门锈死了，请装备「黄铜阀门扳手」。"), positive: false)
        }
    }

    var currentBoilerPSI: Int {
        let deltas = [42, 35, 19, -12]
        var total = 0
        for (i, isOpen) in session.consValvesOpen.enumerated() where isOpen {
            total += deltas[i]
        }
        return max(0, total)
    }

    func toggleConsValve(_ index: Int) {
        guard !session.consBoilerSolved else { return }
        if !session.consWrenchAttached {
            attachConsWrench()
            return
        }
        var s = session
        s.consValvesOpen[index].toggle()
        session = s
        HapticsManager.shared.heavyMechanism()
        SoundManager.shared.playGearMesh()
    }

    func pullBoilerReleaseLever() {
        guard session.consWrenchAttached && !session.consBoilerSolved else { return }
        if currentBoilerPSI == 65 {
            var s = session
            s.consBoilerSolved = true
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playSteamHiss()
            showBanner(t("65 PSI achieved! Hydraulic steam unlocks the Conservatory Gate!", "精确达到 65 PSI！蒸汽液压松开了铁艺大门！"), positive: true)
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("Pressure is \(currentBoilerPSI) PSI—the folio calls for exactly 65 PSI.", "当前压力为 \(currentBoilerPSI) PSI，手稿要求精确达到 65 PSI。"), positive: false)
        }
    }

    func attemptConsEscape() {
        if !session.consBoilerSolved {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("Hydraulic steam locks hold the iron gate. Balance the West Wall boiler first.", "液压蒸汽栓锁住了铁门，请先校准西墙蒸汽压力炉。"), positive: false)
            return
        }
        if selectedItem == .sunMedallion {
            removeItem(.sunMedallion)
            completeCurrentChapter()
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("Hydraulics released! Equip the assembled Golden Sun Medallion.", "液压锁已松开！请装备拼合完整的「完整太阳金徽」。"), positive: false)
        }
    }

    // MARK: - CHAPTER III ACTIONS (The Celestial Observatory)

    func pickupObsLensKey() {
        guard !session.obsLensKeyTaken else { return }
        var s = session
        s.obsLensKeyTaken = true
        session = s
        addItem(.lensKey)
    }

    func unlockObsTelescope() {
        guard !session.obsTelescopeUnlocked else { return }
        if selectedItem == .lensKey {
            removeItem(.lensKey)
            var s = session
            s.obsTelescopeUnlocked = true
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            addJournalClue(ClueEntry(
                id: "obs_telescope",
                title: LText("Refractor Sky Sightings", "望远镜观测记录"),
                body: LText(
                    "Sky Coordinates: 8 - 1 - 9 - 4. Star Organ brightness order (1-ray → 4-ray): Pipe III → Pipe I → Pipe V → Pipe II.",
                    "天穹坐标：8 - 1 - 9 - 4。星辰风琴音管顺序（1芒→4芒）：管 III → 管 I → 管 V → 管 II。"
                ),
                tag: LText("East Wall", "东墙")
            ))
            showBanner(t("Sapphire filter reveals Sky Coordinates 8-1-9-4 & Organ Star Order!", "蓝宝石滤镜显露坐标 8-1-9-4 与星辰风琴亮度顺序！"), positive: true)
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("The brass eyepiece cap is locked. Equip the Eyepiece Key.", "望远镜目镜盖已上锁，请装备「目镜解锁匙」。"), positive: false)
        }
    }

    func stepObsCabinetDigit(at index: Int, delta: Int) {
        guard !session.obsCabinetUnlocked else { return }
        var s = session
        s.obsCabinetDigits[index] = (s.obsCabinetDigits[index] + delta + 10) % 10
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        if s.obsCabinetDigits == [8, 1, 9, 4] {
            s.obsCabinetUnlocked = true
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(t("Instrument Cabinet unlocked!", "星历器械柜已打开！"), positive: true)
        } else {
            session = s
        }
    }

    func collectObsCabinetLoot() {
        guard session.obsCabinetUnlocked && !session.obsCabinetLootTaken else { return }
        var s = session
        s.obsCabinetLootTaken = true
        session = s
        addItem(.astrolabeRing)
        addItem(.dynamoFuse)
        showBanner(t("Collected Astrolabe Outer Ring & Dynamo Fuse!", "获得：星盘外环、直流导能管！"), positive: true)
    }

    func playObsOrganPipe(_ pipeIndex: Int) {
        SoundManager.shared.playOrganPipe(index: pipeIndex)
        guard !session.obsOrganSolved else { return }
        let target = [2, 0, 4, 1] // III, I, V, II
        var s = session
        let expected = target[s.obsOrganProgress.count]
        if pipeIndex == expected {
            s.obsOrganProgress.append(pipeIndex)
            HapticsManager.shared.brassTap()
            if s.obsOrganProgress == target {
                s.obsOrganSolved = true
                session = s
                HapticsManager.shared.unlockSuccess()
                SoundManager.shared.playUnlockChime()
                showBanner(t("Celestial harmony rings out—the organ drawer opens!", "星辰和弦回荡穹顶，风琴下方暗屉滑开了！"), positive: true)
            } else {
                session = s
            }
        } else {
            s.obsOrganProgress = []
            session = s
            HapticsManager.shared.lockedError()
            showBanner(t("Discordant chime—resetting sequence. Check telescope star brightness.", "音阶不谐已重置，请对照望远镜中星芒从暗到亮的顺序。"), positive: false)
        }
    }

    func collectObsSaturnRing() {
        guard session.obsOrganSolved && !session.obsSaturnRingTaken else { return }
        var s = session
        s.obsSaturnRingTaken = true
        session = s
        addItem(.saturnRing)
    }

    func rotateObsDiscRing(_ ringIndex: Int) {
        guard !session.obsDiscSolved else { return }
        var s = session
        s.obsDiscRings[ringIndex] = (s.obsDiscRings[ringIndex] + 1) % 12
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        if s.obsDiscRings == [0, 4, 8] { // XII, IV, VIII
            s.obsDiscSolved = true
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(t("Astrolabe rings align! The central sapphire iris opens.", "三环星盘精准对齐，中央蓝宝石核心开启！"), positive: true)
        } else {
            session = s
        }
    }

    func collectObsAstrolabeCore() {
        guard session.obsDiscSolved && !session.obsAstrolabeCoreTaken else { return }
        var s = session
        s.obsAstrolabeCoreTaken = true
        session = s
        addItem(.astrolabeCore)
    }

    func insertObsFuse() {
        guard !session.obsFuseInserted else { return }
        if selectedItem == .dynamoFuse {
            removeItem(.dynamoFuse)
            var s = session
            s.obsFuseInserted = true
            session = s
            HapticsManager.shared.heavyMechanism()
            SoundManager.shared.playGearMesh()
            showBanner(t("Dynamo Fuse live! Route golden energy from top-left to bottom-right.", "导能管已通电！旋转管道将金色电流从左上导通至右下。"), positive: true)
            checkObsConduitsSolved()
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("Power socket is empty. Equip the Dynamo Fuse.", "左上电源插座为空，请装备「直流导能管」。"), positive: false)
        }
    }

    func placeObsSaturnRing() {
        guard !session.obsSaturnRingPlaced else { return }
        if selectedItem == .saturnRing {
            removeItem(.saturnRing)
            var s = session
            s.obsSaturnRingPlaced = true
            session = s
            HapticsManager.shared.heavyMechanism()
            SoundManager.shared.playUnlockChime()
            showBanner(t("Brass Saturn Ring mounted onto the Orrery!", "黄铜土星环已精准装入机械天球仪！"), positive: true)
            checkObsConduitsSolved()
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("The outer orbital arm is missing its ring. Equip the Brass Saturn Ring.", "天球仪外轨道缺少土星环，请装备「黄铜土星环」。"), positive: false)
        }
    }

    func rotateConduitTile(at index: Int) {
        guard !session.obsConduitsSolved else { return }
        var s = session
        s.obsConduits[index].rotation = (s.obsConduits[index].rotation + 1) % 4
        session = s
        HapticsManager.shared.tumblerTick()
        SoundManager.shared.playTumblerTick()
        checkObsConduitsSolved()
    }

    /// BFS power propagation across 3x3 grid starting from West opening of tile 0 (0,0).
    func computeEnergizedConduits() -> (energized: Set<Int>, reachesOutput: Bool) {
        guard session.obsFuseInserted else { return ([], false) }
        let tiles = session.obsConduits
        guard tiles.count == 9 else { return ([], false) }

        // Entry is West (bit 8) of tile 0
        guard (tiles[0].shape.openings(rotation: tiles[0].rotation) & 8) != 0 else {
            return ([], false)
        }

        var visited: Set<Int> = [0]
        var queue: [Int] = [0]
        // (dr, dc, outBit, inBit)
        let dirs: [(Int, Int, Int, Int)] = [
            (-1, 0, 1, 4), // N -> S
            (0, 1, 2, 8),  // E -> W
            (1, 0, 4, 1),  // S -> N
            (0, -1, 8, 2)  // W -> E
        ]

        while !queue.isEmpty {
            let cur = queue.removeFirst()
            let r = cur / 3
            let c = cur % 3
            let curMask = tiles[cur].shape.openings(rotation: tiles[cur].rotation)
            for (dr, dc, outBit, inBit) in dirs {
                guard (curMask & outBit) != 0 else { continue }
                let nr = r + dr
                let nc = c + dc
                guard nr >= 0 && nr < 3 && nc >= 0 && nc < 3 else { continue }
                let nxt = nr * 3 + nc
                guard !visited.contains(nxt) else { continue }
                let nxtMask = tiles[nxt].shape.openings(rotation: tiles[nxt].rotation)
                if (nxtMask & inBit) != 0 {
                    visited.insert(nxt)
                    queue.append(nxt)
                }
            }
        }

        // Output is East (bit 2) of tile 8 (2,2)
        let outputLive = visited.contains(8) && ((tiles[8].shape.openings(rotation: tiles[8].rotation) & 2) != 0)
        return (visited, outputLive)
    }

    private func checkObsConduitsSolved() {
        guard !session.obsConduitsSolved else { return }
        let status = computeEnergizedConduits()
        if status.reachesOutput && session.obsSaturnRingPlaced {
            var s = session
            s.obsConduitsSolved = true
            session = s
            HapticsManager.shared.unlockSuccess()
            SoundManager.shared.playUnlockChime()
            showBanner(t("Orrery energized! The Starlight Vault bolts retract!", "天球仪全功率运转！北墙星光秘库锁栓已解除！"), positive: true)
        } else if status.reachesOutput && !session.obsSaturnRingPlaced {
            showBanner(t("Circuit live! Mount the Brass Saturn Ring on the Orrery to finish alignment.", "导能回路已接通！请将「黄铜土星环」装到旁边的天球仪上。"), positive: false)
        }
    }

    func attemptObsEscape() {
        if !session.obsConduitsSolved {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("The vault awaits power from the West Wall Conduit Matrix & Orrery.", "星光秘库尚未通电，请先完成西墙的导能矩阵与天球仪组装。"), positive: false)
            return
        }
        if selectedItem == .astrolabeKey {
            removeItem(.astrolabeKey)
            completeCurrentChapter()
        } else {
            HapticsManager.shared.lockedError()
            SoundManager.shared.playErrorThud()
            showBanner(t("Vault energized! Equip the assembled Radiant Astrolabe Key.", "秘库已通电！请装备拼合完成的「星象星盘密钥」。"), positive: false)
        }
    }

    // MARK: - Escape Completion & Star Rating

    private func completeCurrentChapter() {
        var s = session
        s.escaped = true
        session = s
        activeCloseUp = nil

        let stars = computeStars(hintsUsed: s.hintsUsed)
        var rec = records[activeChapter] ?? ChapterRecord()
        rec.completed = true
        if let prev = rec.bestSeconds {
            rec.bestSeconds = min(prev, s.elapsedSeconds)
        } else {
            rec.bestSeconds = s.elapsedSeconds
        }
        rec.bestStars = max(rec.bestStars, stars)
        records[activeChapter] = rec
        persistState()

        HapticsManager.shared.unlockSuccess()
        SoundManager.shared.playEscapeFanfare()
        withAnimation(.spring(response: 0.45, dampingFraction: 0.8)) {
            showEscapeVictory = true
        }
    }

    func computeStars(hintsUsed: Int) -> Int {
        if hintsUsed == 0 { return 3 }
        if hintsUsed <= 2 { return 2 }
        return 1
    }

    // MARK: - Context-Aware 3-Tier Hint System

    func recordHintRequested() {
        var s = session
        s.hintsUsed += 1
        session = s
    }

    func currentContextualHint() -> ContextualHint {
        switch activeChapter {
        case .study:
            return studyHint()
        case .conservatory:
            return conservatoryHint()
        case .observatory:
            return observatoryHint()
        }
    }

    private func studyHint() -> ContextualHint {
        let s = session
        if !s.studyLoupeTaken {
            return ContextualHint(
                nudge: LText("Search the East Wall naturalist workbench carefully.", "仔细搜寻东墙的博物学家工作台。"),
                clue: LText("A magnifying brass tool rests beside the glowing amber lamp.", "琥珀油灯旁放着一件钟表师常用的黄铜放大镜。"),
                solution: LText("Turn to the East Wall and tap the Brass Loupe on the workbench to collect it.", "转向东墙，点击工作台上的「黄铜放大镜」拾取。")
            )
        }
        if !s.studyPlaqueMagnified {
            return ContextualHint(
                nudge: LText("Notice something slightly crooked on the North Wall?", "注意北墙上有什么东西挂得微微歪斜？"),
                clue: LText("Tilt Arthur Vance's portrait aside, then inspect the tiny plaque behind it with your Loupe.", "推开北墙的范斯肖像画，再装备放大镜查看后面的微雕铭牌。"),
                solution: LText("North Wall → tap Portrait → tap to tilt → select Brass Loupe → tap the plaque to reveal 03:45 and ☽ ☀ ♄.", "北墙→点击肖像→推开画框→选中「黄铜放大镜」→点击铭牌，得到 03:45 与 ☽ ☀ ♄。")
            )
        }
        if !s.studyDeskUnlocked || !s.studyDeskLootTaken {
            return ContextualHint(
                nudge: LText("Inspect the glass moth specimen case on the East Wall.", "仔细观察东墙玻璃匣里的四只大皇蛾标本。"),
                clue: LText("Count the glowing golden spots on each moth's wings from Roman I to IV to open the desk drawer.", "按罗马数字 I 至 IV 依次清点每只大皇蛾翅膀上的金斑数，输入下方抽屉密码锁。"),
                solution: LText("Enter 4-7-2-6 on the East Wall desk drawer, then take the Winding Crank & Medium Brass Gear.", "在东墙抽屉输入 4-7-2-6 打开抽屉，拿取「黄铜摇柄」与「中型黄铜齿轮」。")
            )
        }
        if !s.studySafeUnlocked || !s.studyWeightTaken {
            return ContextualHint(
                nudge: LText("Check the brass safe tucked beneath the West Wall window.", "查看西墙拱窗下方嵌着的星象黄铜密码箱。"),
                clue: LText("Use the three astronomical symbols revealed behind the portrait on the safe's three dials.", "将肖像后铭牌显露的三个星象符号拨入密码箱的三环转盘。"),
                solution: LText("West Wall → Brass Safe → set dials to Moon ☽, Sun ☀, Saturn ♄ → take the Pendulum Weight.", "西墙→星象密码箱→将三环调为 新月☽、太阳☀、土星♄ → 取走「座钟铅锤」。")
            )
        }
        if !s.studyClockSolved || !s.studyKeyBowTaken {
            return ContextualHint(
                nudge: LText("The stopped Grandfather Clock on the North Wall needs both power and the right hour.", "北墙停摆的胡桃木落地座钟既缺动力又需校准时间。"),
                clue: LText("Hang the Pendulum Weight inside the lower chamber, then set the hands to the time on the plaque.", "先将「座钟铅锤」挂入下层摆室，再把时针与分针调到铭牌标注的时刻。"),
                solution: LText("North Wall → Grandfather Clock → hang Pendulum Weight → set hands to 03:45 → take Key Bow (Top).", "北墙→落地座钟→挂上铅锤→将指针拨至 03:45 → 拿取「钥匙柄」。")
            )
        }
        if !s.studyGramophonePlayed {
            return ContextualHint(
                nudge: LText("The antique brass gramophone on the South Wall is missing a part.", "南墙的古董黄铜留声机缺少发条摇柄。"),
                clue: LText("Attach the Winding Crank to the gramophone and wind it to uncover the bookshelf clue.", "将「黄铜摇柄」装上留声机并转动，听取乐曲并查看喇叭口的纹章顺序。"),
                solution: LText("South Wall → Gramophone → equip Winding Crank → tap spindle → tap again to reveal Leaf → Gear → Sun → Star.", "南墙→留声机→装备摇柄装上→再点一次播放，获得顺序：树叶→齿轮→太阳→星辰。")
            )
        }
        if !s.studyBookshelfSolved || !s.studyKeyBladeTaken {
            return ContextualHint(
                nudge: LText("Examine the four gilded leather volumes on the South Wall bookshelf.", "查看南墙书架上四册印有黄铜纹章的精装典籍。"),
                clue: LText("Press the four volumes in the exact order shown on the gramophone horn.", "按照留声机喇叭揭示的纹章顺序依次按下四本书脊。"),
                solution: LText("South Wall → Bookshelf → press Leaf, Gear, Sun, then Star → collect Key Blade (Tip).", "南墙→书架→依次点击 树叶、齿轮、太阳、星辰 → 拿取「钥匙齿」。")
            )
        }
        if !s.inventory.contains(.masterKey) {
            return ContextualHint(
                nudge: LText("Look closely at the two key halves in your satchel.", "看看背包里收集到的两半钥匙碎片。"),
                clue: LText("Use the Combine button in your satchel to join the Key Bow and Key Blade.", "点击背包中的「组合」按钮，将钥匙柄与钥匙齿拼合。"),
                solution: LText("Tap Combine → tap Key Bow → tap Key Blade to forge the Master Brass Key.", "点击「组合」→ 依次点击「钥匙柄」与「钥匙齿」，合成「钟表师总钥匙」。")
            )
        }
        if !s.studyGearsSolved {
            return ContextualHint(
                nudge: LText("The West Wall gear mechanism controls the heavy iron bolts on the oak exit door.", "西墙的黄铜齿轮机关控制着橡木大门的铁闩。"),
                clue: LText("Seat the Medium Brass Gear onto the spindle, then align all three golden arrows straight UP (12 o'clock).", "装入「中型黄铜齿轮」，转动联动齿轮使三枚金色箭头同时指向正上方（12点）。"),
                solution: LText("Insert gear; from the reset state tap Gear A once, Gear B once, and Gear C twice to align all arrows up.", "装入齿轮后，从初始状态依次点：A齿轮1次、B齿轮1次、C齿轮2次，即可全部指向上方。")
            )
        }
        return ContextualHint(
            nudge: LText("The oak study door on the North Wall is now unbolted!", "北墙的橡木大门铁闩已经全部收回！"),
            clue: LText("Equip your assembled Master Brass Key and open the North Wall exit door.", "装备拼合好的「钟表师总钥匙」打开北墙大门。"),
            solution: LText("North Wall → tap Exit Door → equip Master Brass Key → tap the keyhole to escape!", "北墙→点击书房大门→装备「钟表师总钥匙」→点击锁孔即可逃出！")
        )
    }

    private func conservatoryHint() -> ContextualHint {
        let s = session
        if !s.consTerrariumUnlocked || !s.consTerrariumLootTaken {
            return ContextualHint(
                nudge: LText("Look up at the stained-glass blossoms on the North Wall transom.", "抬头观察北墙大门上方的四朵彩绘玻璃花窗。"),
                clue: LText("Count the petals of the four blossoms from Left to Right to unlock the South Wall terrarium.", "从左到右数出四朵彩绘花朵的花瓣数量，输入南墙生态箱的密码锁。"),
                solution: LText("South Wall → Terrarium → enter 5-3-6-4 → collect Quartz Prism and Sun Disc (Left).", "南墙→玻璃生态箱→输入 5-3-6-4 解锁，拿取「石英折射棱镜」与「太阳徽章（左半）」。")
            )
        }
        if !s.consWeight3Taken || !s.consWeight8Taken {
            return ContextualHint(
                nudge: LText("Search near the East Wall Herbarium Press and West Wall potting shelf for calibrated brass weights.", "在东墙压花手稿旁和西墙花盆架上寻找黄铜砝码。"),
                clue: LText("You need both the 3g weight (East Wall) and 8g weight (West Wall) to balance an 11g seed pod.", "收集 3g 砝码（东墙）与 8g 砝码（西墙），凑齐 11g 以配平种子荚。"),
                solution: LText("Pick up the 3g weight on the East Wall table and the 8g weight beside the clay pot on the West Wall.", "在东墙拾取 3g 砝码，在西墙花盆旁拾取 8g 砝码。")
            )
        }
        if !s.consScaleSolved || !s.consWrenchTaken {
            return ContextualHint(
                nudge: LText("Use the Apothecary Balance Scale on the East Wall.", "查看东墙的药剂室精密天平。"),
                clue: LText("Place brass weights totaling exactly 11 grams on the right pan to counter the 11g Amber Seed Pod.", "在右盘放入总重恰好为 11 克的砝码，与左盘 11g 琥珀种子荚平衡。"),
                solution: LText("East Wall → Balance Scale → place 3g + 8g (leave 5g off) → collect Brass Valve Wrench.", "东墙→精密天平→放入 3g + 8g（不放 5g）达到 11g → 取走「黄铜阀门扳手」。")
            )
        }
        if !s.consPrismSolved || !s.consMedallionRightTaken {
            return ContextualHint(
                nudge: LText("Guide the golden sunbeam across the South Wall Prism Table.", "在南墙日光棱镜台上折射金色光束。"),
                clue: LText("Mount the Quartz Prism onto the center pedestal, then rotate the 4 mirrors so the beam zigzags into the Ruby Crystal.", "先将「石英折射棱镜」装在底座上，旋转四面镜片让光束呈之字形射中右下红宝石。"),
                solution: LText("Set M1 to '\\', M2 to '/', Prism to '/', M3 to '\\'. Then collect Sun Disc (Right) from the North Wall birdcage.", "依次调为 M1「\\」、M2「/」、棱镜「/」、M3「\\」，随后去北墙打开的鸟笼拿取「太阳徽章（右半）」。")
            )
        }
        if !s.inventory.contains(.sunMedallion) {
            return ContextualHint(
                nudge: LText("You hold both halves of the botanical sun medallion.", "你已经集齐了太阳徽章的左右两半。"),
                clue: LText("Combine Sun Disc (Left) and Sun Disc (Right) inside your satchel.", "在背包中开启「组合」模式拼合左右两半太阳徽章。"),
                solution: LText("Tap Combine → Sun Disc (Left) → Sun Disc (Right) to craft the Golden Sun Medallion.", "点击「组合」→ 依次点击左半与右半太阳徽章，合成「完整太阳金徽」。")
            )
        }
        if !s.consBoilerSolved {
            return ContextualHint(
                nudge: LText("The West Wall brass steam boiler controls the gate hydraulics.", "西墙的蒸汽压力炉控制着铁艺大门的液压锁。"),
                clue: LText("Loosen the valves with your Brass Valve Wrench, then open a combination totaling exactly 65 PSI and pull Release.", "先用「黄铜阀门扳手」松开阀门，组合开关使总压力等于 65 PSI，再拉下释放拉杆。"),
                solution: LText("Open valves +42, +35, and -12 (leave +19 closed) for 42 + 35 - 12 = 65 PSI, then tap Pull Release.", "开启 +42、+35、-12 三个阀门（关闭 +19），恰好 65 PSI，点击释放拉杆。")
            )
        }
        return ContextualHint(
            nudge: LText("The iron conservatory gate on the North Wall awaits its medallion.", "北墙铁艺大门的液压已松开，只差嵌入徽章。"),
            clue: LText("Equip the Golden Sun Medallion and insert it into the gate recess.", "装备「完整太阳金徽」嵌入北墙铁艺门中央槽口。"),
            solution: LText("North Wall → Conservatory Gate → equip Golden Sun Medallion → tap the sun emblem to escape!", "北墙→铁艺大门→装备「完整太阳金徽」→点击太阳徽槽即可逃脱！")
        )
    }

    private func observatoryHint() -> ContextualHint {
        let s = session
        if !s.obsLensKeyTaken {
            return ContextualHint(
                nudge: LText("Inspect the astronomer's desk on the East Wall.", "查看东墙的天文学家书桌。"),
                clue: LText("A small brass Eyepiece Key rests right beside Vance's final letter.", "范斯信件旁放着一把小巧的「目镜解锁匙」。"),
                solution: LText("East Wall → tap the Eyepiece Key on the desk to pick it up.", "转向东墙，点击桌面上的「目镜解锁匙」拾取。")
            )
        }
        if !s.obsTelescopeUnlocked {
            return ContextualHint(
                nudge: LText("The brass refracting telescope on the East Wall has a locked eyepiece cap.", "东墙黄铜折射望远镜的目镜盖被锁住了。"),
                clue: LText("Equip the Eyepiece Key to unlatch the telescope and observe the glowing constellations.", "装备「目镜解锁匙」打开望远镜目镜，观测星象坐标与音管亮度。"),
                solution: LText("East Wall → Telescope → equip Eyepiece Key → tap eyepiece to reveal 8-1-9-4 and III → I → V → II.", "东墙→望远镜→装备目镜解锁匙点击打开，看到坐标 8-1-9-4 与音管顺序 III→I→V→II。")
            )
        }
        if !s.obsCabinetUnlocked || !s.obsCabinetLootTaken {
            return ContextualHint(
                nudge: LText("Use the 4-digit Sky Coordinates on the South Wall Instrument Cabinet.", "用望远镜看到的四位天穹坐标解锁南墙的器械柜。"),
                clue: LText("Set the coordinate rollers to the four digits observed through the sapphire filter.", "将四位滚轮拨到蓝宝石滤镜中显现的四个数字。"),
                solution: LText("South Wall → Instrument Cabinet → enter 8-1-9-4 → take Astrolabe Outer Ring & Dynamo Fuse.", "南墙→星历器械柜→输入 8-1-9-4 → 取走「星盘外环」与「直流导能管」。")
            )
        }
        if !s.obsOrganSolved || !s.obsSaturnRingTaken {
            return ContextualHint(
                nudge: LText("Play the 5-Pipe Brass Astro-Organ on the South Wall.", "弹奏南墙的五管黄铜星辰风琴。"),
                clue: LText("Press the pipes from dimmest (1-ray) to brightest (4-ray) star shown in the telescope.", "按望远镜中 1芒→2芒→3芒→4芒 星芒亮度顺序依次敲击音管。"),
                solution: LText("South Wall → Astro-Organ → tap Pipe III, Pipe I, Pipe V, then Pipe II → collect Brass Saturn Ring.", "南墙→星辰风琴→依次点击 III、I、V、II 音管 → 拿取「黄铜土星环」。")
            )
        }
        if !s.obsDiscSolved || !s.obsAstrolabeCoreTaken {
            return ContextualHint(
                nudge: LText("Compare the North Wall enamel Star Chart with the East Wall Concentric Astrolabe Disc.", "对照北墙靛蓝星图，调整东墙的三环同心星盘。"),
                clue: LText("Align Outer Star ★ to XII (12), Middle Moon ☽ to IV (4), and Inner Sun ☀ to VIII (8).", "将外环北极星★对准 XII(12)、中环新月☽对准 IV(4)、内环太阳☀对准 VIII(8)。"),
                solution: LText("East Wall → Astrolabe Disc → tap rings until Outer=XII, Middle=IV, Inner=VIII → collect Astrolabe Core Gem.", "东墙→同心星盘→调整至 外环XII、中环IV、内环VIII → 取走「星盘核心宝石」。")
            )
        }
        if !s.inventory.contains(.astrolabeKey) {
            return ContextualHint(
                nudge: LText("Combine the two astrolabe pieces in your satchel.", "将背包中的两件星盘部件拼合。"),
                clue: LText("Use Combine to mount the Astrolabe Core Gem inside the Astrolabe Outer Ring.", "用「组合」功能将蓝宝石核心镶嵌进星盘外环。"),
                solution: LText("Tap Combine → Astrolabe Outer Ring → Astrolabe Core Gem → Radiant Astrolabe Key!", "点击「组合」→ 依次点「星盘外环」和「星盘核心宝石」，合成「星象星盘密钥」！")
            )
        }
        if !s.obsConduitsSolved {
            return ContextualHint(
                nudge: LText("Both the 3×3 Conduit Matrix and the Orrery Pedestal on the West Wall must be completed.", "西墙的 3×3 导能矩阵与天球仪底座都需要完成装配。"),
                clue: LText("Insert the Dynamo Fuse, rotate the conduits so golden light flows from top-left to bottom-right, and mount the Brass Saturn Ring on the Orrery.", "装入「直流导能管」，旋转管道让金光从左上流到右下，并将「黄铜土星环」装到天球仪上。"),
                solution: LText("Mount Saturn Ring on Orrery; insert Fuse in Matrix; rotate tiles so path runs (0,0)→(0,1)→(1,1)→(1,2)→(2,2) exiting right.", "在天球仪装上土星环；在矩阵插入导能管；旋转管道经 (0,0)→(0,1)→(1,1)→(1,2)→(2,2) 从右侧输出。")
            )
        }
        return ContextualHint(
            nudge: LText("The Grand Starlight Vault on the North Wall is powered and unbolted!", "北墙星光秘库已全功率通电并解除锁栓！"),
            clue: LText("Equip the Radiant Astrolabe Key and unlock the Starlight Vault Hatch.", "装备「星象星盘密钥」开启北墙星光秘库巨门。"),
            solution: LText("North Wall → Starlight Vault → equip Radiant Astrolabe Key → tap the iris lock to complete ChronoVault!", "北墙→星光秘库→装备「星象星盘密钥」→点击中心锁眼完成全篇逃脱！")
        )
    }

    // MARK: - Persistence

    private static let sessionsKey = "ChronoVault.sessions.v1"
    private static let recordsKey = "ChronoVault.records.v1"

    private func persistState() {
        guard !suppressPersistence else { return }
        if let data = try? JSONEncoder().encode(sessions) {
            UserDefaults.standard.set(data, forKey: Self.sessionsKey)
        }
        if let data = try? JSONEncoder().encode(records) {
            UserDefaults.standard.set(data, forKey: Self.recordsKey)
        }
    }

    private static func loadSessions() -> [ChapterID: ChapterSessionState] {
        if let data = UserDefaults.standard.data(forKey: sessionsKey),
           let decoded = try? JSONDecoder().decode([ChapterID: ChapterSessionState].self, from: data) {
            return decoded
        }
        var fresh: [ChapterID: ChapterSessionState] = [:]
        for ch in ChapterID.allCases {
            fresh[ch] = ChapterSessionState()
        }
        return fresh
    }

    private static func loadRecords() -> [ChapterID: ChapterRecord] {
        if let data = UserDefaults.standard.data(forKey: recordsKey),
           let decoded = try? JSONDecoder().decode([ChapterID: ChapterRecord].self, from: data) {
            return decoded
        }
        return [:]
    }

    // MARK: - DEBUG Screenshot Demo Scenes

    #if DEBUG
    func configureDemoScreenshotScene(_ name: String) {
        suppressPersistence = true
        language = .en
        switch name {
        case "title":
            route = .title
        case "chapters":
            records[.study] = ChapterRecord(completed: true, bestSeconds: 248, bestStars: 3)
            route = .chapters
        case "study_room":
            activeChapter = .study
            var s = ChapterSessionState()
            s.currentWall = .north
            s.inventory = [.loupe, .crank, .brassGear]
            s.studyLoupeTaken = true
            s.studyPortraitTilted = true
            sessions[.study] = s
            route = .playing(.study)
            activeCloseUp = nil
        case "study_clock":
            activeChapter = .study
            var s = ChapterSessionState()
            s.currentWall = .north
            s.inventory = [.loupe, .pendulumWeight, .keyBlade]
            s.studyClockHour = 3
            s.studyClockMinute = 40
            s.studyWeightHung = true
            sessions[.study] = s
            route = .playing(.study)
            activeCloseUp = .studyGrandfatherClock
        case "conservatory_prism":
            activeChapter = .conservatory
            var s = ChapterSessionState()
            s.currentWall = .south
            s.inventory = [.valveWrench, .medallionLeft]
            s.consPrismInserted = true
            s.consMirrorStates = [1, 0, 0, 1]
            sessions[.conservatory] = s
            route = .playing(.conservatory)
            activeCloseUp = .consPrismTable
        case "observatory_conduit":
            activeChapter = .observatory
            var s = ChapterSessionState()
            s.currentWall = .west
            s.inventory = [.saturnRing, .astrolabeKey]
            s.obsFuseInserted = true
            s.obsConduits[0].rotation = 1
            s.obsConduits[1].rotation = 2
            s.obsConduits[4].rotation = 1
            s.obsConduits[5].rotation = 2
            sessions[.observatory] = s
            route = .playing(.observatory)
            activeCloseUp = .obsConduitMatrix
        case "notebook":
            activeChapter = .study
            var s = ChapterSessionState()
            s.currentWall = .east
            s.inventory = [.loupe, .crank, .brassGear, .keyBow]
            sessions[.study] = s
            route = .playing(.study)
            showNotebook = true
        default:
            route = .title
        }
    }
    #endif
}
