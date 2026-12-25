import SwiftUI

// MARK: - 100 Vaults World Map View

struct HundredVaultsMapView: View {
    @EnvironmentObject var store: EscapeStore
    @EnvironmentObject var vaults: HundredVaultsStore

    private var activeChapterInfo: VaultChapterInfo {
        HundredVaultsCatalog.chapters[max(0, min(9, vaults.selectedChapter - 1))]
    }

    private var chapterRooms: [VaultRoomSpec] {
        activeChapterInfo.roomRange.map { HundredVaultsCatalog.room($0) }
    }

    var body: some View {
        GeometryReader { geo in
            let isWide = geo.size.width > 800
            let cols = Array(repeating: GridItem(.flexible(), spacing: 12), count: isWide ? 5 : 2)

            ZStack {
                LinearGradient(
                    colors: [VaultTheme.walnutDeep, Color(red: 0.11, green: 0.075, blue: 0.05)],
                    startPoint: .top,
                    endPoint: .bottom
                )
                .ignoresSafeArea()

                VStack(spacing: 12) {
                    // Header HUD
                    HStack(spacing: 10) {
                        Button {
                            store.route = .title
                            HapticsManager.shared.brassTap()
                        } label: {
                            Label(store.t("Title", "主页"), systemImage: "chevron.left")
                                .font(.system(size: 13, weight: .semibold, design: .serif))
                                .foregroundColor(VaultTheme.brassBright)
                                .padding(.horizontal, 11)
                                .padding(.vertical, 6)
                                .background(Capsule().fill(VaultTheme.walnutMid))
                                .overlay(Capsule().strokeBorder(VaultTheme.brassMid.opacity(0.6), lineWidth: 1))
                        }

                        VStack(alignment: .leading, spacing: 2) {
                            Text(store.t("100 VAULTS · PRISON BREAK", "百门机关密室 · 100 VAULTS"))
                                .font(.system(size: 11, weight: .black, design: .monospaced))
                                .tracking(1.6)
                                .foregroundColor(VaultTheme.brassBright)
                            Text(store.t("\(vaults.completedRooms.count) / 100 Vaults Escaped", "已逃离 \(vaults.completedRooms.count) / 100 间密室"))
                                .font(.system(size: 15, weight: .bold, design: .serif))
                                .foregroundColor(VaultTheme.creamText)
                        }

                        Spacer()

                        Button {
                            vaults.toggleUnlockAll(lang: store.language)
                        } label: {
                            HStack(spacing: 5) {
                                Image(systemName: vaults.unlockAllMode ? "lock.open.fill" : "lock.fill")
                                Text(vaults.unlockAllMode ? store.t("All 100 Open", "全100关已开") : store.t("Sequential", "顺序解锁"))
                            }
                            .font(.system(size: 12, weight: .bold, design: .serif))
                            .foregroundColor(vaults.unlockAllMode ? VaultTheme.walnutDeep : VaultTheme.brassBright)
                            .padding(.horizontal, 11)
                            .padding(.vertical, 6)
                            .background(Capsule().fill(vaults.unlockAllMode ? VaultTheme.brassBright : VaultTheme.walnutMid))
                            .overlay(Capsule().strokeBorder(VaultTheme.brassBright.opacity(0.75), lineWidth: 1))
                        }

                        Button {
                            store.route = .chapters
                            HapticsManager.shared.brassTap()
                        } label: {
                            HStack(spacing: 5) {
                                Image(systemName: "building.columns.fill")
                                Text(store.t("Estate Story", "庄园剧情"))
                            }
                            .font(.system(size: 12, weight: .semibold, design: .serif))
                            .foregroundColor(VaultTheme.creamText)
                            .padding(.horizontal, 11)
                            .padding(.vertical, 6)
                            .background(Capsule().fill(VaultTheme.walnutLight))
                            .overlay(Capsule().strokeBorder(VaultTheme.brassMid.opacity(0.6), lineWidth: 1))
                        }

                        Button {
                            store.toggleLanguage()
                        } label: {
                            Text(store.language.shortLabel)
                                .font(.system(size: 12, weight: .bold, design: .monospaced))
                                .foregroundColor(VaultTheme.brassBright)
                                .padding(.horizontal, 10)
                                .padding(.vertical, 6)
                                .background(Capsule().fill(VaultTheme.walnutMid))
                                .overlay(Capsule().strokeBorder(VaultTheme.brassMid, lineWidth: 1))
                        }
                    }
                    .padding(.horizontal, 18)
                    .padding(.top, 12)

                    // Horizontal 10-Chapter Selector Strip
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 8) {
                            ForEach(HundredVaultsCatalog.chapters) { ch in
                                let isSel = (vaults.selectedChapter == ch.id)
                                let done = vaults.completedCount(in: ch.id)
                                let accent = VaultTheme.color(hex: ch.accentHex)
                                Button {
                                    vaults.selectedChapter = ch.id
                                    HapticsManager.shared.brassTap()
                                    SoundManager.shared.playBrassClick()
                                } label: {
                                    VStack(alignment: .leading, spacing: 3) {
                                        HStack(spacing: 5) {
                                            Image(systemName: ch.icon)
                                                .font(.system(size: 11, weight: .bold))
                                                .foregroundColor(isSel ? VaultTheme.walnutDeep : accent)
                                            Text(store.t("Ch.\(ch.id)", "第\(ch.id)章"))
                                                .font(.system(size: 11, weight: .black, design: .monospaced))
                                                .foregroundColor(isSel ? VaultTheme.walnutDeep : VaultTheme.brassBright)
                                            Spacer(minLength: 4)
                                            Text("\(done)/10")
                                                .font(.system(size: 10, weight: .bold, design: .monospaced))
                                                .foregroundColor(isSel ? VaultTheme.walnutDeep.opacity(0.85) : VaultTheme.mutedBrassText)
                                        }
                                        Text(store.t(ch.tier.badge))
                                            .font(.system(size: 10, weight: .semibold, design: .serif))
                                            .foregroundColor(isSel ? VaultTheme.walnutDeep.opacity(0.9) : VaultTheme.color(hex: ch.tier.colorHex))
                                            .lineLimit(1)
                                    }
                                    .padding(.horizontal, 11)
                                    .padding(.vertical, 7)
                                    .frame(minWidth: 118)
                                    .background(
                                        RoundedRectangle(cornerRadius: 11, style: .continuous)
                                            .fill(isSel ? VaultTheme.brassBright : VaultTheme.walnutMid)
                                    )
                                    .overlay(
                                        RoundedRectangle(cornerRadius: 11, style: .continuous)
                                            .strokeBorder(isSel ? VaultTheme.creamText : accent.opacity(0.55), lineWidth: isSel ? 1.8 : 1)
                                    )
                                }
                            }
                        }
                        .padding(.horizontal, 18)
                    }

                    // Active Chapter Banner
                    HStack {
                        VStack(alignment: .leading, spacing: 2) {
                            Text(store.t(activeChapterInfo.title))
                                .font(.system(size: 18, weight: .bold, design: .serif))
                                .foregroundColor(VaultTheme.creamText)
                            Text(store.t(activeChapterInfo.subtitle))
                                .font(.system(size: 12, design: .serif))
                                .foregroundColor(VaultTheme.mutedBrassText)
                        }
                        Spacer()
                        let tierAccent = VaultTheme.color(hex: activeChapterInfo.tier.colorHex)
                        Text(store.t(activeChapterInfo.tier.badge))
                            .font(.system(size: 12, weight: .bold, design: .monospaced))
                            .foregroundColor(tierAccent)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 5)
                            .background(Capsule().fill(tierAccent.opacity(0.16)))
                            .overlay(Capsule().strokeBorder(tierAccent.opacity(0.6), lineWidth: 1))
                    }
                    .padding(.horizontal, 18)

                    // 10-Room Grid (Zero repeats inside chapter!)
                    ScrollView(showsIndicators: false) {
                        LazyVGrid(columns: cols, spacing: 12) {
                            ForEach(chapterRooms) { room in
                                roomCard(room)
                            }
                        }
                        .padding(.horizontal, 18)
                        .padding(.bottom, 18)
                    }
                }

