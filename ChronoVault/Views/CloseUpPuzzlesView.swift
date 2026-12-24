import SwiftUI

struct CloseUpModalOverlay: View {
    @EnvironmentObject var store: EscapeStore
    let closeUp: CloseUpID

    var body: some View {
        ZStack {
            Color.black.opacity(0.68)
                .ignoresSafeArea()
                .onTapGesture {
                    store.closeCloseUp()
                }

            VStack(spacing: 0) {
                // Header
                HStack(spacing: 12) {
                    Image(systemName: "scope")
                        .foregroundColor(VaultTheme.brassBright)
                    Text(store.t(closeUp.title))
                        .font(.system(size: 19, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                        .lineLimit(1)
                    Spacer()

                    if let eq = store.selectedItem {
                        HStack(spacing: 6) {
                            ArtifactIconView(item: eq, size: 22)
                            Text(store.t(eq.name))
                                .font(.system(size: 12, weight: .semibold, design: .serif))
                                .foregroundColor(VaultTheme.brassBright)
                        }
                        .padding(.horizontal, 10)
                        .padding(.vertical, 5)
                        .background(Capsule().fill(VaultTheme.walnutDeep))
                        .overlay(Capsule().strokeBorder(VaultTheme.brassBright.opacity(0.6), lineWidth: 1))
                    }

                    Button {
                        store.closeCloseUp()
                    } label: {
                        Image(systemName: "xmark.circle.fill")
                            .font(.system(size: 24))
                            .foregroundColor(VaultTheme.mutedBrassText)
                    }
                }
                .padding(.horizontal, 20)
                .padding(.vertical, 14)
                .background(VaultTheme.walnutMid)

                Divider().overlay(VaultTheme.brassMid.opacity(0.5))

                ScrollView(showsIndicators: false) {
                    closeUpContent
                        .padding(22)
                        .frame(maxWidth: .infinity)
                }
                .background(VaultTheme.walnutDeep.opacity(0.96))
            }
            .frame(maxWidth: 640, maxHeight: 590)
            .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 22, style: .continuous)
                    .strokeBorder(VaultTheme.brassGradient, lineWidth: 2.2)
            )
            .shadow(color: .black.opacity(0.7), radius: 26, x: 0, y: 12)
            .padding(20)
        }
    }

    @ViewBuilder
    private var closeUpContent: some View {
        switch closeUp {
        // Chapter I
        case .studyJournal:          studyJournalView
        case .studySpecimens:        studySpecimensView
        case .studyDeskDrawer:       studyDeskDrawerView
        case .studyPortrait:         studyPortraitView
        case .studySafe:             studySafeView
        case .studyGrandfatherClock: studyClockView
        case .studyGramophone:       studyGramophoneView
        case .studyBookshelf:        studyBookshelfView
        case .studyGearWall:         studyGearWallView
        case .studyExitDoor:         studyExitDoorView

        // Chapter II
        case .consFolio:             consFolioView
        case .consTransom:           consTransomView
        case .consTerrarium:         consTerrariumView
        case .consScale:             consScaleView
        case .consPrismTable:        consPrismTableView
        case .consBirdcage:          consBirdcageView
        case .consBoiler:            consBoilerView
        case .consExitGate:          consExitGateView

        // Chapter III
        case .obsLetter:             obsLetterView
        case .obsStarChart:          obsStarChartView
        case .obsTelescope:          obsTelescopeView
        case .obsCabinet:            obsCabinetView
        case .obsOrgan:              obsOrganView
        case .obsCipherDisc:         obsCipherDiscView
        case .obsConduitMatrix:      obsConduitMatrixView
        case .obsOrrery:             obsOrreryView
        case .obsExitVault:          obsExitVaultView
        }
    }

    // MARK: - Reusable Pieces