                if let msg = vaults.bannerText {
                    VStack {
                        Text(msg)
                            .font(.system(size: 13, weight: .semibold, design: .serif))
                            .foregroundColor(VaultTheme.creamText)
                            .padding(.horizontal, 16)
                            .padding(.vertical, 8)
                            .background(Capsule().fill(VaultTheme.walnutDeep.opacity(0.95)))
                            .overlay(Capsule().strokeBorder(vaults.bannerPositive ? VaultTheme.solvedEmerald : VaultTheme.brassBright, lineWidth: 1.5))
                            .padding(.top, 64)
                        Spacer()
                    }
                    .allowsHitTesting(false)
                }
            }
        }
    }

    private func roomCard(_ room: VaultRoomSpec) -> some View {
        let unlocked = vaults.isRoomUnlocked(room.number)
        let solved = vaults.completedRooms.contains(room.number)
        let accent = VaultTheme.color(hex: room.scene.accentHex)

        return Button {
            guard unlocked else {
                HapticsManager.shared.lockedError()
                SoundManager.shared.playErrorThud()
                vaults.showBanner(store.t("Escape Vault #\(room.number - 1) first — or tap 'Sequential' above to unlock all 100!", "请先通关第 \(room.number - 1) 室，或点击上方开关一键解锁全部 100 关！"), positive: false)
                return
            }
            vaults.loadRoom(room.number, announce: true, lang: store.language)
            store.route = .vaultsPlaying(room.number)
        } label: {
            VStack(alignment: .leading, spacing: 0) {
                ZStack(alignment: .topLeading) {
                    Image(room.scene.imageName)
                        .resizable()
                        .scaledToFill()
                        .frame(height: 92)
                        .clipped()
                        .opacity(unlocked ? 0.94 : 0.38)
                        .overlay(
                            LinearGradient(
                                colors: [Color.black.opacity(0.35), Color.black.opacity(0.1), Color.black.opacity(0.65)],
                                startPoint: .top,
                                endPoint: .bottom
                            )
                        )

                    HStack(spacing: 4) {
                        Text(String(format: "#%02d", room.number))
                            .font(.system(size: 11, weight: .black, design: .monospaced))
                            .foregroundColor(VaultTheme.walnutDeep)
                            .padding(.horizontal, 6)
                            .padding(.vertical, 2)
                            .background(Capsule().fill(room.isBoss ? VaultTheme.amberGlow : VaultTheme.brassBright))

                        if room.isBoss {
                            Text("BOSS")
                                .font(.system(size: 9, weight: .black, design: .monospaced))
                                .foregroundColor(VaultTheme.creamText)
                                .padding(.horizontal, 5)
                                .padding(.vertical, 2)
                                .background(Capsule().fill(VaultTheme.crimsonSeal))
                        } else if room.flow == .dualLockCraft {
                            Text("2×LOCK")
                                .font(.system(size: 9, weight: .black, design: .monospaced))
                                .foregroundColor(VaultTheme.walnutDeep)
                                .padding(.horizontal, 5)
                                .padding(.vertical, 2)
                                .background(Capsule().fill(Color(red: 0.78, green: 0.55, blue: 1.0)))
                        }

                        Spacer()

                        if solved {
                            Image(systemName: "checkmark.seal.fill")
                                .font(.system(size: 15))
                                .foregroundColor(VaultTheme.solvedEmerald)
                        } else if !unlocked {
                            Image(systemName: "lock.fill")
                                .font(.system(size: 13))
                                .foregroundColor(VaultTheme.mutedBrassText)
                        }
                    }
                    .padding(6)
                }

                VStack(alignment: .leading, spacing: 3) {
                    Text(store.t(room.scene.name))
                        .font(.system(size: 12.5, weight: .bold, design: .serif))
                        .foregroundColor(unlocked ? VaultTheme.creamText : VaultTheme.mutedBrassText)
                        .lineLimit(1)

                    HStack(spacing: 4) {
                        Image(systemName: room.primaryPuzzle.kind.icon)
                            .font(.system(size: 10))
                            .foregroundColor(accent)
                        Text(store.t(room.primaryPuzzle.kind.label))
                            .font(.system(size: 10.5, design: .serif))
                            .foregroundColor(VaultTheme.mutedBrassText)
                            .lineLimit(1)
                    }
                }
                .padding(.horizontal, 9)
                .padding(.vertical, 7)
            }
            .background(RoundedRectangle(cornerRadius: 13, style: .continuous).fill(VaultTheme.walnutMid))
            .clipShape(RoundedRectangle(cornerRadius: 13, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 13, style: .continuous)
                    .strokeBorder(
                        solved ? VaultTheme.solvedEmerald : (room.isBoss ? VaultTheme.amberGlow : VaultTheme.brassMid.opacity(unlocked ? 0.55 : 0.25)),
                        lineWidth: (solved || room.isBoss) ? 1.8 : 1.1
                    )
            )
        }
        .buttonStyle(.plain)
    }
}

// MARK: - 100 Vaults Play Screen

struct HundredVaultsPlayView: View {
    @EnvironmentObject var store: EscapeStore
    @EnvironmentObject var vaults: HundredVaultsStore

    private var spec: VaultRoomSpec { vaults.currentRoom }