    private func parchmentSheet(title: LText, lines: [LText], footer: LText) -> some View {
        VStack(alignment: .leading, spacing: 14) {
            HStack {
                Text(store.t(title))
                    .font(.system(size: 20, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.inkSepia)
                Spacer()
                Image(systemName: "seal.fill")
                    .font(.system(size: 24))
                    .foregroundColor(VaultTheme.crimsonSeal)
            }
            Divider().overlay(VaultTheme.inkSepia.opacity(0.25))
            ForEach(Array(lines.enumerated()), id: \.offset) { _, line in
                Text(store.t(line))
                    .font(.system(size: 16, weight: .regular, design: .serif))
                    .foregroundColor(VaultTheme.inkSepia)
                    .lineSpacing(5)
            }
            Spacer(minLength: 6)
            Text(store.t(footer))
                .font(.system(size: 13, weight: .semibold, design: .serif))
                .italic()
                .foregroundColor(VaultTheme.inkSepia.opacity(0.75))
                .frame(maxWidth: .infinity, alignment: .trailing)
        }
        .padding(24)
        .background(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .fill(LinearGradient(colors: [VaultTheme.parchment, VaultTheme.parchmentEdge], startPoint: .topLeading, endPoint: .bottomTrailing))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .strokeBorder(VaultTheme.brassDark, lineWidth: 2)
        )
    }

    private func fourDigitRollerView(
        digits: [Int],
        unlocked: Bool,
        stepAction: @escaping (Int, Int) -> Void
    ) -> some View {
        HStack(spacing: 16) {
            ForEach(0..<4, id: \.self) { idx in
                VStack(spacing: 8) {
                    Button {
                        stepAction(idx, 1)
                    } label: {
                        Image(systemName: "chevron.up")
                            .font(.system(size: 16, weight: .bold))
                            .foregroundColor(VaultTheme.brassBright)
                            .frame(width: 56, height: 34)
                            .background(RoundedRectangle(cornerRadius: 8).fill(VaultTheme.walnutLight))
                    }
                    .disabled(unlocked)

                    Text("\(digits[idx])")
                        .font(.system(size: 32, weight: .black, design: .monospaced))
                        .foregroundColor(unlocked ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                        .frame(width: 62, height: 68)
                        .background(
                            RoundedRectangle(cornerRadius: 10)
                                .fill(LinearGradient(colors: [Color.black, VaultTheme.walnutMid, Color.black], startPoint: .top, endPoint: .bottom))
                        )
                        .overlay(
                            RoundedRectangle(cornerRadius: 10)
                                .strokeBorder(unlocked ? VaultTheme.solvedEmerald : VaultTheme.brassGradient, lineWidth: 2)
                        )

                    Button {
                        stepAction(idx, -1)
                    } label: {
                        Image(systemName: "chevron.down")
                            .font(.system(size: 16, weight: .bold))
                            .foregroundColor(VaultTheme.brassBright)
                            .frame(width: 56, height: 34)
                            .background(RoundedRectangle(cornerRadius: 8).fill(VaultTheme.walnutLight))
                    }
                    .disabled(unlocked)
                }
            }
        }
    }

    // MARK: - CHAPTER I CLOSE-UPS

    private var studyJournalView: some View {
        parchmentSheet(
            title: LText("Study Ledger · Oct 14, 1894", "书房手记 · 1894年10月14日"),
            lines: [
                LText("“Should anyone seek my Master Key, begin with the four Atlas moths pinned above this bench. Count the golden spots on each specimen's wings in Roman order (I → IV) to release my desk drawer.”",
                      "“若有人寻觅我的总钥匙，请先观察工作台上方的四只大皇蛾标本。按罗马数字顺序（I → IV）清点每只蛾翼上的金斑数，即可打开书桌抽屉。”"),
                LText("“My portrait on the North Wall hides a micro-engraved plaque. Only my Brass Loupe can resolve its inscription.”",
                      "“北墙我的肖像画后藏有一块微雕铭牌，唯有使用我的黄铜放大镜方能看清字迹。”")
            ],
            footer: LText("— Arthur Vance, Horologist", "—— 亚瑟·范斯，钟表师")
        )
    }

    private var studySpecimensView: some View {
        let specimens: [(String, Int, Color)] = [
            ("I", 4, Color(red: 0.72, green: 0.36, blue: 0.20)),
            ("II", 7, Color(red: 0.24, green: 0.52, blue: 0.42)),
            ("III", 2, Color(red: 0.55, green: 0.30, blue: 0.48)),
            ("IV", 6, Color(red: 0.30, green: 0.42, blue: 0.64))
        ]
        return VStack(spacing: 18) {
            Text(store.t("Count the glowing golden spots on each pinned Atlas Moth (I → IV).", "按罗马数字 I → IV 依次清点每只大皇蛾翅膀上的金色光斑。"))
                .font(.system(size: 14, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)

            LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 14) {
                ForEach(specimens, id: \.0) { label, spots, wingColor in
                    VStack(spacing: 10) {
                        HStack {
                            Text(label)
                                .font(.system(size: 15, weight: .bold, design: .serif))
                                .foregroundColor(VaultTheme.brassBright)
                            Spacer()
                            Text(store.t("Atlas Moth", "大皇蛾"))
                                .font(.system(size: 11, design: .serif))
                                .foregroundColor(VaultTheme.mutedBrassText)
                        }
                        MothSpecimenCanvas(spotCount: spots, wingColor: wingColor)
                            .frame(height: 106)
                    }
                    .padding(14)
                    .background(RoundedRectangle(cornerRadius: 12).fill(Color(red: 0.09, green: 0.12, blue: 0.10)))
                    .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(VaultTheme.brassMid.opacity(0.7), lineWidth: 1.5))
                }
            }
        }
    }

    private var studyDeskDrawerView: some View {
        let s = store.session
        return VStack(spacing: 20) {
            Text(store.t("Align the 4-digit brass roller lock to open Vance's workbench drawer.", "拨动四位黄铜数字滚轮以解锁工作台抽屉。"))
                .font(.system(size: 14, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)

            fourDigitRollerView(digits: s.studyDeskDigits, unlocked: s.studyDeskUnlocked) { idx, delta in
                store.stepStudyDeskDigit(at: idx, delta: delta)
            }

            if s.studyDeskUnlocked {
                VStack(spacing: 12) {
                    Text(store.t("Drawer Open!", "抽屉已解锁！"))
                        .font(.system(size: 16, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.solvedEmerald)
                    if !s.studyDeskLootTaken {
                        HStack(spacing: 20) {
                            VStack(spacing: 4) {
                                ArtifactIconView(item: .crank, size: 46)
                                Text(store.t(ItemID.crank.name)).font(.caption).foregroundColor(VaultTheme.creamText)
                            }
                            VStack(spacing: 4) {
                                ArtifactIconView(item: .brassGear, size: 46)
                                Text(store.t(ItemID.brassGear.name)).font(.caption).foregroundColor(VaultTheme.creamText)
                            }
                        }
                        Button(store.t("Collect Both Artifacts", "全部收入背包")) {
                            store.collectStudyDeskLoot()
                        }
                        .buttonStyle(BrassActionButtonStyle())
                    } else {
                        Text(store.t("The velvet-lined drawer is now empty.", "天鹅绒衬垫抽屉已空。"))
                            .font(.system(size: 13, design: .serif))
                            .foregroundColor(VaultTheme.mutedBrassText)
                    }
                }
                .padding(16)
                .frame(maxWidth: .infinity)
                .brassCard(cornerRadius: 14)
            }
        }
    }

    private var studyPortraitView: some View {
        let s = store.session
        return VStack(spacing: 18) {
            ZStack {
                // Hidden Brass Micro-Plaque behind portrait
                RoundedRectangle(cornerRadius: 14)
                    .fill(LinearGradient(colors: [VaultTheme.brassDark, VaultTheme.walnutMid], startPoint: .topLeading, endPoint: .bottomTrailing))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassBright, lineWidth: 2))
                    .frame(width: 280, height: 190)
                    .overlay(
                        VStack(spacing: 12) {
                            if s.studyPlaqueMagnified {
                                Text(store.t("MAGNIFIED 10× VIA LOUPE", "黄铜放大镜 10× 成像"))
                                    .font(.system(size: 11, weight: .bold, design: .monospaced))
                                    .foregroundColor(VaultTheme.amberGlow)
                                HStack(spacing: 18) {
                                    VStack(spacing: 4) {
                                        Text(store.t("CLOCK", "座钟时刻"))
                                            .font(.system(size: 10, design: .monospaced))
                                            .foregroundColor(VaultTheme.mutedBrassText)
                                        Text("03 : 45")
                                            .font(.system(size: 26, weight: .black, design: .monospaced))
                                            .foregroundColor(VaultTheme.creamText)
                                    }
                                    Divider().frame(height: 44).overlay(VaultTheme.brassMid)
                                    VStack(spacing: 4) {
                                        Text(store.t("SAFE", "星象箱"))
                                            .font(.system(size: 10, design: .monospaced))
                                            .foregroundColor(VaultTheme.mutedBrassText)
                                        Text("☽  ☀  ♄")
                                            .font(.system(size: 24, weight: .bold))
                                            .foregroundColor(VaultTheme.amberGlow)
                                    }
                                }
                            } else {
                                Text("· . · : . · . ·")
                                    .font(.system(size: 14, design: .monospaced))
                                    .foregroundColor(VaultTheme.brassBright.opacity(0.6))
                                Text(store.t("Microscopic etching—equip Brass Loupe and tap here.", "微雕文字过小——请装备「黄铜放大镜」后点击此处。"))
                                    .font(.system(size: 12, design: .serif))
                                    .multilineTextAlignment(.center)
                                    .foregroundColor(VaultTheme.creamText)
                                    .padding(.horizontal, 18)
                            }
                        }
                    )
                    .onTapGesture {
                        if s.studyPortraitTilted {
                            store.tiltStudyPortrait()
                        }
                    }

                // Oil Portrait Overlay
                if !s.studyPortraitTilted {
                    RoundedRectangle(cornerRadius: 14)
                        .fill(LinearGradient(colors: [Color(red: 0.19, green: 0.21, blue: 0.16), Color(red: 0.08, green: 0.07, blue: 0.06)], startPoint: .top, endPoint: .bottom))
                        .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 8))
                        .frame(width: 280, height: 210)
                        .overlay(
                            VStack(spacing: 10) {
                                Image(systemName: "person.crop.circle.fill")
                                    .font(.system(size: 74))
                                    .foregroundColor(VaultTheme.brassMid.opacity(0.8))
                                Text("ARTHUR VANCE · 1894")
                                    .font(.system(size: 13, weight: .bold, design: .serif))
                                    .foregroundColor(VaultTheme.brassBright)
                            }
                        )
                        .rotationEffect(.degrees(-3))
                        .onTapGesture {
                            store.tiltStudyPortrait()
                        }
                }
            }

            Button(
                !s.studyPortraitTilted
                ? store.t("Tilt Portrait Aside", "推开油画肖像")
                : (s.studyPlaqueMagnified ? store.t("Logged to Field Journal", "已记入线索日志") : store.t("Inspect Plaque with Equipped Loupe", "用装备的放大镜查看铭牌"))
            ) {
                store.tiltStudyPortrait()
            }
            .buttonStyle(BrassActionButtonStyle(prominent: !s.studyPlaqueMagnified))
            .disabled(s.studyPlaqueMagnified)
        }
    }

    private var studySafeView: some View {
        let s = store.session
        let symbols = ["☽", "☀", "★", "♄", "☄"]
        let names = [
            LText("Moon", "新月"),
            LText("Sun", "太阳"),
            LText("Star", "星辰"),
            LText("Saturn", "土星"),
            LText("Comet", "彗星")
        ]
        return VStack(spacing: 20) {
            Text(store.t("Tap each astronomical dial ring to align the three celestial symbols.", "点击三个星象黄铜转盘，对齐正确的星象密码组合。"))
                .font(.system(size: 14, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)

            HStack(spacing: 18) {
                ForEach(0..<3, id: \.self) { idx in
                    let val = s.studySafeDials[idx]
                    Button {
                        store.stepStudySafeDial(at: idx)
                    } label: {
                        VStack(spacing: 8) {
                            Text(symbols[val])
                                .font(.system(size: 42))
                                .foregroundColor(s.studySafeUnlocked ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                                .frame(width: 86, height: 86)
                                .background(Circle().fill(VaultTheme.walnutMid))
                                .overlay(Circle().strokeBorder(s.studySafeUnlocked ? VaultTheme.solvedEmerald : VaultTheme.brassGradient, lineWidth: 3))
                            Text(store.t(names[val]))
                                .font(.system(size: 12, weight: .semibold, design: .serif))
                                .foregroundColor(VaultTheme.creamText)
                        }
                    }
                    .buttonStyle(.plain)
                    .disabled(s.studySafeUnlocked)
                }
            }

            if s.studySafeUnlocked {
                VStack(spacing: 12) {
                    if !s.studyWeightTaken {
                        ArtifactIconView(item: .pendulumWeight, size: 54)
                        Button(store.t("Take Pendulum Weight", "拿取座钟铅锤")) {
                            store.collectStudyPendulumWeight()
                        }
                        .buttonStyle(BrassActionButtonStyle())
                    } else {
                        Text(store.t("Safe compartment emptied.", "密码箱内部已空。"))
                            .font(.system(size: 13, design: .serif))
                            .foregroundColor(VaultTheme.mutedBrassText)
                    }
                }
                .padding(16)
                .frame(maxWidth: .infinity)
                .brassCard(cornerRadius: 14)
            }
        }
    }

    private var studyClockView: some View {
        let s = store.session
        return VStack(spacing: 18) {
            HStack(spacing: 24) {
                // Interactive Clock Face
                ZStack {
                    Circle()
                        .fill(VaultTheme.parchment)
                        .overlay(Circle().strokeBorder(VaultTheme.brassGradient, lineWidth: 6))
                        .frame(width: 196, height: 196)

                    ForEach(1...12, id: \.self) { hr in
                        let angle = Double(hr) * 30.0 - 90.0
                        let rad = angle * .pi / 180.0
                        Text(romanNumeral(hr))
                            .font(.system(size: 12, weight: .bold, design: .serif))
                            .foregroundColor(VaultTheme.inkSepia)
                            .offset(x: CGFloat(cos(rad)) * 74, y: CGFloat(sin(rad)) * 74)
                    }

                    // Hour hand
                    Capsule()
                        .fill(VaultTheme.inkSepia)
                        .frame(width: 5, height: 48)
                        .offset(y: -22)
                        .rotationEffect(.degrees(Double(s.studyClockHour % 12) * 30.0))

                    // Minute hand
                    Capsule()
                        .fill(VaultTheme.crimsonSeal)
                        .frame(width: 3, height: 68)
                        .offset(y: -32)
                        .rotationEffect(.degrees(Double(s.studyClockMinute) * 6.0))

                    Circle().fill(VaultTheme.brassMid).frame(width: 12, height: 12)
                }

                // Controls & Pendulum Hook
                VStack(spacing: 14) {
                    Text(String(format: "%02d : %02d", s.studyClockHour, s.studyClockMinute))
                        .font(.system(size: 28, weight: .black, design: .monospaced))
                        .foregroundColor(s.studyClockSolved ? VaultTheme.solvedEmerald : VaultTheme.brassBright)

                    HStack(spacing: 10) {
                        Button(store.t("Hour -", "时针 -")) { store.stepStudyClockHour(-1) }
                            .buttonStyle(BrassActionButtonStyle(prominent: false))
                            .disabled(s.studyClockSolved)
                        Button(store.t("Hour +", "时针 +")) { store.stepStudyClockHour(1) }
                            .buttonStyle(BrassActionButtonStyle(prominent: false))
                            .disabled(s.studyClockSolved)
                    }

                    HStack(spacing: 10) {
                        Button(store.t("Min -15", "分针 -15")) { store.stepStudyClockMinute(-15) }
                            .buttonStyle(BrassActionButtonStyle(prominent: false))
                            .disabled(s.studyClockSolved)
                        Button(store.t("Min +15", "分针 +15")) { store.stepStudyClockMinute(15) }
                            .buttonStyle(BrassActionButtonStyle(prominent: false))
                            .disabled(s.studyClockSolved)
                    }

                    Divider().overlay(VaultTheme.brassDark)

                    if s.studyWeightHung {
                        Label(store.t("Pendulum Weight Hung", "座钟铅锤已挂好"), systemImage: "checkmark.seal.fill")
                            .font(.system(size: 13, weight: .bold, design: .serif))
                            .foregroundColor(VaultTheme.solvedEmerald)
                    } else {
                        Button(store.t("Hang Pendulum Weight", "挂上座钟铅锤")) {
                            store.hangPendulumWeight()
                        }
                        .buttonStyle(BrassActionButtonStyle())
                    }
                }
            }

            if s.studyClockSolved {
                VStack(spacing: 10) {
                    if !s.studyKeyBowTaken {
                        ArtifactIconView(item: .keyBow, size: 50)
                        Button(store.t("Collect Key Bow (Top Half)", "拿取钥匙柄（上半段）")) {
                            store.collectStudyKeyBow()
                        }
                        .buttonStyle(BrassActionButtonStyle())
                    } else {
                        Text(store.t("The clock ticks serenely at 03:45.", "座钟在 03:45 处平稳走动。"))
                            .font(.system(size: 13, design: .serif))
                            .foregroundColor(VaultTheme.mutedBrassText)
                    }
                }
                .padding(14)
                .frame(maxWidth: .infinity)
                .brassCard(cornerRadius: 14)
            }
        }
    }

    private var studyGramophoneView: some View {
        let s = store.session
        return VStack(spacing: 18) {
            ZStack {
                Circle()
                    .fill(RadialGradient(colors: [VaultTheme.brassBright, VaultTheme.brassDark], center: .center, startRadius: 6, endRadius: 72))
                    .frame(width: 140, height: 140)
                    .overlay(Circle().strokeBorder(VaultTheme.creamText.opacity(0.4), lineWidth: 2))
                Image(systemName: s.studyGramophonePlayed ? "music.note.list" : "speaker.wave.3.fill")
                    .font(.system(size: 48))
                    .foregroundColor(VaultTheme.walnutDeep)
            }

            Button(
                !s.studyCrankAttached
                ? store.t("Attach Winding Crank", "装上黄铜摇柄")
                : store.t("Wind & Play Brass Cylinder", "转动发条播放留声机")
            ) {
                store.interactGramophone()
            }
            .buttonStyle(BrassActionButtonStyle())

            if s.studyGramophonePlayed {
                VStack(spacing: 10) {
                    Text(store.t("Engraved Rim Sequence Revealed:", "喇叭口显露典籍按压顺序："))
                        .font(.system(size: 13, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.amberGlow)
                    HStack(spacing: 12) {
                        gramophoneBadge(icon: "leaf.fill", label: LText("1. Leaf", "1. 树叶"), color: Color(red: 0.25, green: 0.72, blue: 0.45))
                        gramophoneBadge(icon: "gearshape.fill", label: LText("2. Gear", "2. 齿轮"), color: Color(red: 0.85, green: 0.34, blue: 0.32))
                        gramophoneBadge(icon: "sun.max.fill", label: LText("3. Sun", "3. 太阳"), color: VaultTheme.amberGlow)
                        gramophoneBadge(icon: "star.fill", label: LText("4. Star", "4. 星辰"), color: Color(red: 0.45, green: 0.65, blue: 0.98))
                    }
                }
                .padding(14)
                .frame(maxWidth: .infinity)
                .brassCard(cornerRadius: 14)
            }
        }
    }

    private func gramophoneBadge(icon: String, label: LText, color: Color) -> some View {
        VStack(spacing: 4) {
            Image(systemName: icon).font(.system(size: 20)).foregroundColor(color)
            Text(store.t(label)).font(.system(size: 11, weight: .bold, design: .serif)).foregroundColor(VaultTheme.creamText)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 8)
        .background(RoundedRectangle(cornerRadius: 8).fill(VaultTheme.walnutDeep))
    }

    private var studyBookshelfView: some View {
        let s = store.session
        // Display books in shuffled shelf positions (Gear, Star, Leaf, Sun) so player reads emblems instead of left-to-right!
        let shelfOrder: [(bookId: Int, icon: String, title: LText, color: Color)] = [
            (1, "gearshape.fill", LText("Horology", "钟表卷"), Color(red: 0.50, green: 0.15, blue: 0.16)),
            (3, "star.fill",      LText("Astronomy", "星象卷"), Color(red: 0.15, green: 0.25, blue: 0.50)),
            (0, "leaf.fill",      LText("Flora", "博物卷"),     Color(red: 0.13, green: 0.38, blue: 0.25)),
            (2, "sun.max.fill",   LText("Alchemy", "炼金卷"),   Color(red: 0.64, green: 0.43, blue: 0.12))
        ]
        return VStack(spacing: 18) {
            Text(store.t("Press the four leather volumes in the emblem order revealed by the gramophone.", "按留声机揭示的纹章顺序，依次按下四册典籍书脊。"))
                .font(.system(size: 14, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)

            HStack(spacing: 14) {
                ForEach(shelfOrder, id: \.bookId) { book in
                    let pressed = s.studyBookProgress.contains(book.bookId) || s.studyBookshelfSolved
                    Button {
                        store.pressStudyBook(book.bookId)
                    } label: {
                        VStack(spacing: 14) {
                            Image(systemName: book.icon)
                                .font(.system(size: 26))
                                .foregroundColor(VaultTheme.brassBright)
                            Text(store.t(book.title))
                                .font(.system(size: 13, weight: .bold, design: .serif))
                                .foregroundColor(VaultTheme.creamText)
                            if pressed {
                                Image(systemName: "checkmark.circle.fill")
                                    .foregroundColor(VaultTheme.solvedEmerald)
                            }
                        }
                        .frame(width: 96, height: 175)
                        .background(RoundedRectangle(cornerRadius: 10).fill(book.color))
                        .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(pressed ? VaultTheme.solvedEmerald : VaultTheme.brassBright, lineWidth: 2))
                        .offset(y: pressed ? 12 : 0)
                        .animation(.spring(response: 0.28, dampingFraction: 0.72), value: pressed)
                    }
                    .buttonStyle(.plain)
                    .disabled(s.studyBookshelfSolved)
                }
            }

            if s.studyBookshelfSolved {
                VStack(spacing: 10) {
                    if !s.studyKeyBladeTaken {
                        ArtifactIconView(item: .keyBlade, size: 50)
                        Button(store.t("Collect Key Blade (Tip Half)", "拿取钥匙齿（下半段）")) {
                            store.collectStudyKeyBlade()
                        }
                        .buttonStyle(BrassActionButtonStyle())
                    } else {
                        Text(store.t("Secret bookshelf niche is empty.", "书架暗格已空。"))
                            .font(.system(size: 13, design: .serif))
                            .foregroundColor(VaultTheme.mutedBrassText)
                    }
                }
                .padding(14)
                .frame(maxWidth: .infinity)
                .brassCard(cornerRadius: 14)
            }
        }
    }

    private var studyGearWallView: some View {
        let s = store.session
        let labels = ["A (A+B)", "B (B+C)", "C (C+A)"]
        return VStack(spacing: 18) {
            Text(store.t("Coupled Brass Train: Turning any gear advances it AND its coupled partner by 90°. Point all 3 golden arrows straight UP (↑).",
                         "联动齿轮组：每次点击会让当前齿轮与其联动齿轮同时顺时针转 90°。使三枚金色箭头同时指向上方（↑）即可抽回大门铁闩。"))
                .font(.system(size: 13, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)
                .multilineTextAlignment(.center)

            HStack(spacing: 26) {
                ForEach(0..<3, id: \.self) { i in
                    let installed = (i != 1) || s.studyGearInserted
                    VStack(spacing: 10) {
                        Button {
                            if !installed {
                                store.insertStudyGear()
                            } else {
                                store.rotateStudyGear(i)
                            }
                        } label: {
                            ZStack {
                                Circle()
                                    .fill(VaultTheme.walnutMid)
                                    .frame(width: 108, height: 108)
                                    .overlay(Circle().strokeBorder(installed ? (s.studyGearAngles[i] == 0 ? VaultTheme.solvedEmerald : VaultTheme.brassGradient) : VaultTheme.brassDark, lineWidth: 3))
                                if installed {
                                    Image(systemName: "gearshape.fill")
                                        .font(.system(size: 68))
                                        .foregroundColor(s.studyGearsSolved ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                                        .rotationEffect(.degrees(Double(s.studyGearAngles[i]) * 90.0))
                                        .animation(.spring(response: 0.28, dampingFraction: 0.72), value: s.studyGearAngles[i])
                                    Image(systemName: "arrow.up")
                                        .font(.system(size: 24, weight: .black))
                                        .foregroundColor(VaultTheme.walnutDeep)
                                        .rotationEffect(.degrees(Double(s.studyGearAngles[i]) * 90.0))
                                        .animation(.spring(response: 0.28, dampingFraction: 0.72), value: s.studyGearAngles[i])
                                } else {
                                    VStack(spacing: 4) {
                                        Image(systemName: "plus.circle.dashed")
                                            .font(.system(size: 28))
                                            .foregroundColor(VaultTheme.amberGlow)
                                        Text(store.t("Insert Gear", "装入齿轮"))
                                            .font(.system(size: 10, weight: .bold))
                                            .foregroundColor(VaultTheme.creamText)
                                    }
                                }
                            }
                        }
                        .buttonStyle(.plain)
                        .disabled(s.studyGearsSolved)

                        Text(labels[i])
                            .font(.system(size: 12, weight: .bold, design: .monospaced))
                            .foregroundColor(VaultTheme.creamText)
                    }
                }
            }

            if !s.studyGearsSolved && s.studyGearInserted {
                Button(store.t("Reset Gear Positions", "重置齿轮角度")) {
                    store.resetStudyGears()
                }
                .buttonStyle(BrassActionButtonStyle(prominent: false))
            } else if s.studyGearsSolved {
                Label(store.t("Door Deadbolts Retracted!", "书房大门铁闩已全部收回！"), systemImage: "checkmark.seal.fill")
                    .font(.system(size: 15, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.solvedEmerald)
            }
        }
    }

    private var studyExitDoorView: some View {
        let s = store.session
        return VStack(spacing: 20) {
            HStack(spacing: 16) {
                statusPill(
                    title: LText("Steel Deadbolts", "铁闩状态"),
                    ready: s.studyGearsSolved,
                    readyText: LText("Retracted", "已解除"),
                    lockedText: LText("Barred (West Wall)", "锁闭（西墙齿轮）")
                )
                statusPill(
                    title: LText("Master Brass Key", "总钥匙状态"),
                    ready: s.inventory.contains(.masterKey),
                    readyText: LText("Assembled", "已拼合"),
                    lockedText: LText("Missing / Split", "缺失或未拼合")
                )
            }

            Button {
                store.attemptStudyEscape()
            } label: {
                VStack(spacing: 10) {
                    Image(systemName: s.studyGearsSolved ? "key.fill" : "lock.fill")
                        .font(.system(size: 46))
                        .foregroundColor(s.studyGearsSolved ? VaultTheme.amberGlow : VaultTheme.mutedBrassText)
                    Text(store.t("Unlock & Open Study Door", "插入总钥匙开启书房大门"))
                        .font(.system(size: 16, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                }
                .frame(width: 280, height: 150)
                .brassCard(cornerRadius: 20)
            }
            .buttonStyle(.plain)
        }
    }

    // MARK: - CHAPTER II CLOSE-UPS (CONSERVATORY)

    private var consFolioView: some View {
        parchmentSheet(
            title: LText("Botanist's Conservatory Folio", "温室博物压花手稿"),
            lines: [
                LText("1. Terrarium Clasp: Count the stained-glass blossom petals across the North Wall transom from Left to Right.",
                      "1. 玻璃生态箱：从左至右数清北墙上方四朵彩绘玻璃花朵的花瓣数量。"),
                LText("2. Apothecary Balance: Counter the 11-gram Amber Seed Pod on the right pan to release the wrench drawer.",
                      "2. 药剂天平：在右盘凑出恰好 11 克黄铜砝码以配平琥珀种子荚，解锁扳手暗屉。"),
                LText("3. Steam Hydraulics: Loosen the boiler valves and hold pressure at exactly 65 PSI before pulling Release.",
                      "3. 蒸汽液压：用扳手松开锅炉阀门，将总压力精准调至 65 PSI 再拉动释放杆。")
            ],
            footer: LText("— Conservatory Maintenance Ledger", "—— 温室维护手稿")
        )
    }

    private var consTransomView: some View {
        let counts = [5, 3, 6, 4]
        return VStack(spacing: 18) {
            Text(store.t("Count the glass petals of each stained-glass blossom from Left to Right.", "从左至右数清每朵彩绘玻璃花朵的花瓣片数。"))
                .font(.system(size: 14, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)

            HStack(spacing: 18) {
                ForEach(Array(counts.enumerated()), id: \.offset) { idx, cnt in
                    VStack(spacing: 10) {
                        BlossomEmblemMini(petals: cnt, size: 96)
                        Text("#\(idx + 1)")
                            .font(.system(size: 13, weight: .bold, design: .monospaced))
                            .foregroundColor(VaultTheme.brassBright)
                    }
                    .padding(12)
                    .background(RoundedRectangle(cornerRadius: 12).fill(Color(red: 0.08, green: 0.16, blue: 0.14)))
                    .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(VaultTheme.brassMid, lineWidth: 1.5))
                }
            }
        }
    }

    private var consTerrariumView: some View {
        let s = store.session
        return VStack(spacing: 20) {
            Text(store.t("Enter the 4 petal counts from the North Wall stained-glass transom.", "输入北墙彩绘花窗从左到右的花瓣数量。"))
                .font(.system(size: 14, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)

            fourDigitRollerView(digits: s.consTerrariumDigits, unlocked: s.consTerrariumUnlocked) { idx, delta in
                store.stepConsTerrariumDigit(at: idx, delta: delta)
            }

            if s.consTerrariumUnlocked {
                VStack(spacing: 12) {
                    if !s.consTerrariumLootTaken {
                        HStack(spacing: 22) {
                            VStack(spacing: 4) {
                                ArtifactIconView(item: .prismLens, size: 46)
                                Text(store.t(ItemID.prismLens.name)).font(.caption).foregroundColor(VaultTheme.creamText)
                            }
                            VStack(spacing: 4) {
                                ArtifactIconView(item: .medallionLeft, size: 46)
                                Text(store.t(ItemID.medallionLeft.name)).font(.caption).foregroundColor(VaultTheme.creamText)
                            }
                        }
                        Button(store.t("Collect Terrarium Artifacts", "全部收入背包")) {
                            store.collectConsTerrariumLoot()
                        }
                        .buttonStyle(BrassActionButtonStyle())
                    } else {
                        Text(store.t("The glass terrarium is empty.", "生态玻璃箱已空。"))
                            .font(.system(size: 13, design: .serif))
                            .foregroundColor(VaultTheme.mutedBrassText)
                    }
                }
                .padding(16)
                .frame(maxWidth: .infinity)
                .brassCard(cornerRadius: 14)
            }
        }
    }

    private var consScaleView: some View {
        let s = store.session
        let rightTotal = s.consScalePlacedWeights.reduce(0, +)
        let tiltDegrees = Double(max(-14, min(14, (rightTotal - 11) * 2)))

        return VStack(spacing: 18) {
            Text(store.t("Place calibrated brass weights on the right pan to balance the 11g Amber Seed Pod.", "在右盘放置黄铜砝码，使其总重量精准等于左盘的 11g 琥珀种子荚。"))
                .font(.system(size: 14, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)
                .multilineTextAlignment(.center)

            // Animated Balance Beam
            ZStack {
                VStack(spacing: 0) {
                    // Beam
                    HStack {
                        VStack(spacing: 4) {
                            Text("11g")
                                .font(.system(size: 15, weight: .black, design: .monospaced))
                                .foregroundColor(VaultTheme.amberGlow)
                            Text(store.t("Seed Pod", "琥珀荚"))
                                .font(.system(size: 10, design: .serif))
                                .foregroundColor(VaultTheme.creamText)
                        }
                        .padding(10)
                        .background(RoundedRectangle(cornerRadius: 8).fill(VaultTheme.walnutLight))
                        Spacer()
                        VStack(spacing: 4) {
                            Text("\(rightTotal)g")
                                .font(.system(size: 15, weight: .black, design: .monospaced))
                                .foregroundColor(rightTotal == 11 ? VaultTheme.solvedEmerald : VaultTheme.creamText)
                            Text(store.t("Right Pan", "右称盘"))
                                .font(.system(size: 10, design: .serif))
                                .foregroundColor(VaultTheme.mutedBrassText)
                        }
                        .padding(10)
                        .background(RoundedRectangle(cornerRadius: 8).fill(VaultTheme.walnutLight))
                    }
                    .padding(.horizontal, 18)
                    .padding(.vertical, 10)
                    .background(Capsule().fill(VaultTheme.brassGradient).frame(height: 8))
                    .rotationEffect(.degrees(tiltDegrees))
                    .animation(.spring(response: 0.35, dampingFraction: 0.7), value: tiltDegrees)

                    Rectangle().fill(VaultTheme.brassMid).frame(width: 8, height: 42)
                    RoundedRectangle(cornerRadius: 6).fill(VaultTheme.brassGradient).frame(width: 96, height: 14)
                }
            }
            .padding(.vertical, 6)

            // Weight toggles: 3g (collectible), 5g (bench), 8g (collectible)
            HStack(spacing: 14) {
                scaleWeightButton(grams: 3, owned: s.consWeight3Taken || s.consScalePlacedWeights.contains(3))
                scaleWeightButton(grams: 5, owned: true)
                scaleWeightButton(grams: 8, owned: s.consWeight8Taken || s.consScalePlacedWeights.contains(8))
            }

            if s.consScaleSolved {
                VStack(spacing: 10) {
                    if !s.consWrenchTaken {
                        ArtifactIconView(item: .valveWrench, size: 48)
                        Button(store.t("Collect Brass Valve Wrench", "拿取黄铜阀门扳手")) {
                            store.collectConsWrench()
                        }
                        .buttonStyle(BrassActionButtonStyle())
                    } else {
                        Text(store.t("Equilibrium achieved at 11g.", "天平已精准配平在 11g。"))
                            .font(.system(size: 13, design: .serif))
                            .foregroundColor(VaultTheme.solvedEmerald)
                    }
                }
                .padding(14)
                .frame(maxWidth: .infinity)
                .brassCard(cornerRadius: 14)
            }
        }
    }

    private func scaleWeightButton(grams: Int, owned: Bool) -> some View {
        let placed = store.session.consScalePlacedWeights.contains(grams)
        return Button {
            store.toggleScaleWeight(grams)
        } label: {
            VStack(spacing: 6) {
                Image(systemName: "scalemass.fill")
                    .font(.system(size: 24))
                    .foregroundColor(owned ? (placed ? VaultTheme.walnutDeep : VaultTheme.brassBright) : VaultTheme.mutedBrassText.opacity(0.4))
                Text("\(grams)g")
                    .font(.system(size: 15, weight: .bold, design: .monospaced))
                    .foregroundColor(owned ? (placed ? VaultTheme.walnutDeep : VaultTheme.creamText) : VaultTheme.mutedBrassText.opacity(0.5))
                Text(owned ? (placed ? store.t("On Pan", "已放盘") : store.t("Tap to Place", "点击放入")) : store.t("Not Found", "未找到"))
                    .font(.system(size: 10, design: .serif))
                    .foregroundColor(owned ? (placed ? VaultTheme.walnutDeep : VaultTheme.mutedBrassText) : VaultTheme.crimsonSeal)
            }
            .frame(width: 104, height: 92)
            .background(
                RoundedRectangle(cornerRadius: 12)
                    .fill(placed ? VaultTheme.brassBright : VaultTheme.walnutMid)
            )
            .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(VaultTheme.brassMid, lineWidth: 1.5))
        }
        .buttonStyle(.plain)
        .disabled(store.session.consScaleSolved)
    }

    private var consPrismTableView: some View {
        let s = store.session
        let trace = store.computeSunbeamTrace()
        // Positions: M1(3,0), M2(3,1), Prism(1,1), M3(1,2)
        return VStack(spacing: 16) {
            Text(store.t("Mount the Quartz Prism at the center pedestal, then tap mirrors to reflect sunlight into the Ruby Crystal.",
                         "先在中央底座装入石英棱镜，再点击各处旋转镜片，引导金色日光击中右下角红宝石晶体。"))
                .font(.system(size: 13, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)
                .multilineTextAlignment(.center)

            GeometryReader { geo in
                let cw = geo.size.width / 4.0
                let ch = geo.size.height / 3.0
                let pt: (Double, Double) -> CGPoint = { c, r in
                    CGPoint(x: (CGFloat(c) + 0.5) * cw, y: (CGFloat(r) + 0.5) * ch)
                }

                ZStack {
                    RoundedRectangle(cornerRadius: 14)
                        .fill(Color(red: 0.06, green: 0.11, blue: 0.09))
                        .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 2))

                    // Subtle grid lines + Live Golden Sunbeam
                    Canvas { ctx, size in
                        for c in 1..<4 {
                            var p = Path()
                            p.move(to: CGPoint(x: CGFloat(c) * cw, y: 0))
                            p.addLine(to: CGPoint(x: CGFloat(c) * cw, y: size.height))
                            ctx.stroke(p, with: .color(Color.white.opacity(0.06)), lineWidth: 1)
                        }
                        for r in 1..<3 {
                            var p = Path()
                            p.move(to: CGPoint(x: 0, y: CGFloat(r) * ch))
                            p.addLine(to: CGPoint(x: size.width, y: CGFloat(r) * ch))
                            ctx.stroke(p, with: .color(Color.white.opacity(0.06)), lineWidth: 1)
                        }

                        // Glow beam + sharp core
                        var beam = Path()
                        for seg in trace.segments {
                            beam.move(to: pt(seg.fromCol, seg.fromRow))
                            beam.addLine(to: pt(seg.toCol, seg.toRow))
                        }
                        ctx.stroke(beam, with: .color(VaultTheme.amberGlow.opacity(0.35)), style: StrokeStyle(lineWidth: 11, lineCap: .round))
                        ctx.stroke(beam, with: .color(Color(red: 1.0, green: 0.94, blue: 0.65)), style: StrokeStyle(lineWidth: 3.2, lineCap: .round))
                    }

                    // Sunlight source indicator at (0,0)
                    Image(systemName: "sun.max.fill")
                        .font(.system(size: 26))
                        .foregroundColor(VaultTheme.amberGlow)
                        .position(x: cw * 0.24, y: ch * 0.5)

                    // Ruby target crystal at (3,2)
                    ZStack {
                        Circle()
                            .fill(trace.hitCrystal ? Color.red.opacity(0.35) : Color.clear)
                            .frame(width: 56, height: 56)
                        Image(systemName: "rhombus.fill")
                            .font(.system(size: 30))
                            .foregroundColor(trace.hitCrystal ? Color.red : VaultTheme.crimsonSeal.opacity(0.7))
                    }
                    .position(pt(3, 2))

                    // Interactive Mirrors: idx 0:(3,0), 1:(3,1), 2:(1,1 Prism), 3:(1,2)
                    mirrorNode(index: 0, label: "M1", isPrism: false, pos: pt(3, 0))
                    mirrorNode(index: 1, label: "M2", isPrism: false, pos: pt(3, 1))
                    mirrorNode(index: 2, label: "P",  isPrism: true,  pos: pt(1, 1))
                    mirrorNode(index: 3, label: "M3", isPrism: false, pos: pt(1, 2))
                }
            }
            .frame(height: 246)

            if !s.consPrismInserted {
                Button(store.t("Mount Quartz Prism on Pedestal P", "将石英棱镜装入底座 P")) {
                    store.insertConsPrism()
                }
                .buttonStyle(BrassActionButtonStyle())
            } else if s.consPrismSolved {
                Label(store.t("Ruby Crystal Charged — Birdcage Unlocked!", "红宝石已充能——北墙鸟笼解锁！"), systemImage: "checkmark.seal.fill")
                    .font(.system(size: 15, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.solvedEmerald)
            }
        }
    }

    private func mirrorNode(index: Int, label: String, isPrism: Bool, pos: CGPoint) -> some View {
        let s = store.session
        let ready = !isPrism || s.consPrismInserted
        let state = s.consMirrorStates[index] // 0 = '/', 1 = '\'
        return Button {
            store.rotateConsMirror(index)
        } label: {
            ZStack {
                Circle()
                    .fill(VaultTheme.walnutMid.opacity(0.92))
                    .frame(width: 54, height: 54)
                    .overlay(Circle().strokeBorder(isPrism ? Color.cyan : VaultTheme.brassBright, lineWidth: 2))
                if ready {
                    Capsule()
                        .fill(isPrism ? Color.cyan : VaultTheme.creamText)
                        .frame(width: 34, height: 6)
                        .rotationEffect(.degrees(state == 0 ? -45 : 45))
                        .animation(.spring(response: 0.25, dampingFraction: 0.72), value: state)
                } else {
                    Text("P?")
                        .font(.system(size: 13, weight: .bold, design: .monospaced))
                        .foregroundColor(Color.cyan)
                }
            }
        }
        .buttonStyle(.plain)
        .position(pos)
    }

    private var consBirdcageView: some View {
        let s = store.session
        return VStack(spacing: 18) {
            Image(systemName: s.consPrismSolved ? "lock.open.fill" : "lock.fill")
                .font(.system(size: 52))
                .foregroundColor(s.consPrismSolved ? VaultTheme.solvedEmerald : VaultTheme.brassMid)
            if !s.consPrismSolved {
                Text(store.t("A brass chain links this birdcage latch to the Ruby Crystal on the South Wall prism table.", "一根黄铜暗链将鸟笼锁扣与南墙日光棱镜台的红宝石相连。"))
                    .font(.system(size: 14, design: .serif))
                    .foregroundColor(VaultTheme.mutedBrassText)
                    .multilineTextAlignment(.center)
            } else if !s.consMedallionRightTaken {
                ArtifactIconView(item: .medallionRight, size: 56)
                Button(store.t("Collect Sun Disc (Right Half)", "拿取太阳徽章（右半）")) {
                    store.collectConsMedallionRight()
                }
                .buttonStyle(BrassActionButtonStyle())
            } else {
                Text(store.t("The hanging brass birdcage is empty.", "悬吊黄铜鸟笼已空。"))
                    .font(.system(size: 14, design: .serif))
                    .foregroundColor(VaultTheme.mutedBrassText)
            }
        }
    }

    private var consBoilerView: some View {
        let s = store.session
        let psi = store.currentBoilerPSI
        let deltas = ["+42", "+35", "+19", "-12"]
        let needleAngle = -110.0 + min(110.0, Double(psi)) * 2.0

        return VStack(spacing: 18) {
            // Animated Pressure Gauge
            ZStack {
                Circle()
                    .fill(VaultTheme.parchment)
                    .overlay(Circle().strokeBorder(VaultTheme.brassGradient, lineWidth: 6))
                    .frame(width: 148, height: 148)
                VStack(spacing: 2) {
                    Text("\(psi) PSI")
                        .font(.system(size: 24, weight: .black, design: .monospaced))
                        .foregroundColor(psi == 65 ? VaultTheme.solvedEmerald : VaultTheme.inkSepia)
                    Text(store.t("Target: 65", "目标：65"))
                        .font(.system(size: 11, weight: .bold, design: .monospaced))
                        .foregroundColor(VaultTheme.inkSepia.opacity(0.65))
                }
                .offset(y: 28)

                Capsule()
                    .fill(VaultTheme.crimsonSeal)
                    .frame(width: 4, height: 50)
                    .offset(y: -22)
                    .rotationEffect(.degrees(needleAngle))
                    .animation(.spring(response: 0.35, dampingFraction: 0.7), value: needleAngle)
                Circle().fill(VaultTheme.walnutDeep).frame(width: 12, height: 12)
            }

            // 4 Steam Valves
            HStack(spacing: 12) {
                ForEach(0..<4, id: \.self) { i in
                    let isOpen = s.consValvesOpen[i]
                    Button {
                        store.toggleConsValve(i)
                    } label: {
                        VStack(spacing: 6) {
                            Image(systemName: "dial.high.fill")
                                .font(.system(size: 28))
                                .foregroundColor(isOpen ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                                .rotationEffect(.degrees(isOpen ? 90 : 0))
                                .animation(.spring(response: 0.3, dampingFraction: 0.7), value: isOpen)
                            Text(deltas[i])
                                .font(.system(size: 15, weight: .black, design: .monospaced))
                                .foregroundColor(VaultTheme.creamText)
                            Text(isOpen ? store.t("OPEN", "开启") : store.t("SHUT", "关闭"))
                                .font(.system(size: 10, weight: .bold, design: .monospaced))
                                .foregroundColor(isOpen ? VaultTheme.solvedEmerald : VaultTheme.mutedBrassText)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 12)
                        .background(RoundedRectangle(cornerRadius: 12).fill(VaultTheme.walnutMid))
                        .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(isOpen ? VaultTheme.solvedEmerald : VaultTheme.brassMid, lineWidth: 1.5))
                    }
                    .buttonStyle(.plain)
                    .disabled(s.consBoilerSolved)
                }
            }

            if !s.consWrenchAttached {
                Button(store.t("Loosen Valves with Brass Valve Wrench", "用黄铜阀门扳手松开阀门")) {
                    store.attachConsWrench()
                }
                .buttonStyle(BrassActionButtonStyle())
            } else if !s.consBoilerSolved {
                Button(store.t("Pull Hydraulic Release Lever", "拉动蒸汽液压释放杆")) {
                    store.pullBoilerReleaseLever()
                }
                .buttonStyle(BrassActionButtonStyle())
            } else {
                Label(store.t("65 PSI Locked — Gate Hydraulics Released!", "65 PSI 校准成功——大门液压已松开！"), systemImage: "checkmark.seal.fill")
                    .font(.system(size: 15, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.solvedEmerald)
            }
        }
    }

    private var consExitGateView: some View {
        let s = store.session
        return VStack(spacing: 20) {
            HStack(spacing: 16) {
                statusPill(
                    title: LText("Steam Hydraulics", "蒸汽液压"),
                    ready: s.consBoilerSolved,
                    readyText: LText("Released (65 PSI)", "已释放（65 PSI）"),
                    lockedText: LText("Pressurized (West Wall)", "锁紧（西墙锅炉）")
                )
                statusPill(
                    title: LText("Golden Sun Medallion", "太阳金徽"),
                    ready: s.inventory.contains(.sunMedallion),
                    readyText: LText("Assembled", "已拼合"),
                    lockedText: LText("Missing / Split", "缺失或未拼合")
                )
            }

            Button {
                store.attemptConsEscape()
            } label: {
                VStack(spacing: 10) {
                    Image(systemName: s.consBoilerSolved ? "sun.max.fill" : "lock.fill")
                        .font(.system(size: 46))
                        .foregroundColor(s.consBoilerSolved ? VaultTheme.amberGlow : VaultTheme.mutedBrassText)
                    Text(store.t("Insert Sun Medallion & Open Gate", "嵌入太阳金徽开启温室铁门"))
                        .font(.system(size: 16, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                }
                .frame(width: 290, height: 150)
                .brassCard(cornerRadius: 20)
            }
            .buttonStyle(.plain)
        }
    }

    // MARK: - CHAPTER III CLOSE-UPS (OBSERVATORY)

    private var obsLetterView: some View {
        parchmentSheet(
            title: LText("To Whoever Reaches the Dome", "致抵达天球穹顶的来访者"),
            lines: [
                LText("“Unlock my brass refractor with the Eyepiece Key beside this page. Through the sapphire filter you will see the 4-digit Sky Coordinates and four stars whose rays reveal the Astro-Organ melody—play from dimmest (1-ray) to brightest (4-ray).”",
                      "“用此信旁的目镜解锁匙打开黄铜折射望远镜。透过蓝宝石滤镜，你将看到四位天穹坐标，以及由星芒决定演奏次序的四管星辰风琴——请从最暗（1芒）弹至最亮（4芒）。”"),
                LText("“Check the indigo Star Chart above the Vault to align my Astrolabe Disc, then power the West Wall Conduit Matrix and Orrery.”",
                      "“对照秘库上方的靛蓝星图旋转同心星盘，最后接通西墙导能矩阵并装好天球仪。”")
            ],
            footer: LText("— A. Vance, Observatory Spire", "—— 亚瑟·范斯，星象穹顶")
        )
    }

    private var obsStarChartView: some View {
        VStack(spacing: 18) {
            ZStack {
                RoundedRectangle(cornerRadius: 16)
                    .fill(VaultTheme.indigoNight)
                    .overlay(RoundedRectangle(cornerRadius: 16).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 16) {
                    Text(store.t("ASTROLABE RING ALIGNMENT", "三环星盘对齐刻度"))
                        .font(.system(size: 12, weight: .bold, design: .monospaced))
                        .foregroundColor(Color.cyan)

                    HStack(spacing: 18) {
                        starChartEntry(ring: LText("Outer Ring", "外环"), sym: "★", hour: "XII (12)")
                        starChartEntry(ring: LText("Middle Ring", "中环"), sym: "☽", hour: "IV (4)")
                        starChartEntry(ring: LText("Inner Ring", "内环"), sym: "☀", hour: "VIII (8)")
                    }

                    Divider().overlay(VaultTheme.brassMid.opacity(0.4))

                    Text(store.t("Astro-Organ Rule: Play from 1-Ray Star → 2-Ray → 3-Ray → 4-Ray Star.",
                                 "星辰风琴法则：按 1芒星 → 2芒星 → 3芒星 → 4芒星 从暗到亮依次敲击。"))
                        .font(.system(size: 13, design: .serif))
                        .foregroundColor(VaultTheme.parchment)
                }
                .padding(20)
            }
        }
    }

    private func starChartEntry(ring: LText, sym: String, hour: String) -> some View {
        VStack(spacing: 6) {
            Text(store.t(ring))
                .font(.system(size: 11, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)
            Text(sym)
                .font(.system(size: 28))
                .foregroundColor(VaultTheme.amberGlow)
            Text(hour)
                .font(.system(size: 14, weight: .bold, design: .monospaced))
                .foregroundColor(VaultTheme.creamText)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 10)
        .background(RoundedRectangle(cornerRadius: 10).fill(Color.white.opacity(0.05)))
    }

    private var obsTelescopeView: some View {
        let s = store.session
        return VStack(spacing: 18) {
            if !s.obsTelescopeUnlocked {
                ZStack {
                    Circle()
                        .fill(VaultTheme.walnutMid)
                        .overlay(Circle().strokeBorder(VaultTheme.brassGradient, lineWidth: 6))
                        .frame(width: 210, height: 210)
                    VStack(spacing: 10) {
                        Image(systemName: "lock.circle.fill")
                            .font(.system(size: 48))
                            .foregroundColor(VaultTheme.brassBright)
                        Text(store.t("Brass Eyepiece Cap Locked", "黄铜目镜盖已上锁"))
                            .font(.system(size: 13, weight: .bold, design: .serif))
                            .foregroundColor(VaultTheme.creamText)
                    }
                }
                Button(store.t("Unlock with Eyepiece Key", "用目镜解锁匙打开")) {
                    store.unlockObsTelescope()
                }
                .buttonStyle(BrassActionButtonStyle())
            } else {
                // Circular Sapphire Night-Sky Sighting View
                ZStack {
                    Circle()
                        .fill(RadialGradient(colors: [Color(red: 0.08, green: 0.16, blue: 0.36), Color(red: 0.02, green: 0.04, blue: 0.12)], center: .center, startRadius: 12, endRadius: 145))
                        .overlay(Circle().strokeBorder(VaultTheme.brassGradient, lineWidth: 6))
                        .frame(width: 280, height: 280)

                    // Crosshair lines
                    Path { p in
                        p.move(to: CGPoint(x: 140, y: 12))
                        p.addLine(to: CGPoint(x: 140, y: 268))
                        p.move(to: CGPoint(x: 12, y: 140))
                        p.addLine(to: CGPoint(x: 268, y: 140))
                    }
                    .stroke(Color.cyan.opacity(0.22), lineWidth: 1)
                    .frame(width: 280, height: 280)

                    VStack(spacing: 16) {
                        Text(store.t("SKY COORDINATES", "天穹坐标"))
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(Color.cyan)
                        Text("8  ·  1  ·  9  ·  4")
                            .font(.system(size: 28, weight: .black, design: .monospaced))
                            .foregroundColor(VaultTheme.amberGlow)

                        Divider().frame(width: 170).overlay(Color.cyan.opacity(0.3))

                        VStack(spacing: 5) {
                            Text(store.t("STAR ORGAN BRIGHTNESS", "风琴星芒亮度"))
                                .font(.system(size: 10, weight: .bold, design: .monospaced))
                                .foregroundColor(Color.cyan)
                            Text("✦ (1) → Pipe III    ✦✦ (2) → Pipe I")
                                .font(.system(size: 12, weight: .semibold, design: .monospaced))
                                .foregroundColor(VaultTheme.creamText)
                            Text("✦✦✦ (3) → Pipe V    ✦✦✦✦ (4) → Pipe II")
                                .font(.system(size: 12, weight: .semibold, design: .monospaced))
                                .foregroundColor(VaultTheme.creamText)
                        }
                    }
                }
            }
        }
    }

    private var obsCabinetView: some View {
        let s = store.session
        return VStack(spacing: 20) {
            Text(store.t("Enter the 4-digit Sky Coordinates observed through the refractor.", "输入通过折射望远镜观测到的四位天穹坐标。"))
                .font(.system(size: 14, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)

            fourDigitRollerView(digits: s.obsCabinetDigits, unlocked: s.obsCabinetUnlocked) { idx, delta in
                store.stepObsCabinetDigit(at: idx, delta: delta)
            }

            if s.obsCabinetUnlocked {
                VStack(spacing: 12) {
                    if !s.obsCabinetLootTaken {
                        HStack(spacing: 22) {
                            VStack(spacing: 4) {
                                ArtifactIconView(item: .astrolabeRing, size: 46)
                                Text(store.t(ItemID.astrolabeRing.name)).font(.caption).foregroundColor(VaultTheme.creamText)
                            }
                            VStack(spacing: 4) {
                                ArtifactIconView(item: .dynamoFuse, size: 46)
                                Text(store.t(ItemID.dynamoFuse.name)).font(.caption).foregroundColor(VaultTheme.creamText)
                            }
                        }
                        Button(store.t("Collect Cabinet Instruments", "全部收入背包")) {
                            store.collectObsCabinetLoot()
                        }
                        .buttonStyle(BrassActionButtonStyle())
                    } else {
                        Text(store.t("Instrument cabinet is empty.", "器械柜已空。"))
                            .font(.system(size: 13, design: .serif))
                            .foregroundColor(VaultTheme.mutedBrassText)
                    }
                }
                .padding(16)
                .frame(maxWidth: .infinity)
                .brassCard(cornerRadius: 14)
            }
        }
    }

    private var obsOrganView: some View {
        let s = store.session
        let labels = ["I", "II", "III", "IV", "V"]
        let heights: [CGFloat] = [148, 122, 168, 108, 136]

        return VStack(spacing: 18) {
            Text(store.t("Tap the brass organ pipes in order from dimmest (1-ray) to brightest (4-ray) star.",
                         "按照望远镜中星芒从暗（1芒）到亮（4芒）的顺序敲击对应音管。"))
                .font(.system(size: 13, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)
                .multilineTextAlignment(.center)

            HStack(alignment: .bottom, spacing: 14) {
                ForEach(0..<5, id: \.self) { i in
                    let active = s.obsOrganProgress.contains(i) || s.obsOrganSolved
                    Button {
                        store.playObsOrganPipe(i)
                    } label: {
                        VStack(spacing: 8) {
                            RoundedRectangle(cornerRadius: 12)
                                .fill(active ? LinearGradient(colors: [Color.cyan, VaultTheme.brassBright], startPoint: .top, endPoint: .bottom) : VaultTheme.brassGradient)
                                .frame(width: 56, height: heights[i])
                                .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(Color.white.opacity(0.35), lineWidth: 1.5))
                                .shadow(color: active ? Color.cyan.opacity(0.55) : .clear, radius: 10)
                            Text(labels[i])
                                .font(.system(size: 15, weight: .bold, design: .serif))
                                .foregroundColor(active ? Color.cyan : VaultTheme.brassBright)
                        }
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.top, 8)

            if s.obsOrganSolved {
                VStack(spacing: 10) {
                    if !s.obsSaturnRingTaken {
                        ArtifactIconView(item: .saturnRing, size: 50)
                        Button(store.t("Collect Brass Saturn Ring", "拿取黄铜土星环")) {
                            store.collectObsSaturnRing()
                        }
                        .buttonStyle(BrassActionButtonStyle())
                    } else {
                        Text(store.t("The Astro-Organ hums in pure harmony.", "星辰风琴余音缭绕。"))
                            .font(.system(size: 13, design: .serif))
                            .foregroundColor(VaultTheme.solvedEmerald)
                    }
                }
                .padding(14)
                .frame(maxWidth: .infinity)
                .brassCard(cornerRadius: 14)
            }
        }
    }

    private var obsCipherDiscView: some View {
        let s = store.session
        let ringMeta: [(idx: Int, title: LText, sym: String, target: Int, color: Color)] = [
            (0, LText("Outer Ring", "外环"),  "★", 0, VaultTheme.amberGlow),
            (1, LText("Middle Ring", "中环"), "☽", 4, Color.cyan),
            (2, LText("Inner Ring", "内环"),  "☀", 8, Color(red: 1.0, green: 0.62, blue: 0.36))
        ]

        return VStack(spacing: 18) {
            // Visual Concentric Brass Astrolabe Dial
            ZStack {
                Circle()
                    .fill(VaultTheme.indigoNight)
                    .overlay(Circle().strokeBorder(VaultTheme.brassGradient, lineWidth: 4))
                    .frame(width: 224, height: 224)

                ForEach(1...12, id: \.self) { hr in
                    let angle = Double(hr) * 30.0 - 90.0
                    let rad = angle * .pi / 180.0
                    Text(romanNumeral(hr))
                        .font(.system(size: 10, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.mutedBrassText)
                        .offset(x: CGFloat(cos(rad)) * 94, y: CGFloat(sin(rad)) * 94)
                }

                // Three rotating marker rings
                ForEach(ringMeta, id: \.idx) { meta in
                    let radius: CGFloat = meta.idx == 0 ? 74 : (meta.idx == 1 ? 52 : 30)
                    let hourIdx = s.obsDiscRings[meta.idx] // 0 = XII
                    let angle = Double(hourIdx) * 30.0 - 90.0
                    let rad = angle * .pi / 180.0
                    Circle()
                        .strokeBorder(meta.color.opacity(hourIdx == meta.target ? 0.95 : 0.45), lineWidth: 2)
                        .frame(width: radius * 2, height: radius * 2)
                    Text(meta.sym)
                        .font(.system(size: 16))
                        .foregroundColor(meta.color)
                        .offset(x: CGFloat(cos(rad)) * radius, y: CGFloat(sin(rad)) * radius)
                        .animation(.spring(response: 0.28, dampingFraction: 0.72), value: hourIdx)
                }
            }

            HStack(spacing: 12) {
                ForEach(ringMeta, id: \.idx) { meta in
                    let hr = s.obsDiscRings[meta.idx]
                    let displayRoman = romanNumeral(hr == 0 ? 12 : hr)
                    Button {
                        store.rotateObsDiscRing(meta.idx)
                    } label: {
                        VStack(spacing: 4) {
                            Text("\(meta.sym) \(store.t(meta.title))")
                                .font(.system(size: 11, weight: .semibold, design: .serif))
                                .foregroundColor(VaultTheme.mutedBrassText)
                            Text(displayRoman)
                                .font(.system(size: 19, weight: .black, design: .serif))
                                .foregroundColor(hr == meta.target ? VaultTheme.solvedEmerald : meta.color)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 10)
                        .background(RoundedRectangle(cornerRadius: 10).fill(VaultTheme.walnutMid))
                        .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(meta.color.opacity(0.6), lineWidth: 1.5))
                    }
                    .buttonStyle(.plain)
                    .disabled(s.obsDiscSolved)
                }
            }

            if s.obsDiscSolved {
                VStack(spacing: 10) {
                    if !s.obsAstrolabeCoreTaken {
                        ArtifactIconView(item: .astrolabeCore, size: 50)
                        Button(store.t("Collect Astrolabe Core Gem", "拿取星盘核心宝石")) {
                            store.collectObsAstrolabeCore()
                        }
                        .buttonStyle(BrassActionButtonStyle())
                    } else {
                        Text(store.t("Central sapphire iris is empty.", "中央星盘核心槽已空。"))
                            .font(.system(size: 13, design: .serif))
                            .foregroundColor(VaultTheme.solvedEmerald)
                    }
                }
                .padding(14)
                .frame(maxWidth: .infinity)
                .brassCard(cornerRadius: 14)
            }
        }
    }

    private var obsConduitMatrixView: some View {
        let s = store.session
        let power = store.computeEnergizedConduits()

        return VStack(spacing: 16) {
            Text(store.t("Insert the Dynamo Fuse at Top-Left, then tap conduit tiles to rotate 90° and route power continuously to the Bottom-Right Orrery output.",
                         "在左上插入直流导能管，随后点击旋转管道块（每次 90°），将金色电流从左上导通至右下角天球仪输出端。"))
                .font(.system(size: 13, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)
                .multilineTextAlignment(.center)

            HStack(spacing: 12) {
                // Input node
                VStack(spacing: 4) {
                    Image(systemName: s.obsFuseInserted ? "bolt.fill" : "bolt.slash")
                        .font(.system(size: 20))
                        .foregroundColor(s.obsFuseInserted ? VaultTheme.amberGlow : VaultTheme.mutedBrassText)
                    Text("IN")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(VaultTheme.creamText)
                }
                .frame(width: 40)
                .offset(y: -86)

                // 3x3 Rotatable Pipe Grid
                LazyVGrid(columns: Array(repeating: GridItem(.fixed(82), spacing: 8), count: 3), spacing: 8) {
                    ForEach(0..<9, id: \.self) { idx in
                        let tile = s.obsConduits[idx]
                        let lit = power.energized.contains(idx)
                        Button {
                            store.rotateConduitTile(at: idx)
                        } label: {
                            ConduitTileView(shape: tile.shape, rotation: tile.rotation, isEnergized: lit)
                                .frame(width: 82, height: 82)
                        }
                        .buttonStyle(.plain)
                        .disabled(s.obsConduitsSolved)
                    }
                }

                // Output node
                VStack(spacing: 4) {
                    Image(systemName: power.reachesOutput ? "sparkles" : "circle")
                        .font(.system(size: 20))
                        .foregroundColor(power.reachesOutput ? Color.cyan : VaultTheme.mutedBrassText)
                    Text("OUT")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(VaultTheme.creamText)
                }
                .frame(width: 40)
                .offset(y: 86)
            }

            if !s.obsFuseInserted {
                Button(store.t("Insert Dynamo Fuse", "插入直流导能管")) {
                    store.insertObsFuse()
                }
                .buttonStyle(BrassActionButtonStyle())
            } else if s.obsConduitsSolved {
                Label(store.t("Orrery & Vault Fully Powered!", "天球仪与星光秘库已全功率通电！"), systemImage: "checkmark.seal.fill")
                    .font(.system(size: 15, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.solvedEmerald)
            } else if power.reachesOutput {
                Label(store.t("Circuit Complete! Now mount the Brass Saturn Ring on the Orrery.", "导能回路已贯通！请去右侧天球仪装入黄铜土星环。"), systemImage: "bolt.circle.fill")
                    .font(.system(size: 13, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.amberGlow)
            }
        }
    }

    private var obsOrreryView: some View {
        let s = store.session
        let power = store.computeEnergizedConduits()
        return VStack(spacing: 18) {
            ZStack {
                Circle()
                    .strokeBorder(s.obsSaturnRingPlaced ? VaultTheme.amberGlow : VaultTheme.brassDark, style: StrokeStyle(lineWidth: 3, dash: s.obsSaturnRingPlaced ? [] : [7, 5]))
                    .frame(width: 170, height: 170)
                Circle()
                    .strokeBorder(Color.cyan.opacity(power.reachesOutput ? 0.8 : 0.25), lineWidth: 2)
                    .frame(width: 112, height: 112)
                Circle()
                    .fill(RadialGradient(colors: [VaultTheme.amberGlow, VaultTheme.brassMid], center: .center, startRadius: 6, endRadius: 34))
                    .frame(width: 56, height: 56)
                if s.obsSaturnRingPlaced {
                    Circle()
                        .fill(Color.cyan)
                        .frame(width: 16, height: 16)
                        .offset(x: 85)
                }
            }

            HStack(spacing: 14) {
                statusPill(
                    title: LText("Conduit Power", "矩阵电流"),
                    ready: power.reachesOutput,
                    readyText: LText("Live", "已接通"),
                    lockedText: LText("Offline", "未接通")
                )
                statusPill(
                    title: LText("Saturn Ring", "土星环"),
                    ready: s.obsSaturnRingPlaced,
                    readyText: LText("Mounted", "已装入"),
                    lockedText: LText("Missing", "缺失")
                )
            }

            if !s.obsSaturnRingPlaced {
                Button(store.t("Mount Brass Saturn Ring", "安装黄铜土星环")) {
                    store.placeObsSaturnRing()
                }
                .buttonStyle(BrassActionButtonStyle())
            } else if s.obsConduitsSolved {
                Label(store.t("Celestial Alignment Complete — North Vault Unbolted!", "天球仪运转就绪——北墙星光秘库已解锁！"), systemImage: "checkmark.seal.fill")
                    .font(.system(size: 14, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.solvedEmerald)
            }
        }
    }

    private var obsExitVaultView: some View {
        let s = store.session
        return VStack(spacing: 20) {
            HStack(spacing: 16) {
                statusPill(
                    title: LText("Orrery Power", "天球仪供能"),
                    ready: s.obsConduitsSolved,
                    readyText: LText("Online", "已就绪"),
                    lockedText: LText("Offline (West Wall)", "未通电（西墙）")
                )
                statusPill(
                    title: LText("Astrolabe Key", "星盘密钥"),
                    ready: s.inventory.contains(.astrolabeKey),
                    readyText: LText("Assembled", "已合成"),
                    lockedText: LText("Missing / Split", "缺失或未拼合")
                )
            }

            Button {
                store.attemptObsEscape()
            } label: {
                VStack(spacing: 10) {
                    Image(systemName: s.obsConduitsSolved ? "star.circle.fill" : "lock.shield.fill")
                        .font(.system(size: 48))
                        .foregroundColor(s.obsConduitsSolved ? VaultTheme.amberGlow : VaultTheme.mutedBrassText)
                    Text(store.t("Insert Astrolabe Key & Open Vault", "嵌入星盘密钥开启星光秘库"))
                        .font(.system(size: 16, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                }
                .frame(width: 296, height: 152)
                .brassCard(cornerRadius: 20)
            }
            .buttonStyle(.plain)
        }
    }

    // MARK: - Helpers

    private func statusPill(title: LText, ready: Bool, readyText: LText, lockedText: LText) -> some View {
        VStack(spacing: 4) {
            Text(store.t(title))
                .font(.system(size: 11, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)
            Label(store.t(ready ? readyText : lockedText), systemImage: ready ? "checkmark.circle.fill" : "xmark.circle.fill")
                .font(.system(size: 12, weight: .bold, design: .serif))
                .foregroundColor(ready ? VaultTheme.solvedEmerald : VaultTheme.crimsonSeal)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 10)
        .frame(maxWidth: .infinity)
        .background(RoundedRectangle(cornerRadius: 12).fill(VaultTheme.walnutMid))
        .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(ready ? VaultTheme.solvedEmerald.opacity(0.6) : VaultTheme.brassDark, lineWidth: 1.2))
    }

    private func romanNumeral(_ n: Int) -> String {
        let map = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"]
        return map[max(0, min(12, n))]
    }
}

// MARK: - Custom Drawn Atlas Moth Specimen Canvas

private struct MothSpecimenCanvas: View {
    let spotCount: Int
    let wingColor: Color

    var body: some View {
        Canvas { ctx, size in
            let cx = size.width * 0.5
            let cy = size.height * 0.52

            // Left & right stylized moth wings
            for side in [-1.0, 1.0] {
                let s = CGFloat(side)
                var upper = Path()
                upper.move(to: CGPoint(x: cx, y: cy - 8))
                upper.addCurve(
                    to: CGPoint(x: cx + s * 62, y: cy - 28),
                    control1: CGPoint(x: cx + s * 22, y: cy - 42),
                    control2: CGPoint(x: cx + s * 54, y: cy - 46)
                )
                upper.addCurve(
                    to: CGPoint(x: cx, y: cy + 12),
                    control1: CGPoint(x: cx + s * 60, y: cy + 8),
                    control2: CGPoint(x: cx + s * 24, y: cy + 16)
                )
                upper.closeSubpath()
                ctx.fill(upper, with: .color(wingColor))
                ctx.stroke(upper, with: .color(VaultTheme.brassBright.opacity(0.65)), lineWidth: 1.5)

                var lower = Path()
                lower.move(to: CGPoint(x: cx, y: cy + 4))
                lower.addCurve(
                    to: CGPoint(x: cx + s * 40, y: cy + 32),
                    control1: CGPoint(x: cx + s * 36, y: cy + 6),
                    control2: CGPoint(x: cx + s * 46, y: cy + 20)
                )
                lower.addCurve(
                    to: CGPoint(x: cx, y: cy + 20),
                    control1: CGPoint(x: cx + s * 24, y: cy + 40),
                    control2: CGPoint(x: cx + s * 8, y: cy + 32)
                )
                lower.closeSubpath()
                ctx.fill(lower, with: .color(wingColor.opacity(0.85)))
                ctx.stroke(lower, with: .color(VaultTheme.brassBright.opacity(0.5)), lineWidth: 1.2)
            }

            // Moth thorax body
            let bodyRect = CGRect(x: cx - 5, y: cy - 24, width: 10, height: 48)
            ctx.fill(Path(roundedRect: bodyRect, cornerRadius: 5), with: .color(VaultTheme.walnutDeep))

            // Clearly distinguishable golden wing spots matching exact `spotCount`
            let spotCoords: [CGPoint] = {
                switch spotCount {
                case 2:
                    return [CGPoint(x: cx - 32, y: cy - 12), CGPoint(x: cx + 32, y: cy - 12)]
                case 4:
                    return [
                        CGPoint(x: cx - 38, y: cy - 18), CGPoint(x: cx + 38, y: cy - 18),
                        CGPoint(x: cx - 24, y: cy + 16), CGPoint(x: cx + 24, y: cy + 16)
                    ]
                case 6:
                    return [
                        CGPoint(x: cx - 44, y: cy - 20), CGPoint(x: cx - 24, y: cy - 8), CGPoint(x: cx - 24, y: cy + 18),
                        CGPoint(x: cx + 44, y: cy - 20), CGPoint(x: cx + 24, y: cy - 8), CGPoint(x: cx + 24, y: cy + 18)
                    ]
                default: // 7
                    return [
                        CGPoint(x: cx - 44, y: cy - 20), CGPoint(x: cx - 24, y: cy - 8), CGPoint(x: cx - 24, y: cy + 18),
                        CGPoint(x: cx, y: cy - 12),
                        CGPoint(x: cx + 44, y: cy - 20), CGPoint(x: cx + 24, y: cy - 8), CGPoint(x: cx + 24, y: cy + 18)
                    ]
                }
            }()

            for pt in spotCoords {
                let halo = CGRect(x: pt.x - 8, y: pt.y - 8, width: 16, height: 16)
                ctx.fill(Path(ellipseIn: halo), with: .color(VaultTheme.amberGlow.opacity(0.32)))
                let dot = CGRect(x: pt.x - 5, y: pt.y - 5, width: 10, height: 10)
                ctx.fill(Path(ellipseIn: dot), with: .color(VaultTheme.amberGlow))
                ctx.stroke(Path(ellipseIn: dot), with: .color(VaultTheme.walnutDeep), lineWidth: 1)
            }
        }
    }
}

// MARK: - Custom Drawn 3x3 Brass Conduit Pipe Tile

private struct ConduitTileView: View {
    let shape: PipeShape
    let rotation: Int
    let isEnergized: Bool

    var body: some View {
        let mask = shape.openings(rotation: rotation)
        ZStack {
            RoundedRectangle(cornerRadius: 12)
                .fill(isEnergized ? Color(red: 0.14, green: 0.13, blue: 0.08) : VaultTheme.walnutMid)
                .overlay(
                    RoundedRectangle(cornerRadius: 12)
                        .strokeBorder(isEnergized ? VaultTheme.amberGlow : VaultTheme.brassDark, lineWidth: isEnergized ? 2.2 : 1.5)
                )

            Canvas { ctx, size in
                let c = CGPoint(x: size.width * 0.5, y: size.height * 0.5)
                var pipe = Path()
                if (mask & 1) != 0 { pipe.move(to: c); pipe.addLine(to: CGPoint(x: c.x, y: 0)) }
                if (mask & 2) != 0 { pipe.move(to: c); pipe.addLine(to: CGPoint(x: size.width, y: c.y)) }
                if (mask & 4) != 0 { pipe.move(to: c); pipe.addLine(to: CGPoint(x: c.x, y: size.height)) }
                if (mask & 8) != 0 { pipe.move(to: c); pipe.addLine(to: CGPoint(x: 0, y: c.y)) }

                ctx.stroke(pipe, with: .color(VaultTheme.brassDark), style: StrokeStyle(lineWidth: 16, lineCap: .butt))
                ctx.stroke(pipe, with: .color(isEnergized ? VaultTheme.amberGlow : VaultTheme.brassMid), style: StrokeStyle(lineWidth: 9, lineCap: .round))
                if isEnergized {
                    ctx.stroke(pipe, with: .color(Color.white.opacity(0.85)), style: StrokeStyle(lineWidth: 2.5, lineCap: .round))
                }

                let hub = CGRect(x: c.x - 9, y: c.y - 9, width: 18, height: 18)
                ctx.fill(Path(ellipseIn: hub), with: .color(isEnergized ? VaultTheme.amberGlow : VaultTheme.brassBright))
                ctx.stroke(Path(ellipseIn: hub), with: .color(VaultTheme.walnutDeep), lineWidth: 2)
            }
        }
    }
}