    var body: some View {
        ZStack {
            VaultTheme.walnutDeep.ignoresSafeArea()

            VStack(spacing: 0) {
                topHud
                sceneStage
                bottomSatchelBar
            }

            // Floating feedback toast
            if let msg = vaults.bannerText {
                VStack {
                    Text(msg)
                        .font(.system(size: 13, weight: .semibold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                        .padding(.horizontal, 16)
                        .padding(.vertical, 8)
                        .background(Capsule().fill(VaultTheme.walnutDeep.opacity(0.95)))
                        .overlay(Capsule().strokeBorder(vaults.bannerPositive ? VaultTheme.solvedEmerald : VaultTheme.brassBright, lineWidth: 1.5))
                        .shadow(color: .black.opacity(0.6), radius: 8)
                        .padding(.top, 58)
                    Spacer()
                }
                .allowsHitTesting(false)
            }

            // Close-up Puzzle / Clue / Door / Hint Modal
            if let modal = vaults.activeModal {
                HundredVaultsModalOverlay(modal: modal)
                    .transition(.opacity.combined(with: .scale(scale: 0.97)))
            }

            // Victory Overlay
            if vaults.roomEscaped {
                victoryOverlay
            }
        }
        .animation(.easeInOut(duration: 0.2), value: vaults.activeModal)
        .animation(.easeInOut(duration: 0.25), value: vaults.roomEscaped)
    }

    // MARK: Top HUD
    private var topHud: some View {
        HStack(spacing: 8) {
            Button {
                vaults.activeModal = nil
                store.route = .vaultsMap
                HapticsManager.shared.brassTap()
            } label: {
                Label(store.t("100 Vaults", "百门列表"), systemImage: "square.grid.2x2.fill")
                    .font(.system(size: 12.5, weight: .semibold, design: .serif))
                    .foregroundColor(VaultTheme.brassBright)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 6)
                    .background(Capsule().fill(VaultTheme.walnutMid))
                    .overlay(Capsule().strokeBorder(VaultTheme.brassMid.opacity(0.6), lineWidth: 1))
            }

            VStack(alignment: .leading, spacing: 1) {
                HStack(spacing: 6) {
                    Text(store.t(spec.roomTitle))
                        .font(.system(size: 14, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                        .lineLimit(1)
                    Text(store.t(spec.tier.badge))
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(VaultTheme.color(hex: spec.tier.colorHex))
                        .padding(.horizontal, 6)
                        .padding(.vertical, 2)
                        .background(Capsule().fill(VaultTheme.color(hex: spec.tier.colorHex).opacity(0.18)))
                }
                Text(objectiveLine)
                    .font(.system(size: 11, design: .serif))
                    .foregroundColor(VaultTheme.mutedBrassText)
                    .lineLimit(1)
            }

            Spacer()

            Button {
                vaults.triggerGlint()
            } label: {
                Image(systemName: "sparkles")
                    .font(.system(size: 14, weight: .bold))
                    .foregroundColor(vaults.glintActive ? VaultTheme.walnutDeep : VaultTheme.amberGlow)
                    .frame(width: 32, height: 32)
                    .background(Circle().fill(vaults.glintActive ? VaultTheme.amberGlow : VaultTheme.walnutMid))
                    .overlay(Circle().strokeBorder(VaultTheme.brassMid.opacity(0.65), lineWidth: 1))
            }

            Button {
                vaults.openHint()
            } label: {
                HStack(spacing: 4) {
                    Image(systemName: "lightbulb.fill")
                    Text(store.t("Hint", "提示"))
                }
                .font(.system(size: 12, weight: .semibold, design: .serif))
                .foregroundColor(VaultTheme.brassBright)
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(Capsule().fill(VaultTheme.walnutMid))
                .overlay(Capsule().strokeBorder(VaultTheme.brassMid.opacity(0.65), lineWidth: 1))
            }

            Button {
                vaults.resetCurrentRoom(lang: store.language)
            } label: {
                Image(systemName: "arrow.counterclockwise")
                    .font(.system(size: 13, weight: .bold))
                    .foregroundColor(VaultTheme.creamText)
                    .frame(width: 32, height: 32)
                    .background(Circle().fill(VaultTheme.walnutMid))
                    .overlay(Circle().strokeBorder(VaultTheme.brassMid.opacity(0.5), lineWidth: 1))
            }

            Button {
                store.toggleLanguage()
            } label: {
                Text(store.language.shortLabel)
                    .font(.system(size: 11.5, weight: .bold, design: .monospaced))
                    .foregroundColor(VaultTheme.brassBright)
                    .padding(.horizontal, 9)
                    .padding(.vertical, 6)
                    .background(Capsule().fill(VaultTheme.walnutMid))
                    .overlay(Capsule().strokeBorder(VaultTheme.brassMid, lineWidth: 1))
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 8)
        .background(VaultTheme.walnutDeep)
        .overlay(Rectangle().fill(VaultTheme.brassMid.opacity(0.35)).frame(height: 1), alignment: .bottom)
    }

    private var objectiveLine: String {
        if vaults.inventory.contains(.masterKey) {
            return store.t("Key ready! Tap the locked Vault Door to escape.", "钥匙已就绪！点击右侧密室大门逃离。")
        }
        if vaults.canCombineKeyHalves {
            return store.t("Both Relic Key Halves found — tap Forge Master Key below!", "两段秘钥已集齐——点击下方「锻造总钥匙」！")
        }
        switch spec.flow {
        case .toolClueSafe:
            if !vaults.toolFound {
                return store.t("1. Search the room for the hidden \(spec.toolName.en).", "1. 在房间内寻找隐藏的「\(spec.toolName.zh)」。")
            } else if !vaults.clueUnlocked {
                return store.t("2. Inspect the left clue station with your tool.", "2. 前往左侧线索台使用道具破译档案。")
            } else {
                return store.t("3. Crack the central vault mechanism to claim the key.", "3. 破解中央密码机关夺取逃脱钥匙。")
            }
        case .directMechanism:
            return store.t("Direct Breach · Solve the central contraption to claim the key.", "直破机关 · 直接破解中央精密装置夺取大门钥匙。")
        case .clueSynthesis:
            return store.t("Inspect the left dossier & crack the central cipher lock.", "检视左侧加密卷宗，推理并破解中央机关锁。")
        case .dualLockCraft:
            return store.t("Dual-Lock Vault · Crack Mech A (left) & Mech B (center), then Forge Key!", "双锁秘库 · 破解左侧机关 A 与中央机关 B，合成总钥匙！")
        }
    }

    // MARK: 16:9 Interactive Room Scene Stage
    private var sceneStage: some View {
        GeometryReader { outer in
            let availW = outer.size.width
            let availH = outer.size.height
            let aspect: CGFloat = 16.0 / 9.0
            let stageW = min(availW, availH * aspect)
            let stageH = stageW / aspect

            ZStack {
                Color.black

                ZStack {
                    Image(spec.scene.imageName)
                        .resizable()
                        .scaledToFill()
                        .frame(width: stageW, height: stageH)
                        .clipped()

                    // Subtle vignette
                    RadialGradient(
                        colors: [Color.clear, Color.black.opacity(0.35)],
                        center: .center,
                        startRadius: stageW * 0.30,
                        endRadius: stageW * 0.62
                    )
                    .allowsHitTesting(false)

                    // 1. Optional Hidden Brass Tool (ONLY in toolClueSafe before found)
                    if spec.flow == .toolClueSafe && !vaults.toolFound {
                        Button {
                            vaults.collectTool(lang: store.language)
                        } label: {
                            HStack(spacing: 5) {
                                Image(systemName: spec.toolSymbol)
                                    .font(.system(size: 13, weight: .bold))
                                Text(store.t(spec.toolName))
                                    .font(.system(size: 11, weight: .bold, design: .serif))
                            }
                            .foregroundColor(VaultTheme.walnutDeep)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 6)
                            .background(Capsule().fill(VaultTheme.amberGlow))
                            .overlay(Capsule().strokeBorder(VaultTheme.creamText, lineWidth: 1.5))
                            .shadow(color: VaultTheme.amberGlow.opacity(0.75), radius: vaults.glintActive ? 14 : 6)
                        }
                        .position(x: stageW * spec.scene.toolX, y: stageH * spec.scene.toolY)
                    }

                    // 2. Left Hotspot: Clue Dossier OR Mech A (hidden in directMechanism)
                    if spec.flow != .directMechanism {
                        let isDual = (spec.flow == .dualLockCraft)
                        let done = isDual ? vaults.halfATaken : vaults.clueUnlocked
                        let badgeText: String = isDual
                            ? store.t("Mech A · \(spec.secondaryPuzzle?.kind.label.en ?? "")", "机关 A · \(spec.secondaryPuzzle?.kind.label.zh ?? "")")
                            : store.t(spec.scene.clueSpotName)
                        sceneHotspotButton(
                            rect: spec.scene.clueRect,
                            stageW: stageW, stageH: stageH,
                            label: badgeText,
                            icon: isDual ? (spec.secondaryPuzzle?.kind.icon ?? "gearshape.fill") : "doc.text.magnifyingglass",
                            isDone: done,
                            isAlert: vaults.glintActive && !done
                        ) {
                            vaults.openClueOrMechA(lang: store.language)
                        }
                    }

                    // 3. Center Hotspot: Primary Vault Mechanism (Safe / Lockbox / Console)
                    let safeLabel = (spec.flow == .dualLockCraft)
                        ? store.t("Mech B · \(spec.primaryPuzzle.kind.label.en)", "机关 B · \(spec.primaryPuzzle.kind.label.zh)")
                        : store.t("\(spec.scene.safeSpotName.en) · \(spec.primaryPuzzle.kind.label.en)", "\(spec.scene.safeSpotName.zh) · \(spec.primaryPuzzle.kind.label.zh)")
                    sceneHotspotButton(
                        rect: spec.scene.safeRect,
                        stageW: stageW, stageH: stageH,
                        label: safeLabel,
                        icon: spec.primaryPuzzle.kind.icon,
                        isDone: vaults.primaryLootTaken,
                        isAlert: vaults.glintActive && !vaults.primaryLootTaken
                    ) {
                        vaults.openSafe()
                    }

                    // 4. Right Hotspot: Locked Vault Exit Door
                    let keyReady = vaults.inventory.contains(.masterKey)
                    sceneHotspotButton(
                        rect: spec.scene.doorRect,
                        stageW: stageW, stageH: stageH,
                        label: keyReady ? store.t("Unlock & Escape!", "用钥匙开门逃离！") : store.t(spec.scene.doorSpotName),
                        icon: keyReady ? "door.left.hand.open" : "lock.fill",
                        isDone: keyReady,
                        isAlert: keyReady || vaults.glintActive
                    ) {
                        vaults.openDoor()
                    }
                }
                .frame(width: stageW, height: stageH)
                .clipShape(RoundedRectangle(cornerRadius: 6, style: .continuous))
            }
            .frame(width: availW, height: availH)
        }
    }

    private func sceneHotspotButton(
        rect: VaultHotspotRect,
        stageW: CGFloat,
        stageH: CGFloat,
        label: String,
        icon: String,
        isDone: Bool,
        isAlert: Bool,
        action: @escaping () -> Void
    ) -> some View {
        let w = max(76, stageW * rect.w)
        let h = max(62, stageH * rect.h)
        let strokeColor: Color = isDone ? VaultTheme.solvedEmerald : (isAlert ? VaultTheme.amberGlow : VaultTheme.brassBright.opacity(0.65))

        return Button(action: action) {
            ZStack(alignment: .bottom) {
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .fill(Color.black.opacity(isAlert ? 0.16 : 0.06))
                    .overlay(
                        RoundedRectangle(cornerRadius: 12, style: .continuous)
                            .strokeBorder(strokeColor, style: StrokeStyle(lineWidth: isAlert ? 2.4 : 1.3, dash: isDone ? [] : [6, 4]))
                    )
                    .shadow(color: isAlert ? strokeColor.opacity(0.55) : Color.clear, radius: 10)

                HStack(spacing: 5) {
                    Image(systemName: isDone ? "checkmark.circle.fill" : icon)
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(isDone ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                    Text(label)
                        .font(.system(size: 11, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                        .lineLimit(1)
                }
                .padding(.horizontal, 9)
                .padding(.vertical, 4)
                .background(Capsule().fill(VaultTheme.walnutDeep.opacity(0.92)))
                .overlay(Capsule().strokeBorder(strokeColor, lineWidth: 1.1))
                .offset(y: 12)
            }
            .frame(width: w, height: h)
        }
        .buttonStyle(.plain)
        .position(x: stageW * rect.cx, y: stageH * rect.cy)
    }

    // MARK: Bottom Satchel & Inline Combine Bar
    private var bottomSatchelBar: some View {
        HStack(spacing: 10) {
            HStack(spacing: 6) {
                Image(systemName: "briefcase.fill")
                    .foregroundColor(VaultTheme.brassBright)
                Text(store.t("SATCHEL", "随身背包"))
                    .font(.system(size: 11, weight: .black, design: .monospaced))
                    .foregroundColor(VaultTheme.mutedBrassText)
            }

            if vaults.inventory.isEmpty {
                Text(store.t("Empty — tap glowing mechanisms in the room.", "空——点击房间内的机关线索开始探索。"))
                    .font(.system(size: 12, design: .serif))
                    .foregroundColor(VaultTheme.mutedBrassText.opacity(0.8))
            } else {
                ForEach(vaults.inventory) { item in
                    let isSel = (vaults.selectedItem == item)
                    Button {
                        vaults.selectInventory(item)
                    } label: {
                        HStack(spacing: 6) {
                            Image(systemName: iconFor(item))
                                .font(.system(size: 13, weight: .bold))
                                .foregroundColor(item == .masterKey ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                            Text(labelFor(item))
                                .font(.system(size: 12, weight: .bold, design: .serif))
                                .foregroundColor(VaultTheme.creamText)
                        }
                        .padding(.horizontal, 11)
                        .padding(.vertical, 6)
                        .background(Capsule().fill(isSel ? VaultTheme.walnutLight : VaultTheme.velvetSlot))
                        .overlay(Capsule().strokeBorder(isSel ? VaultTheme.amberGlow : VaultTheme.brassMid.opacity(0.65), lineWidth: isSel ? 2 : 1))
                    }
                }
            }

            Spacer()

            // Prominent 1-Tap Forge Button whenever Key Bow (A) + Key Blade (B) are both collected!
            if vaults.canCombineKeyHalves {
                Button {
                    vaults.combineKeyHalves(lang: store.language)
                } label: {
                    HStack(spacing: 6) {
                        Image(systemName: "hammer.fill")
                        Text(store.t("Forge Master Key (A + B)", "合成总钥匙 (A + B)"))
                    }
                    .font(.system(size: 13, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.walnutDeep)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 7)
                    .background(Capsule().fill(VaultTheme.solvedEmerald))
                    .overlay(Capsule().strokeBorder(VaultTheme.creamText, lineWidth: 1.5))
                }
            } else if vaults.inventory.contains(.masterKey) {
                Button {
                    vaults.tryUnlockDoor(lang: store.language)
                } label: {
                    HStack(spacing: 6) {
                        Image(systemName: "key.fill")
                        Text(store.t("Unlock Exit Door", "开启密室逃脱"))
                    }
                    .font(.system(size: 13, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.walnutDeep)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 7)
                    .background(Capsule().fill(VaultTheme.brassBright))
                    .overlay(Capsule().strokeBorder(VaultTheme.creamText, lineWidth: 1.4))
                }
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 9)
        .background(VaultTheme.walnutMid)
        .overlay(Rectangle().fill(VaultTheme.brassMid.opacity(0.4)).frame(height: 1), alignment: .top)
    }

    private func iconFor(_ item: VaultInventoryItem) -> String {
        switch item {
        case .tool: return spec.toolSymbol
        case .keyHalfA: return "key.horizontal"
        case .keyHalfB: return "wrench.adjustable"
        case .masterKey: return "key.fill"
        }
    }

    private func labelFor(_ item: VaultInventoryItem) -> String {
        switch item {
        case .tool: return store.t(spec.toolName)
        case .keyHalfA: return store.t(spec.keyHalfAName)
        case .keyHalfB: return store.t(spec.keyHalfBName)
        case .masterKey: return store.t(spec.keyName)
        }
    }

    // MARK: Victory Overlay
    private var victoryOverlay: some View {
        ZStack {
            Color.black.opacity(0.75).ignoresSafeArea()

            VStack(spacing: 16) {
                Image(systemName: spec.isBoss ? "crown.fill" : "checkmark.seal.fill")
                    .font(.system(size: 48))
                    .foregroundColor(spec.isBoss ? VaultTheme.amberGlow : VaultTheme.solvedEmerald)
                    .shadow(color: VaultTheme.amberGlow.opacity(0.5), radius: 12)

                Text(spec.isBoss ? store.t("BOSS VAULT BREACHED!", "首领金库成功突破！") : store.t("VAULT #\(spec.number) ESCAPED!", "成功逃离第 \(spec.number) 室！"))
                    .font(.system(size: 24, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.creamText)

                Text(store.t("\(spec.scene.name.en) · \(vaults.completedRooms.count) / 100 Vaults Cleared", "\(spec.scene.name.zh) · 总进度 \(vaults.completedRooms.count) / 100 室"))
                    .font(.system(size: 14, design: .serif))
                    .foregroundColor(VaultTheme.mutedBrassText)

                HStack(spacing: 12) {
                    if spec.number < 100 {
                        Button {
                            let nextNum = spec.number + 1
                            vaults.loadRoom(nextNum, announce: true, lang: store.language)
                            store.route = .vaultsPlaying(nextNum)
                        } label: {
                            HStack(spacing: 6) {
                                Text(store.t("Next Vault #\(spec.number + 1)", "进入第 \(spec.number + 1) 室"))
                                Image(systemName: "arrow.right")
                            }
                        }
                        .buttonStyle(BrassActionButtonStyle(prominent: true))
                    }

                    Button {
                        vaults.roomEscaped = false
                        store.route = .vaultsMap
                    } label: {
                        Text(store.t("100 Vaults Map", "返回百门地图"))
                    }
                    .buttonStyle(BrassActionButtonStyle(prominent: false))
                }
            }
            .padding(28)
            .frame(maxWidth: 460)
            .brassCard(cornerRadius: 20, borderWidth: 2)
        }
    }
}

// MARK: - Zero-Scroll Close-Up Modal Overlay (All 13 Adult Mechanics)

struct HundredVaultsModalOverlay: View {
    @EnvironmentObject var store: EscapeStore
    @EnvironmentObject var vaults: HundredVaultsStore
    let modal: VaultModal

    private var spec: VaultRoomSpec { vaults.currentRoom }

    var body: some View {
        ZStack {
            Color.black.opacity(0.72)
                .ignoresSafeArea()
                .onTapGesture { vaults.activeModal = nil }

            VStack(spacing: 0) {
                // Header
                HStack {
                    Text(modalTitle)
                        .font(.system(size: 16, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.brassBright)
                    Spacer()
                    Button {
                        vaults.activeModal = nil
                        HapticsManager.shared.brassTap()
                    } label: {
                        Image(systemName: "xmark.circle.fill")
                            .font(.system(size: 22))
                            .foregroundColor(VaultTheme.mutedBrassText)
                    }
                }
                .padding(.horizontal, 18)
                .padding(.vertical, 11)
                .background(VaultTheme.walnutMid)
                .overlay(Rectangle().fill(VaultTheme.brassMid.opacity(0.45)).frame(height: 1), alignment: .bottom)

                // Top-Pinned Instant Collect Banner (ZERO scrolling needed!)
                if modal == .mechA && vaults.mechASolved && !vaults.halfATaken {
                    collectBanner(
                        title: store.t("Mechanism A Unlocked!", "机关 A 已破解！"),
                        buttonLabel: store.t("Collect Key Bow (A)", "立即拾取秘钥柄 (A)")
                    ) { vaults.collectMechALoot(lang: store.language) }
                } else if modal == .safe && vaults.primarySolved && !vaults.primaryLootTaken {
                    let btnText = (spec.flow == .dualLockCraft)
                        ? store.t("Collect Key Blade (B)", "立即拾取秘钥齿 (B)")
                        : store.t("Collect \(spec.keyName.en)", "立即拾取「\(spec.keyName.zh)」")
                    collectBanner(
                        title: store.t("Vault Mechanism Unlocked!", "密码机关已开启！"),
                        buttonLabel: btnText
                    ) { vaults.collectPrimaryLoot(lang: store.language) }
                }

                // Body with ViewThatFits (never forces scrolling on iPad!)
                ViewThatFits(in: .vertical) {
                    modalBody
                        .padding(16)
                    ScrollView(showsIndicators: false) {
                        modalBody
                            .padding(16)
                    }
                }
            }
            .frame(maxWidth: 640)
            .background(RoundedRectangle(cornerRadius: 18, style: .continuous).fill(VaultTheme.walnutDeep))
            .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
            .overlay(RoundedRectangle(cornerRadius: 18, style: .continuous).strokeBorder(VaultTheme.brassMid, lineWidth: 1.8))
            .shadow(color: .black.opacity(0.75), radius: 22)
            .padding(.horizontal, 20)
            .padding(.vertical, 16)
        }
    }

    private func collectBanner(title: String, buttonLabel: String, action: @escaping () -> Void) -> some View {
        HStack(spacing: 12) {
            Image(systemName: "key.fill")
                .font(.system(size: 18, weight: .bold))
                .foregroundColor(VaultTheme.solvedEmerald)
            Text(title)
                .font(.system(size: 14, weight: .bold, design: .serif))
                .foregroundColor(VaultTheme.creamText)
            Spacer()
            Button(action: action) {
                Text(buttonLabel)
                    .font(.system(size: 13, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.walnutDeep)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 7)
                    .background(Capsule().fill(VaultTheme.solvedEmerald))
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 9)
        .background(VaultTheme.emeraldDark)
        .overlay(Rectangle().fill(VaultTheme.solvedEmerald.opacity(0.7)).frame(height: 1.2), alignment: .bottom)
    }

    private var modalTitle: String {
        switch modal {
        case .clue: return store.t(spec.scene.clueSpotName)
        case .mechA: return store.t("Mechanism A · \(spec.secondaryPuzzle?.title.en ?? "")", "机关 A · \(spec.secondaryPuzzle?.title.zh ?? "")")
        case .safe: return store.t(spec.primaryPuzzle.title)
        case .door: return store.t(spec.scene.doorSpotName)
        case .hint: return store.t("Detective Field Hints", "侦探阶梯提示")
        }
    }

    @ViewBuilder
    private var modalBody: some View {
        switch modal {
        case .clue:
            clueContent
        case .mechA:
            if let sec = spec.secondaryPuzzle {
                puzzleContent(sec, isSecondary: true)
            }
        case .safe:
            puzzleContent(spec.primaryPuzzle, isSecondary: false)
        case .door:
            doorContent
        case .hint:
            hintContent
        }
    }

    // MARK: Clue Modal
    private var clueContent: some View {
        VStack(spacing: 14) {
            if !vaults.clueUnlocked {
                Image(systemName: "lock.doc.fill")
                    .font(.system(size: 38))
                    .foregroundColor(VaultTheme.brassBright)
                Text(store.t("This sealed dossier requires \(spec.toolName.en) to inspect.", "这份密封档案需要使用「\(spec.toolName.zh)」才能破译。"))
                    .font(.system(size: 14, design: .serif))
                    .foregroundColor(VaultTheme.creamText)
                    .multilineTextAlignment(.center)
                Button {
                    vaults.unlockClueWithTool(lang: store.language)
                } label: {
                    HStack(spacing: 6) {
                        Image(systemName: spec.toolSymbol)
                        Text(vaults.inventory.contains(.tool) ? store.t("Use \(spec.toolName.en)", "使用「\(spec.toolName.zh)」破译") : store.t("Find \(spec.toolName.en) First", "先在房间寻找道具"))
                    }
                }
                .buttonStyle(BrassActionButtonStyle(prominent: vaults.inventory.contains(.tool)))
            } else {
                VStack(alignment: .leading, spacing: 8) {
                    Text(store.t("DECODED FIELD DOSSIER", "已破译的密室档案"))
                        .font(.system(size: 11, weight: .black, design: .monospaced))
                        .foregroundColor(VaultTheme.brassDark)
                    Text(store.t(spec.primaryPuzzle.clueBody))
                        .font(.system(size: 15, weight: .semibold, design: .serif))
                        .foregroundColor(VaultTheme.inkSepia)
                        .lineSpacing(4)
                        .fixedSize(horizontal: false, vertical: true)
                }
                .padding(16)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(VaultTheme.parchment))
                .overlay(RoundedRectangle(cornerRadius: 12, style: .continuous).strokeBorder(VaultTheme.brassDark, lineWidth: 1.5))

                Button {
                    vaults.openSafe()
                } label: {
                    HStack(spacing: 6) {
                        Image(systemName: spec.primaryPuzzle.kind.icon)
                        Text(store.t("Open Vault Mechanism", "前往破解中央机关"))
                    }
                }
                .buttonStyle(BrassActionButtonStyle(prominent: true))
            }
        }
    }

    // MARK: Door Modal
    private var doorContent: some View {
        let hasKey = vaults.inventory.contains(.masterKey)
        return VStack(spacing: 14) {
            Image(systemName: hasKey ? "door.left.hand.open" : "lock.shield.fill")
                .font(.system(size: 44))
                .foregroundColor(hasKey ? VaultTheme.solvedEmerald : VaultTheme.brassBright)

            Text(hasKey
                 ? store.t("\(spec.keyName.en) fits the heavy brass lock!", "「\(spec.keyName.zh)」与厚重黄铜锁孔严丝合缝！")
                 : store.t("Heavy deadbolts bar the way. Obtain \(spec.keyName.en) first.", "厚重铁闩紧锁大门，请先获取「\(spec.keyName.zh)」。"))
                .font(.system(size: 14.5, design: .serif))
                .foregroundColor(VaultTheme.creamText)
                .multilineTextAlignment(.center)

            if vaults.canCombineKeyHalves {
                Button {
                    vaults.combineKeyHalves(lang: store.language)
                } label: {
                    Text(store.t("Forge Master Key (A + B) Now", "立即合成总钥匙 (A + B)"))
                }
                .buttonStyle(BrassActionButtonStyle(prominent: true))
            } else {
                Button {
                    vaults.tryUnlockDoor(lang: store.language)
                } label: {
                    Text(hasKey ? store.t("Turn Key & Escape Vault", "转动钥匙 · 逃离密室") : store.t("Test Locked Door", "尝试推门"))
                }
                .buttonStyle(BrassActionButtonStyle(prominent: hasKey))
            }
        }
    }

    // MARK: 3-Tier Detective Hints Modal
    private var hintContent: some View {
        let focusSecondary = (spec.flow == .dualLockCraft && !vaults.mechASolved)
        let activePuzzle = focusSecondary ? (spec.secondaryPuzzle ?? spec.primaryPuzzle) : spec.primaryPuzzle

        return VStack(alignment: .leading, spacing: 12) {
            hintBox(
                tier: 1,
                title: store.t("Tier 1 · Next Step", "一层 · 当前方向"),
                text: objectiveLineForHint(focusSecondary: focusSecondary)
            )
            if vaults.hintTier >= 2 {
                hintBox(
                    tier: 2,
                    title: store.t("Tier 2 · Deduction Nudge", "二层 · 推理思路"),
                    text: store.t(activePuzzle.hintNudge)
                )
            }
            if vaults.hintTier >= 3 {
                hintBox(
                    tier: 3,
                    title: store.t("Tier 3 · Direct Solution", "三层 · 完整答案"),
                    text: store.t(activePuzzle.hintSolution)
                )
            }

            HStack {
                if vaults.hintTier < 3 {
                    Button {
                        vaults.hintTier += 1
                        HapticsManager.shared.brassTap()
                    } label: {
                        Text(vaults.hintTier == 1 ? store.t("Reveal Tier 2 Clue", "查看二层推理提示") : store.t("Reveal Tier 3 Answer", "查看三层完整解答"))
                    }
                    .buttonStyle(BrassActionButtonStyle(prominent: true))
                }
                Spacer()
            }
        }
    }

    private func objectiveLineForHint(focusSecondary: Bool) -> String {
        if vaults.inventory.contains(.masterKey) {
            return store.t("Tap the right Vault Door to use your key and escape!", "点击右侧密室大门即可使用钥匙逃离！")
        }
        if vaults.canCombineKeyHalves {
            return store.t("Tap the green 'Forge Master Key (A + B)' button in the bottom bar!", "点击底部绿色「合成总钥匙 (A + B)」按钮！")
        }
        if spec.flow == .toolClueSafe && !vaults.toolFound {
            return store.t("Pick up the glowing \(spec.toolName.en) in the room scene first.", "先在房间画面中拾取发光的「\(spec.toolName.zh)」。")
        }
        if spec.flow == .toolClueSafe && !vaults.clueUnlocked {
            return store.t("Tap the left clue station and apply \(spec.toolName.en) to decode the dossier.", "点击左侧线索台并用「\(spec.toolName.zh)」破译档案。")
        }
        if focusSecondary {
            return store.t("Crack Mechanism A on the left first to earn Key Bow (A).", "先破解左侧的「机关 A」以获取秘钥柄 (A)。")
        }
        return store.t("Inspect the clue plaque and solve the central \(spec.primaryPuzzle.kind.label.en).", "对照线索铭牌，破解中央的「\(spec.primaryPuzzle.kind.label.zh)」。")
    }

    private func hintBox(tier: Int, title: String, text: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(title)
                .font(.system(size: 11, weight: .black, design: .monospaced))
                .foregroundColor(tier == 3 ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
            Text(text)
                .font(.system(size: 13.5, design: .serif))
                .foregroundColor(VaultTheme.creamText)
                .fixedSize(horizontal: false, vertical: true)
        }
        .padding(12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RoundedRectangle(cornerRadius: 10).fill(VaultTheme.walnutMid))
        .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.brassMid.opacity(0.45), lineWidth: 1))
    }

    // MARK: Unified Dispatcher for All 13 Adult Mechanics
    @ViewBuilder
    private func puzzleContent(_ puzzle: VaultPuzzleSpec, isSecondary: Bool) -> some View {
        let solved = isSecondary ? vaults.mechASolved : vaults.primarySolved
        let showEmbeddedClue = isSecondary || spec.flow != .toolClueSafe || vaults.clueUnlocked

        VStack(spacing: 12) {
            Text(store.t(puzzle.prompt))
                .font(.system(size: 13.5, weight: .medium, design: .serif))
                .foregroundColor(VaultTheme.creamText)
                .multilineTextAlignment(.center)
                .fixedSize(horizontal: false, vertical: true)

            // Embedded clue parchment strip (only when unlocked or self-contained)
            if showEmbeddedClue && (puzzle.kind == .cipherLock || puzzle.kind == .algebraLock || puzzle.kind == .sequenceLock || puzzle.kind == .wordLock || puzzle.kind == .runeSequence || puzzle.kind == .organNotes || puzzle.kind == .lightsOut) {
                Text(store.t(puzzle.clueBody))
                    .font(.system(size: 13, weight: .semibold, design: .monospaced))
                    .foregroundColor(VaultTheme.inkSepia)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 8)
                    .frame(maxWidth: .infinity)
                    .background(RoundedRectangle(cornerRadius: 10).fill(VaultTheme.parchment))
                    .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.brassDark, lineWidth: 1.2))
            } else if !showEmbeddedClue {
                Text(store.t("Tip: Decode the left Clue Dossier with your \(spec.toolName.en) to reveal the full cipher!", "提示：先用「\(spec.toolName.zh)」破译左侧档案即可显现完整线索！"))
                    .font(.system(size: 12, design: .serif))
                    .foregroundColor(VaultTheme.amberGlow)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 6)
                    .background(RoundedRectangle(cornerRadius: 8).fill(VaultTheme.walnutMid))
            }

            switch puzzle.kind {
            case .cipherLock, .algebraLock, .sequenceLock:
                digitRollersView(solved: solved)
            case .wordLock:
                wordCryptexView(solved: solved)
            case .pipeConnect:
                if let pipe = puzzle.pipe {
                    pipeConduitView(pipe: pipe, isSecondary: isSecondary, solved: solved)
                }
            case .gearSync:
                if let gear = puzzle.gear {
                    gearSyncView(gear: gear, isSecondary: isSecondary, solved: solved)
                }
            case .mazeGrid:
                if let maze = puzzle.maze {
                    mazeGridView(maze: maze, isSecondary: isSecondary, solved: solved)
                }
            case .lightsOut:
                if let lights = puzzle.lights {
                    lightsOutView(lights: lights, isSecondary: isSecondary, solved: solved)
                }
            case .runeSequence:
                runeSequenceView(puzzle: puzzle, solved: solved)
            case .balanceSum:
                balanceScaleView(puzzle: puzzle, solved: solved)
            case .organNotes:
                organPipesView(puzzle: puzzle, solved: solved)
            case .deductionPick:
                deductionCardsView(puzzle: puzzle, solved: solved)
            case .mirrorMatrix:
                mirrorMatrixView(puzzle: puzzle, solved: solved)
            }
        }
    }

    // 1-3. Digit Rollers
    private func digitRollersView(solved: Bool) -> some View {
        HStack(spacing: 12) {
            ForEach(vaults.digitValues.indices, id: \.self) { i in
                VStack(spacing: 6) {
                    Button { vaults.stepDigit(at: i, delta: 1, lang: store.language) } label: {
                        Image(systemName: "chevron.up")
                            .font(.system(size: 14, weight: .bold))
                            .foregroundColor(VaultTheme.brassBright)
                            .frame(width: 52, height: 28)
                            .background(RoundedRectangle(cornerRadius: 7).fill(VaultTheme.walnutLight))
                    }
                    Text("\(vaults.digitValues[i])")
                        .font(.system(size: 28, weight: .black, design: .monospaced))
                        .foregroundColor(solved ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                        .frame(width: 56, height: 60)
                        .background(RoundedRectangle(cornerRadius: 10).fill(VaultTheme.walnutMid))
                        .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(solved ? VaultTheme.solvedEmerald : VaultTheme.brassMid, lineWidth: 2))
                    Button { vaults.stepDigit(at: i, delta: -1, lang: store.language) } label: {
                        Image(systemName: "chevron.down")
                            .font(.system(size: 14, weight: .bold))
                            .foregroundColor(VaultTheme.brassBright)
                            .frame(width: 52, height: 28)
                            .background(RoundedRectangle(cornerRadius: 7).fill(VaultTheme.walnutLight))
                    }
                }
            }
        }
    }

    // 4. Word Cryptex
    private func wordCryptexView(solved: Bool) -> some View {
        let letters = Array("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
        return HStack(spacing: 8) {
            ForEach(vaults.wordIndices.indices, id: \.self) { i in
                VStack(spacing: 5) {
                    Button { vaults.stepWordLetter(at: i, delta: 1, lang: store.language) } label: {
                        Image(systemName: "chevron.up")
                            .font(.system(size: 13, weight: .bold))
                            .foregroundColor(VaultTheme.brassBright)
                            .frame(width: 48, height: 26)
                            .background(RoundedRectangle(cornerRadius: 7).fill(VaultTheme.walnutLight))
                    }
                    Text(String(letters[vaults.wordIndices[i]]))
                        .font(.system(size: 26, weight: .black, design: .monospaced))
                        .foregroundColor(solved ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                        .frame(width: 52, height: 56)
                        .background(RoundedRectangle(cornerRadius: 10).fill(VaultTheme.walnutMid))
                        .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(solved ? VaultTheme.solvedEmerald : VaultTheme.brassMid, lineWidth: 2))
                    Button { vaults.stepWordLetter(at: i, delta: -1, lang: store.language) } label: {
                        Image(systemName: "chevron.down")
                            .font(.system(size: 13, weight: .bold))
                            .foregroundColor(VaultTheme.brassBright)
                            .frame(width: 48, height: 26)
                            .background(RoundedRectangle(cornerRadius: 7).fill(VaultTheme.walnutLight))
                    }
                }
            }
        }
    }

    // 5. Pipe Conduit Matrix (3x3 / 4x4 / 5x5 vector Canvas)
    private func pipeConduitView(pipe: VaultPipeSpec, isSecondary: Bool, solved: Bool) -> some View {
        let sim = HundredVaultsStore.simulatePipe(spec: pipe, rots: vaults.pipeRots)
        let n = pipe.gridSize
        let cellSize: CGFloat = (n == 3) ? 74 : (n == 4 ? 60 : 50)
        let cols = Array(repeating: GridItem(.fixed(cellSize), spacing: 5), count: n)

        return VStack(spacing: 8) {
            HStack {
                Text("▶ IN (1,1)")
                    .font(.system(size: 11, weight: .black, design: .monospaced))
                    .foregroundColor(VaultTheme.amberGlow)
                Spacer()
                Text(solved ? store.t("FLOW ACTIVE", "已全线导通") : store.t("Tap tiles to rotate 90°", "点击管片顺时针旋转 90°"))
                    .font(.system(size: 11, design: .serif))
                    .foregroundColor(solved ? VaultTheme.solvedEmerald : VaultTheme.mutedBrassText)
                Spacer()
                Text("OUT (\(n),\(n)) ▶")
                    .font(.system(size: 11, weight: .black, design: .monospaced))
                    .foregroundColor(solved ? VaultTheme.solvedEmerald : VaultTheme.mutedBrassText)
            }
            .frame(maxWidth: CGFloat(n) * (cellSize + 5) + 16)

            LazyVGrid(columns: cols, spacing: 5) {
                ForEach(0..<(n * n), id: \.self) { idx in
                    let isLit = sim.lit.contains(idx)
                    let shape = pipe.shapes[idx]
                    let rot = idx < vaults.pipeRots.count ? vaults.pipeRots[idx] : 0
                    let openings = HundredVaultsStore.pipeOpenings(shape: shape, rotation: rot)

                    Button {
                        vaults.rotatePipe(idx, isSecondary: isSecondary, lang: store.language)
                    } label: {
                        VaultPipeCellCanvas(openings: openings, isLit: isLit, isSolved: solved)
                            .frame(width: cellSize, height: cellSize)
                            .background(RoundedRectangle(cornerRadius: 8).fill(isLit ? Color(red: 0.20, green: 0.16, blue: 0.08) : VaultTheme.walnutMid))
                            .overlay(RoundedRectangle(cornerRadius: 8).strokeBorder(isLit ? VaultTheme.amberGlow : VaultTheme.brassDark, lineWidth: isLit ? 1.8 : 1.1))
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    // 6. Coupled Gears (3 or 4 rotating brass gears)
    private func gearSyncView(gear: VaultGearSpec, isSecondary: Bool, solved: Bool) -> some View {
        VStack(spacing: 12) {
            HStack(spacing: 14) {
                ForEach(0..<gear.count, id: \.self) { i in
                    let ang = i < vaults.gearAngles.count ? vaults.gearAngles[i] : 0
                    let aligned = (ang == 0)
                    Button {
                        vaults.tapGear(i, isSecondary: isSecondary, lang: store.language)
                    } label: {
                        VStack(spacing: 5) {
                            ZStack {
                                Circle()
                                    .fill(VaultTheme.walnutMid)
                                    .frame(width: 78, height: 78)
                                    .overlay(Circle().strokeBorder(aligned ? VaultTheme.solvedEmerald : VaultTheme.brassMid, lineWidth: aligned ? 2.5 : 1.6))
                                Image(systemName: "gearshape.fill")
                                    .font(.system(size: 52))
                                    .foregroundColor(aligned ? VaultTheme.solvedEmerald.opacity(0.42) : VaultTheme.brassMid.opacity(0.45))
                                    .rotationEffect(.degrees(Double(ang) * 90))
                                Image(systemName: "arrow.up")
                                    .font(.system(size: 24, weight: .black))
                                    .foregroundColor(aligned ? VaultTheme.solvedEmerald : VaultTheme.amberGlow)
                                    .rotationEffect(.degrees(Double(ang) * 90))
                            }
                            Text(store.t("Gear \(i + 1)", "齿轮 \(i + 1)"))
                                .font(.system(size: 11.5, weight: .bold, design: .monospaced))
                                .foregroundColor(VaultTheme.creamText)
                        }
                    }
                    .buttonStyle(.plain)
                }
            }

            HStack {
                Text(store.t(spec.flow == .dualLockCraft && isSecondary ? (spec.secondaryPuzzle?.clueBody ?? LText("", "")) : spec.primaryPuzzle.clueBody))
                    .font(.system(size: 11, design: .monospaced))
                    .foregroundColor(VaultTheme.mutedBrassText)
                Spacer()
                Button {
                    vaults.resetGears(isSecondary: isSecondary)
                } label: {
                    Text(store.t("Reset", "重置"))
                        .font(.system(size: 11.5, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.brassBright)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 5)
                        .background(Capsule().fill(VaultTheme.walnutLight))
                }
            }
        }
    }

    // 7. Security Laser Maze (4x4 / 5x5+Relic / 6x6+Relic)
    private func mazeGridView(maze: VaultMazeSpec, isSecondary: Bool, solved: Bool) -> some View {
        let n = maze.gridSize
        let cell: CGFloat = (n == 4) ? 46 : (n == 5 ? 40 : 34)
        let cols = Array(repeating: GridItem(.fixed(cell), spacing: 3), count: n)

        return HStack(spacing: 20) {
            LazyVGrid(columns: cols, spacing: 3) {
                ForEach(0..<(n * n), id: \.self) { idx in
                    let isWall = maze.walls.contains(idx)
                    let isPlayer = (vaults.mazePos == idx)
                    let isGoal = (maze.goal == idx)
                    let isRelic = (maze.relicIndex == idx && !vaults.mazeHasRelic)

                    ZStack {
                        RoundedRectangle(cornerRadius: 6)
                            .fill(isWall ? Color(red: 0.25, green: 0.16, blue: 0.11) : (isPlayer ? VaultTheme.brassBright : VaultTheme.velvetSlot))
                            .overlay(RoundedRectangle(cornerRadius: 6).strokeBorder(isWall ? VaultTheme.brassDark : VaultTheme.brassMid.opacity(0.45), lineWidth: 1))

                        if isPlayer {
                            Image(systemName: "figure.walk")
                                .font(.system(size: cell * 0.48, weight: .black))
                                .foregroundColor(VaultTheme.walnutDeep)
                        } else if isRelic {
                            Image(systemName: "star.fill")
                                .font(.system(size: cell * 0.46))
                                .foregroundColor(VaultTheme.amberGlow)
                        } else if isGoal {
                            Image(systemName: vaults.mazeHasRelic ? "key.fill" : "lock.fill")
                                .font(.system(size: cell * 0.44))
                                .foregroundColor(vaults.mazeHasRelic ? VaultTheme.solvedEmerald : VaultTheme.crimsonSeal)
                        } else if isWall {
                            Image(systemName: "xmark")
                                .font(.system(size: cell * 0.34, weight: .bold))
                                .foregroundColor(VaultTheme.brassDark.opacity(0.7))
                        }
                    }
                    .frame(width: cell, height: cell)
                }
            }

            // Compact Tactile D-Pad
            VStack(spacing: 6) {
                if maze.relicIndex != nil {
                    Text(vaults.mazeHasRelic ? store.t("★ Relic Ready", "★ 芯片已取") : store.t("Find ★ First", "先取 ★ 芯片"))
                        .font(.system(size: 11, weight: .bold, design: .monospaced))
                        .foregroundColor(vaults.mazeHasRelic ? VaultTheme.solvedEmerald : VaultTheme.amberGlow)
                }
                dpadBtn("chevron.up") { vaults.moveMaze(dr: -1, dc: 0, isSecondary: isSecondary, lang: store.language) }
                HStack(spacing: 6) {
                    dpadBtn("chevron.left") { vaults.moveMaze(dr: 0, dc: -1, isSecondary: isSecondary, lang: store.language) }
                    dpadBtn("arrow.counterclockwise") { vaults.resetMaze(isSecondary: isSecondary) }
                    dpadBtn("chevron.right") { vaults.moveMaze(dr: 0, dc: 1, isSecondary: isSecondary, lang: store.language) }
                }
                dpadBtn("chevron.down") { vaults.moveMaze(dr: 1, dc: 0, isSecondary: isSecondary, lang: store.language) }
            }
        }
    }

    private func dpadBtn(_ icon: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: icon)
                .font(.system(size: 16, weight: .bold))
                .foregroundColor(VaultTheme.brassBright)
                .frame(width: 44, height: 40)
                .background(RoundedRectangle(cornerRadius: 9).fill(VaultTheme.walnutLight))
                .overlay(RoundedRectangle(cornerRadius: 9).strokeBorder(VaultTheme.brassMid.opacity(0.6), lineWidth: 1))
        }
    }

    // 8. Coupled Lights-Out / Relay Breakers
    private func lightsOutView(lights: VaultLightsSpec, isSecondary: Bool, solved: Bool) -> some View {
        VStack(spacing: 12) {
            HStack(spacing: 10) {
                ForEach(0..<lights.count, id: \.self) { i in
                    let isOn = i < vaults.lightStates.count ? vaults.lightStates[i] : false
                    Button {
                        vaults.toggleLight(i, isSecondary: isSecondary, lang: store.language)
                    } label: {
                        VStack(spacing: 6) {
                            Circle()
                                .fill(isOn ? (solved ? VaultTheme.solvedEmerald : VaultTheme.amberGlow) : VaultTheme.walnutDeep)
                                .frame(width: 24, height: 24)
                                .overlay(Circle().strokeBorder(VaultTheme.brassBright, lineWidth: 1.5))
                                .shadow(color: isOn ? VaultTheme.amberGlow.opacity(0.8) : .clear, radius: 8)
                            Text(store.t(lights.labels[i]))
                                .font(.system(size: 15, weight: .black, design: .serif))
                                .foregroundColor(VaultTheme.creamText)
                            Text(isOn ? "ON" : "OFF")
                                .font(.system(size: 10, weight: .bold, design: .monospaced))
                                .foregroundColor(isOn ? VaultTheme.solvedEmerald : VaultTheme.mutedBrassText)
                        }
                        .frame(width: 66, height: 84)
                        .background(RoundedRectangle(cornerRadius: 12).fill(isOn ? VaultTheme.walnutLight : VaultTheme.walnutMid))
                        .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(isOn ? VaultTheme.amberGlow : VaultTheme.brassDark, lineWidth: 1.6))
                    }
                    .buttonStyle(.plain)
                }
            }

            Button {
                vaults.resetLights(isSecondary: isSecondary)
            } label: {
                Text(store.t("Reset Breakers", "重置继电器"))
                    .font(.system(size: 12, weight: .semibold, design: .serif))
                    .foregroundColor(VaultTheme.brassBright)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 5)
                    .background(Capsule().fill(VaultTheme.walnutLight))
            }
        }
    }

    // 9. Alchemical Runes Sequence
    private func runeSequenceView(puzzle: VaultPuzzleSpec, solved: Bool) -> some View {
        VStack(spacing: 12) {
            HStack(spacing: 8) {
                ForEach(0..<puzzle.runeAnswer.count, id: \.self) { step in
                    let filled = step < vaults.runeInput.count
                    let sym = filled ? puzzle.runeSymbols[vaults.runeInput[step]] : "·"
                    Text(sym)
                        .font(.system(size: 20, weight: .bold))
                        .foregroundColor(filled ? VaultTheme.solvedEmerald : VaultTheme.mutedBrassText)
                        .frame(width: 38, height: 38)
                        .background(RoundedRectangle(cornerRadius: 8).fill(VaultTheme.walnutMid))
                        .overlay(RoundedRectangle(cornerRadius: 8).strokeBorder(filled ? VaultTheme.solvedEmerald : VaultTheme.brassDark, lineWidth: 1.4))
                }
            }

            HStack(spacing: 10) {
                ForEach(puzzle.runeSymbols.indices, id: \.self) { idx in
                    Button {
                        vaults.tapRune(idx, lang: store.language)
                    } label: {
                        Text(puzzle.runeSymbols[idx])
                            .font(.system(size: 26))
                            .foregroundColor(VaultTheme.brassBright)
                            .frame(width: 58, height: 58)
                            .background(RoundedRectangle(cornerRadius: 12).fill(VaultTheme.walnutLight))
                            .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(VaultTheme.brassMid, lineWidth: 1.6))
                    }
                }
            }
        }
    }

    // 10. Precision Brass Balance Scale
    private func balanceScaleView(puzzle: VaultPuzzleSpec, solved: Bool) -> some View {
        let curSum = vaults.pickedWeights.reduce(0) { $0 + ($1 < puzzle.weights.count ? puzzle.weights[$1] : 0) }
        return VStack(spacing: 12) {
            HStack(spacing: 18) {
                VStack(spacing: 2) {
                    Text(store.t("PAN MASS", "当前配重"))
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(VaultTheme.mutedBrassText)
                    Text("\(curSum) \(puzzle.weightUnit)")
                        .font(.system(size: 24, weight: .black, design: .monospaced))
                        .foregroundColor(solved ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                }
                Text("/")
                    .font(.system(size: 24, weight: .light))
                    .foregroundColor(VaultTheme.brassDark)
                VStack(spacing: 2) {
                    Text(store.t("TARGET", "目标重量"))
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(VaultTheme.mutedBrassText)
                    Text("\(puzzle.weightTarget) \(puzzle.weightUnit)")
                        .font(.system(size: 24, weight: .black, design: .monospaced))
                        .foregroundColor(VaultTheme.amberGlow)
                }
                if let req = puzzle.weightRequiredCount {
                    VStack(spacing: 2) {
                        Text(store.t("WEIGHTS", "砝码数"))
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(VaultTheme.mutedBrassText)
                        Text("\(vaults.pickedWeights.count) / \(req)")
                            .font(.system(size: 20, weight: .black, design: .monospaced))
                            .foregroundColor(vaults.pickedWeights.count == req ? VaultTheme.solvedEmerald : VaultTheme.creamText)
                    }
                }
            }
            .padding(.horizontal, 18)
            .padding(.vertical, 10)
            .background(RoundedRectangle(cornerRadius: 12).fill(VaultTheme.walnutMid))
            .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(solved ? VaultTheme.solvedEmerald : VaultTheme.brassMid, lineWidth: 1.5))

            HStack(spacing: 8) {
                ForEach(puzzle.weights.indices, id: \.self) { idx in
                    let on = vaults.pickedWeights.contains(idx)
                    Button {
                        vaults.toggleWeight(idx, lang: store.language)
                    } label: {
                        VStack(spacing: 4) {
                            Image(systemName: "scalemass.fill")
                                .font(.system(size: 18))
                                .foregroundColor(on ? VaultTheme.walnutDeep : VaultTheme.brassBright)
                            Text("\(puzzle.weights[idx])\(puzzle.weightUnit)")
                                .font(.system(size: 13, weight: .black, design: .monospaced))
                                .foregroundColor(on ? VaultTheme.walnutDeep : VaultTheme.creamText)
                        }
                        .frame(width: 72, height: 64)
                        .background(RoundedRectangle(cornerRadius: 11).fill(on ? VaultTheme.brassBright : VaultTheme.walnutLight))
                        .overlay(RoundedRectangle(cornerRadius: 11).strokeBorder(on ? VaultTheme.creamText : VaultTheme.brassMid.opacity(0.6), lineWidth: 1.5))
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    // 11. 5-Pipe Victorian Brass Organ
    private func organPipesView(puzzle: VaultPuzzleSpec, solved: Bool) -> some View {
        let numerals = ["I", "II", "III", "IV", "V"]
        let heights: [CGFloat] = [110, 98, 86, 74, 62]
        return VStack(spacing: 10) {
            HStack(spacing: 6) {
                ForEach(0..<puzzle.organAnswer.count, id: \.self) { step in
                    let lit = step < vaults.organInput.count
                    Circle()
                        .fill(lit ? VaultTheme.solvedEmerald : VaultTheme.walnutLight)
                        .frame(width: 14, height: 14)
                        .overlay(Circle().strokeBorder(VaultTheme.brassMid, lineWidth: 1))
                }
            }

            HStack(alignment: .bottom, spacing: 12) {
                ForEach(0..<5, id: \.self) { i in
                    Button {
                        vaults.tapOrganPipe(i, lang: store.language)
                    } label: {
                        VStack(spacing: 5) {
                            RoundedRectangle(cornerRadius: 8)
                                .fill(LinearGradient(colors: [VaultTheme.brassBright, VaultTheme.brassMid, VaultTheme.brassDark], startPoint: .leading, endPoint: .trailing))
                                .frame(width: 44, height: heights[i])
                                .overlay(RoundedRectangle(cornerRadius: 8).strokeBorder(VaultTheme.creamText.opacity(0.45), lineWidth: 1))
                            Text(numerals[i])
                                .font(.system(size: 13, weight: .black, design: .serif))
                                .foregroundColor(VaultTheme.brassBright)
                        }
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    // 12. 6-Card Deductive Filter
    private func deductionCardsView(puzzle: VaultPuzzleSpec, solved: Bool) -> some View {
        let cols = Array(repeating: GridItem(.flexible(), spacing: 10), count: 3)
        return LazyVGrid(columns: cols, spacing: 10) {
            ForEach(puzzle.pickOptions.indices, id: \.self) { i in
                let sel = vaults.pickedCards.contains(i)
                Button {
                    vaults.toggleDeductionCard(i, lang: store.language)
                } label: {
                    HStack(spacing: 6) {
                        Image(systemName: sel ? "checkmark.circle.fill" : "circle")
                            .foregroundColor(sel ? VaultTheme.walnutDeep : VaultTheme.brassMid)
                        Text(store.t(puzzle.pickOptions[i]))
                            .font(.system(size: 14, weight: .bold, design: .monospaced))
                            .foregroundColor(sel ? VaultTheme.walnutDeep : VaultTheme.creamText)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 12)
                    .background(RoundedRectangle(cornerRadius: 10).fill(sel ? (solved ? VaultTheme.solvedEmerald : VaultTheme.brassBright) : VaultTheme.walnutMid))
                    .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(sel ? VaultTheme.creamText : VaultTheme.brassMid.opacity(0.6), lineWidth: 1.4))
                }
                .buttonStyle(.plain)
            }
        }
    }

    // 13. Stained-Glass Mirror / Flip / Cycle Matrix
    private func mirrorMatrixView(puzzle: VaultPuzzleSpec, solved: Bool) -> some View {
        VStack(spacing: 10) {
            Text(store.t(puzzle.matrixTransformTag))
                .font(.system(size: 11.5, weight: .black, design: .monospaced))
                .foregroundColor(VaultTheme.amberGlow)
                .padding(.horizontal, 12)
                .padding(.vertical, 4)
                .background(Capsule().fill(VaultTheme.walnutMid))
                .overlay(Capsule().strokeBorder(VaultTheme.brassMid, lineWidth: 1))

            VStack(spacing: 6) {
                ForEach(puzzle.matrixLeftRows.indices, id: \.self) { r in
                    HStack(spacing: 14) {
                        HStack(spacing: 5) {
                            ForEach(puzzle.matrixLeftRows[r].indices, id: \.self) { c in
                                let s = puzzle.matrixLeftRows[r][c]
                                Text(s)
                                    .font(.system(size: 18, weight: .bold))
                                    .foregroundColor(s == "·" ? VaultTheme.brassDark : VaultTheme.brassBright)
                                    .frame(width: 38, height: 38)
                                    .background(RoundedRectangle(cornerRadius: 7).fill(VaultTheme.walnutMid))
                            }
                        }

                        Image(systemName: "arrow.right")
                            .foregroundColor(VaultTheme.mutedBrassText)

                        let val = r < vaults.matrixRight.count ? vaults.matrixRight[r] : 0
                        Button {
                            vaults.cycleMatrixRow(r, lang: store.language)
                        } label: {
                            Text(HundredVaultsCatalog.matrixSymbols[val])
                                .font(.system(size: 22, weight: .bold))
                                .foregroundColor(solved ? VaultTheme.solvedEmerald : VaultTheme.amberGlow)
                                .frame(width: 64, height: 38)
                                .background(RoundedRectangle(cornerRadius: 8).fill(VaultTheme.walnutLight))
                                .overlay(RoundedRectangle(cornerRadius: 8).strokeBorder(solved ? VaultTheme.solvedEmerald : VaultTheme.brassBright, lineWidth: 1.6))
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }
}

// MARK: - Crisp Vector Brass Pipe Cell Canvas

private struct VaultPipeCellCanvas: View {
    let openings: Int // N=1, E=2, S=4, W=8
    let isLit: Bool
    let isSolved: Bool

    var body: some View {
        Canvas { ctx, size in
            let mid = CGPoint(x: size.width / 2, y: size.height / 2)
            let pipeColor: Color = isSolved ? VaultTheme.solvedEmerald : (isLit ? VaultTheme.amberGlow : VaultTheme.brassMid.opacity(0.65))
            let strokeStyle = StrokeStyle(lineWidth: max(7, size.width * 0.22), lineCap: .round)

            func arm(to pt: CGPoint) {
                var p = Path()
                p.move(to: mid)
                p.addLine(to: pt)
                ctx.stroke(p, with: .color(pipeColor), style: strokeStyle)
            }
            if (openings & 1) != 0 { arm(to: CGPoint(x: mid.x, y: 0)) }
            if (openings & 2) != 0 { arm(to: CGPoint(x: size.width, y: mid.y)) }
            if (openings & 4) != 0 { arm(to: CGPoint(x: mid.x, y: size.height)) }
            if (openings & 8) != 0 { arm(to: CGPoint(x: 0, y: mid.y)) }

            let hubR = max(5, size.width * 0.14)
            let hubRect = CGRect(x: mid.x - hubR, y: mid.y - hubR, width: hubR * 2, height: hubR * 2)
            ctx.fill(Path(ellipseIn: hubRect), with: .color(isLit ? VaultTheme.creamText : VaultTheme.brassBright))
        }
    }
}
