import SwiftUI

/// Renders the full panoramic room wall for the active chapter & compass direction,
/// complete with architectural lighting, custom Victorian furniture, and interactive hotspots.
struct RoomWallCanvasView: View {
    @EnvironmentObject var store: EscapeStore
    @State private var lampPulse: Bool = false

    var body: some View {
        GeometryReader { geo in
            let w = geo.size.width
            let h = geo.size.height

            ZStack {
                roomBackdrop(w: w, h: h)

                switch (store.activeChapter, store.currentWall) {
                // Chapter I: The Horologist's Study
                case (.study, .north): studyNorthWall(w: w, h: h)
                case (.study, .east):  studyEastWall(w: w, h: h)
                case (.study, .south): studySouthWall(w: w, h: h)
                case (.study, .west):  studyWestWall(w: w, h: h)

                // Chapter II: The Botanical Conservatory
                case (.conservatory, .north): consNorthWall(w: w, h: h)
                case (.conservatory, .east):  consEastWall(w: w, h: h)
                case (.conservatory, .south): consSouthWall(w: w, h: h)
                case (.conservatory, .west):  consWestWall(w: w, h: h)

                // Chapter III: The Celestial Observatory
                case (.observatory, .north): obsNorthWall(w: w, h: h)
                case (.observatory, .east):  obsEastWall(w: w, h: h)
                case (.observatory, .south): obsSouthWall(w: w, h: h)
                case (.observatory, .west):  obsWestWall(w: w, h: h)
                }

                // Subtle vignette framing
                RadialGradient(
                    colors: [Color.clear, Color.black.opacity(0.42)],
                    center: .center,
                    startRadius: min(w, h) * 0.34,
                    endRadius: max(w, h) * 0.72
                )
                .allowsHitTesting(false)
            }
            .clipped()
            .contentShape(Rectangle())
            .gesture(
                DragGesture(minimumDistance: 44)
                    .onEnded { value in
                        if abs(value.translation.width) > abs(value.translation.height) * 1.2 {
                            if value.translation.width < -44 {
                                store.turnRight()
                            } else if value.translation.width > 44 {
                                store.turnLeft()
                            }
                        }
                    }
            )
            .onAppear {
                withAnimation(.easeInOut(duration: 2.8).repeatForever(autoreverses: true)) {
                    lampPulse = true
                }
            }
        }
    }

    // MARK: - Architectural Room Backdrop

    @ViewBuilder
    private func roomBackdrop(w: CGFloat, h: CGFloat) -> some View {
        let floorY = h * 0.76
        ZStack {
            // Upper wall tone per chapter
            switch store.activeChapter {
            case .study:
                LinearGradient(
                    colors: [
                        Color(red: 0.16, green: 0.12, blue: 0.09),
                        Color(red: 0.22, green: 0.16, blue: 0.11),
                        Color(red: 0.15, green: 0.10, blue: 0.07)
                    ],
                    startPoint: .top,
                    endPoint: .bottom
                )
            case .conservatory:
                LinearGradient(
                    colors: [
                        Color(red: 0.09, green: 0.19, blue: 0.16),
                        Color(red: 0.13, green: 0.25, blue: 0.20),
                        Color(red: 0.08, green: 0.14, blue: 0.11)
                    ],
                    startPoint: .top,
                    endPoint: .bottom
                )
            case .observatory:
                LinearGradient(
                    colors: [
                        Color(red: 0.05, green: 0.07, blue: 0.16),
                        Color(red: 0.09, green: 0.11, blue: 0.22),
                        Color(red: 0.06, green: 0.07, blue: 0.13)
                    ],
                    startPoint: .top,
                    endPoint: .bottom
                )
            }

            // Architectural wall panels, glass ribs, or star dome
            Canvas { ctx, size in
                let fy = size.height * 0.76

                switch store.activeChapter {
                case .study:
                    // Victorian damask vertical stripes + lower walnut wainscoting
                    for i in 0..<18 {
                        let x = CGFloat(i) * (size.width / 17.0)
                        var stripe = Path()
                        stripe.move(to: CGPoint(x: x, y: 0))
                        stripe.addLine(to: CGPoint(x: x, y: fy * 0.68))
                        ctx.stroke(stripe, with: .color(Color.white.opacity(0.03)), lineWidth: 2)
                    }
                    let wainscot = CGRect(x: 0, y: fy * 0.68, width: size.width, height: fy * 0.32)
                    ctx.fill(Path(wainscot), with: .color(Color(red: 0.13, green: 0.08, blue: 0.05)))
                    for i in 0..<7 {
                        let pw = size.width / 7.0
                        let box = CGRect(x: CGFloat(i) * pw + 10, y: fy * 0.73, width: pw - 20, height: fy * 0.22)
                        ctx.stroke(Path(box), with: .color(VaultTheme.brassDark.opacity(0.45)), lineWidth: 1.2)
                    }

                case .conservatory:
                    // Arched wrought-iron greenhouse mullions
                    for i in 0..<8 {
                        let x = CGFloat(i) * (size.width / 7.0)
                        var rib = Path()
                        rib.move(to: CGPoint(x: x, y: 0))
                        rib.addLine(to: CGPoint(x: x, y: fy))
                        ctx.stroke(rib, with: .color(Color(red: 0.28, green: 0.45, blue: 0.36).opacity(0.35)), lineWidth: 2.2)
                    }
                    for row in 1...3 {
                        let y = fy * CGFloat(row) * 0.24
                        var bar = Path()
                        bar.move(to: CGPoint(x: 0, y: y))
                        bar.addLine(to: CGPoint(x: size.width, y: y))
                        ctx.stroke(bar, with: .color(Color(red: 0.36, green: 0.56, blue: 0.45).opacity(0.22)), lineWidth: 1.4)
                    }
                    let stone = CGRect(x: 0, y: fy * 0.78, width: size.width, height: fy * 0.22)
                    ctx.fill(Path(stone), with: .color(Color(red: 0.11, green: 0.15, blue: 0.13)))

                case .observatory:
                    // Subtle brass meridian dome ribs & tiny stars
                    for i in 0..<9 {
                        let x = CGFloat(i) * (size.width / 8.0)
                        var rib = Path()
                        rib.move(to: CGPoint(x: x, y: 0))
                        rib.addQuadCurve(to: CGPoint(x: x, y: fy), control: CGPoint(x: size.width * 0.5 + (x - size.width * 0.5) * 1.15, y: fy * 0.45))
                        ctx.stroke(rib, with: .color(VaultTheme.brassMid.opacity(0.22)), lineWidth: 1.5)
                    }
                    let starSeeds: [(CGFloat, CGFloat, CGFloat)] = [
                        (0.09, 0.12, 2.2), (0.18, 0.21, 1.5), (0.31, 0.09, 2.6), (0.44, 0.16, 1.8),
                        (0.57, 0.08, 2.0), (0.71, 0.19, 2.4), (0.83, 0.11, 1.6), (0.92, 0.24, 2.1),
                        (0.25, 0.31, 1.4), (0.64, 0.27, 1.7), (0.78, 0.32, 1.5)
                    ]
                    for (sx, sy, sr) in starSeeds {
                        let rect = CGRect(x: size.width * sx, y: fy * sy, width: sr, height: sr)
                        ctx.fill(Path(ellipseIn: rect), with: .color(Color(red: 0.85, green: 0.92, blue: 1.0).opacity(0.65)))
                    }
                }

                // Chair rail / brass trim above floor
                var rail = Path()
                rail.move(to: CGPoint(x: 0, y: fy))
                rail.addLine(to: CGPoint(x: size.width, y: fy))
                ctx.stroke(rail, with: .color(VaultTheme.brassMid.opacity(0.65)), lineWidth: 3)

                // Floor perspective plane
                let floorRect = CGRect(x: 0, y: fy, width: size.width, height: size.height - fy)
                ctx.fill(
                    Path(floorRect),
                    with: .linearGradient(
                        Gradient(colors: [
                            Color(red: 0.11, green: 0.075, blue: 0.05),
                            Color(red: 0.06, green: 0.04, blue: 0.03)
                        ]),
                        startPoint: CGPoint(x: 0, y: fy),
                        endPoint: CGPoint(x: 0, y: size.height)
                    )
                )
                for i in -4...4 {
                    var plank = Path()
                    let topX = size.width * 0.5 + CGFloat(i) * (size.width * 0.11)
                    let botX = size.width * 0.5 + CGFloat(i) * (size.width * 0.19)
                    plank.move(to: CGPoint(x: topX, y: fy))
                    plank.addLine(to: CGPoint(x: botX, y: size.height))
                    ctx.stroke(plank, with: .color(Color.black.opacity(0.32)), lineWidth: 1.2)
                }
            }

            // Ambient warm chandelier / sunlight / starlight wash
            RadialGradient(
                colors: [
                    ambientGlowColor.opacity(lampPulse ? 0.24 : 0.16),
                    Color.clear
                ],
                center: UnitPoint(x: 0.5, y: 0.15),
                startRadius: 16,
                endRadius: max(w, h) * 0.62
            )
            .allowsHitTesting(false)

            // Floor baseboard shadow
            Rectangle()
                .fill(LinearGradient(colors: [.black.opacity(0.4), .clear], startPoint: .top, endPoint: .bottom))
                .frame(height: 22)
                .position(x: w * 0.5, y: floorY + 11)
                .allowsHitTesting(false)
        }
    }

    private var ambientGlowColor: Color {
        switch store.activeChapter {
        case .study: return VaultTheme.amberGlow
        case .conservatory: return Color(red: 0.92, green: 0.96, blue: 0.65)
        case .observatory: return Color(red: 0.55, green: 0.76, blue: 1.0)
        }
    }

    // MARK: - Hotspot Wrapper

    @ViewBuilder
    private func hotspot<Content: View>(
        label: LText,
        solved: Bool = false,
        x: CGFloat,
        y: CGFloat,
        width: CGFloat,
        height: CGFloat,
        action: @escaping () -> Void,
        @ViewBuilder content: () -> Content
    ) -> some View {
        Button(action: action) {
            ZStack(alignment: .bottom) {
                content()
                    .frame(width: width, height: height)
                    .overlay(
                        RoundedRectangle(cornerRadius: 12, style: .continuous)
                            .strokeBorder(
                                store.glintHighlightActive
                                ? VaultTheme.amberGlow
                                : (solved ? VaultTheme.solvedEmerald.opacity(0.45) : Color.clear),
                                lineWidth: store.glintHighlightActive ? 2.5 : 1.2
                            )
                            .shadow(color: store.glintHighlightActive ? VaultTheme.amberGlow.opacity(0.75) : .clear, radius: 10)
                    )

                // Refined miniature brass nameplate
                HStack(spacing: 4) {
                    if solved {
                        Image(systemName: "checkmark.seal.fill")
                            .font(.system(size: 10))
                            .foregroundColor(VaultTheme.solvedEmerald)
                    }
                    Text(store.t(label))
                        .font(.system(size: 11, weight: .semibold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                        .lineLimit(1)
                }
                .padding(.horizontal, 9)
                .padding(.vertical, 3.5)
                .background(
                    Capsule()
                        .fill(VaultTheme.walnutDeep.opacity(0.88))
                        .overlay(Capsule().strokeBorder(VaultTheme.brassMid.opacity(0.65), lineWidth: 1))
                )
                .offset(y: 12)
            }
        }
        .buttonStyle(.plain)
        .position(x: x, y: y)
    }

    // MARK: - CHAPTER I: THE HOROLOGIST'S STUDY (4 WALLS)

    @ViewBuilder
    private func studyNorthWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. Grandfather Clock (Left)
        hotspot(
            label: LText("Grandfather Clock", "胡桃木座钟"),
            solved: s.studyClockSolved && s.studyKeyBowTaken,
            x: w * 0.21, y: h * 0.48, width: min(w * 0.22, 168), height: min(h * 0.62, 340),
            action: { store.openCloseUp(.studyGrandfatherClock) }
        ) {
            ZStack {
                // Mahogany case
                RoundedRectangle(cornerRadius: 16, style: .continuous)
                    .fill(LinearGradient(colors: [Color(red: 0.30, green: 0.16, blue: 0.09), Color(red: 0.16, green: 0.08, blue: 0.04)], startPoint: .leading, endPoint: .trailing))
                    .overlay(RoundedRectangle(cornerRadius: 16).strokeBorder(VaultTheme.brassGradient, lineWidth: 2))
                VStack(spacing: 12) {
                    // Brass dial face
                    ZStack {
                        Circle()
                            .fill(VaultTheme.parchment)
                            .overlay(Circle().strokeBorder(VaultTheme.brassMid, lineWidth: 4))
                        // Clock hands reflecting live state
                        Rectangle()
                            .fill(VaultTheme.inkSepia)
                            .frame(width: 3, height: 22)
                            .offset(y: -10)
                            .rotationEffect(.degrees(Double(s.studyClockHour % 12) * 30.0))
                        Rectangle()
                            .fill(VaultTheme.crimsonSeal)
                            .frame(width: 2, height: 30)
                            .offset(y: -14)
                            .rotationEffect(.degrees(Double(s.studyClockMinute) * 6.0))
                        Circle().fill(VaultTheme.brassMid).frame(width: 7, height: 7)
                    }
                    .frame(width: 82, height: 82)

                    // Lower glass pendulum chamber
                    ZStack {
                        RoundedRectangle(cornerRadius: 8)
                            .fill(Color.black.opacity(0.55))
                            .overlay(RoundedRectangle(cornerRadius: 8).strokeBorder(VaultTheme.brassDark, lineWidth: 1.5))
                        if s.studyWeightHung {
                            VStack(spacing: 0) {
                                Rectangle().fill(VaultTheme.brassBright).frame(width: 2.5, height: 76)
                                Circle().fill(VaultTheme.brassGradient).frame(width: 28, height: 28)
                            }
                            .rotationEffect(.degrees(s.studyClockSolved ? (lampPulse ? 8 : -8) : 0), anchor: .top)
                        } else {
                            Image(systemName: "link")
                                .font(.system(size: 24))
                                .foregroundColor(VaultTheme.brassDark)
                        }
                    }
                    .frame(width: 68, height: 130)
                }
                .padding(.vertical, 18)
            }
        }

        // 2. Heavy Oak Study Door (Center)
        hotspot(
            label: s.studyGearsSolved ? LText("Study Door (Unbolted)", "书房大门（铁闩已开）") : LText("Oak Study Door", "橡木书房大门"),
            solved: s.escaped,
            x: w * 0.52, y: h * 0.47, width: min(w * 0.25, 200), height: min(h * 0.62, 345),
            action: { store.openCloseUp(.studyExitDoor) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(LinearGradient(colors: [Color(red: 0.26, green: 0.15, blue: 0.08), Color(red: 0.15, green: 0.09, blue: 0.05)], startPoint: .top, endPoint: .bottom))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassMid, lineWidth: 2.5))
                VStack(spacing: 16) {
                    RoundedRectangle(cornerRadius: 6).strokeBorder(VaultTheme.brassDark, lineWidth: 1.5).frame(height: 92)
                    // Center brass escutcheon keyhole
                    ZStack {
                        Circle()
                            .fill(VaultTheme.brassPlateGradient)
                            .overlay(Circle().strokeBorder(s.studyGearsSolved ? VaultTheme.amberGlow : VaultTheme.brassMid, lineWidth: 2.5))
                            .frame(width: 52, height: 52)
                        Image(systemName: s.studyGearsSolved ? "key.fill" : "lock.fill")
                            .font(.system(size: 22))
                            .foregroundColor(s.studyGearsSolved ? VaultTheme.amberGlow : VaultTheme.brassMid)
                    }
                    RoundedRectangle(cornerRadius: 6).strokeBorder(VaultTheme.brassDark, lineWidth: 1.5).frame(height: 92)
                }
                .padding(16)

                // Steel deadbolts overlay when still barred
                if !s.studyGearsSolved {
                    VStack(spacing: 118) {
                        Capsule()
                            .fill(LinearGradient(colors: [.gray, Color(white: 0.25)], startPoint: .top, endPoint: .bottom))
                            .frame(height: 11)
                            .padding(.horizontal, -6)
                        Capsule()
                            .fill(LinearGradient(colors: [.gray, Color(white: 0.25)], startPoint: .top, endPoint: .bottom))
                            .frame(height: 11)
                            .padding(.horizontal, -6)
                    }
                }
            }
        }

        // 3. Crooked Portrait of Arthur Vance (Right)
        hotspot(
            label: LText("Vance's Portrait", "范斯肖像画"),
            solved: s.studyPlaqueMagnified,
            x: w * 0.81, y: h * 0.37, width: min(w * 0.19, 154), height: min(h * 0.34, 190),
            action: { store.openCloseUp(.studyPortrait) }
        ) {
            ZStack {
                if s.studyPortraitTilted {
                    // Exposed brass micro-plaque behind portrait
                    RoundedRectangle(cornerRadius: 8)
                        .fill(VaultTheme.brassPlateGradient)
                        .overlay(RoundedRectangle(cornerRadius: 8).strokeBorder(VaultTheme.brassBright, lineWidth: 2))
                        .overlay(
                            VStack(spacing: 4) {
                                Image(systemName: s.studyPlaqueMagnified ? "eye.fill" : "magnifyingglass")
                                    .foregroundColor(VaultTheme.amberGlow)
                                Text(s.studyPlaqueMagnified ? "03:45 · ☽☀♄" : "· · ·")
                                    .font(.system(size: 11, weight: .bold, design: .monospaced))
                                    .foregroundColor(VaultTheme.brassBright)
                            }
                        )
                        .padding(12)
                }
                // Gilded oil painting frame
                RoundedRectangle(cornerRadius: 10)
                    .fill(LinearGradient(colors: [Color(red: 0.17, green: 0.19, blue: 0.15), Color(red: 0.09, green: 0.08, blue: 0.07)], startPoint: .top, endPoint: .bottom))
                    .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.brassGradient, lineWidth: 6))
                    .overlay(
                        VStack(spacing: 6) {
                            Image(systemName: "person.crop.circle.fill")
                                .font(.system(size: 46))
                                .foregroundColor(VaultTheme.brassMid.opacity(0.75))
                            Text("A. VANCE · 1894")
                                .font(.system(size: 9, weight: .bold, design: .serif))
                                .foregroundColor(VaultTheme.brassBright)
                        }
                    )
                    .rotationEffect(.degrees(s.studyPortraitTilted ? -18 : -4))
                    .offset(x: s.studyPortraitTilted ? 26 : 0, y: s.studyPortraitTilted ? 12 : 0)
            }
        }
    }

    @ViewBuilder
    private func studyEastWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. Specimen Display Case (Upper Left)
        hotspot(
            label: LText("Moth Specimens", "大皇蛾标本匣"),
            solved: s.studyDeskUnlocked,
            x: w * 0.27, y: h * 0.30, width: min(w * 0.34, 270), height: min(h * 0.29, 155),
            action: { store.openCloseUp(.studySpecimens) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 10)
                    .fill(Color(red: 0.11, green: 0.14, blue: 0.11))
                    .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.brassGradient, lineWidth: 3))
                HStack(spacing: 10) {
                    ForEach(["I", "II", "III", "IV"], id: \.self) { num in
                        VStack(spacing: 6) {
                            Image(systemName: "ladybug.fill")
                                .font(.system(size: 22))
                                .foregroundColor(VaultTheme.amberGlow.opacity(0.85))
                            Text(num)
                                .font(.system(size: 11, weight: .bold, design: .serif))
                                .foregroundColor(VaultTheme.parchment)
                        }
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                        .background(RoundedRectangle(cornerRadius: 6).fill(Color.white.opacity(0.06)))
                    }
                }
                .padding(12)
            }
        }

        // 2. Vance's Journal & Amber Lamp on Workbench (Upper Right)
        hotspot(
            label: LText("Study Journal", "书房手札"),
            solved: s.journalEntries.contains(where: { $0.id == "study_note" }),
            x: w * 0.67, y: h * 0.45, width: min(w * 0.21, 168), height: min(h * 0.22, 120),
            action: { store.openCloseUp(.studyJournal) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 10)
                    .fill(VaultTheme.parchment)
                    .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.brassDark, lineWidth: 2))
                VStack(spacing: 4) {
                    Image(systemName: "book.fill")
                        .font(.system(size: 28))
                        .foregroundColor(VaultTheme.inkSepia)
                    Text(store.t("Vance's Notes", "范斯手记"))
                        .font(.system(size: 11, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.inkSepia)
                }
            }
        }

        // 3. Collectible Brass Loupe on Workbench (Right edge)
        if !s.studyLoupeTaken {
            hotspot(
                label: LText("Brass Loupe", "黄铜放大镜"),
                x: w * 0.85, y: h * 0.50, width: 92, height: 84,
                action: { store.pickupStudyLoupe() }
            ) {
                ZStack {
                    Circle()
                        .fill(RadialGradient(colors: [VaultTheme.amberGlow.opacity(0.35), .clear], center: .center, startRadius: 6, endRadius: 42))
                    ArtifactIconView(item: .loupe, size: 50)
                }
            }
        }

        // 4. Oak Workbench & 4-Digit Locked Drawer (Lower Center)
        hotspot(
            label: s.studyDeskUnlocked ? LText("Desk Drawer (Open)", "密码抽屉（已开）") : LText("Locked Desk Drawer", "四位密码抽屉"),
            solved: s.studyDeskLootTaken,
            x: w * 0.45, y: h * 0.67, width: min(w * 0.52, 420), height: min(h * 0.27, 145),
            action: { store.openCloseUp(.studyDeskDrawer) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 10)
                    .fill(LinearGradient(colors: [Color(red: 0.28, green: 0.16, blue: 0.09), Color(red: 0.16, green: 0.09, blue: 0.05)], startPoint: .top, endPoint: .bottom))
                    .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.brassMid, lineWidth: 2))
                VStack(spacing: 10) {
                    Rectangle().fill(VaultTheme.brassMid.opacity(0.6)).frame(height: 4)
                    HStack(spacing: 14) {
                        ForEach(0..<4, id: \.self) { idx in
                            Text("\(s.studyDeskDigits[idx])")
                                .font(.system(size: 18, weight: .bold, design: .monospaced))
                                .foregroundColor(s.studyDeskUnlocked ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                                .frame(width: 34, height: 40)
                                .background(RoundedRectangle(cornerRadius: 6).fill(VaultTheme.walnutDeep))
                                .overlay(RoundedRectangle(cornerRadius: 6).strokeBorder(VaultTheme.brassMid, lineWidth: 1.2))
                        }
                    }
                    Text(s.studyDeskUnlocked ? store.t("UNLOCKED", "已解锁") : store.t("4-DIGIT BRASS ROLLER", "四位黄铜滚轮锁"))
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(s.studyDeskUnlocked ? VaultTheme.solvedEmerald : VaultTheme.mutedBrassText)
                }
                .padding(14)
            }
        }
    }

    @ViewBuilder
    private func studySouthWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. Gilded Walnut Bookshelf (Left-Center)
        hotspot(
            label: LText("Chronicle Bookshelf", "烫金典籍书架"),
            solved: s.studyKeyBladeTaken,
            x: w * 0.31, y: h * 0.45, width: min(w * 0.38, 310), height: min(h * 0.56, 305),
            action: { store.openCloseUp(.studyBookshelf) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 12)
                    .fill(Color(red: 0.18, green: 0.10, blue: 0.06))
                    .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 12) {
                    // Secret upper niche
                    RoundedRectangle(cornerRadius: 6)
                        .fill(s.studyBookshelfSolved ? VaultTheme.amberGlow.opacity(0.22) : Color.black.opacity(0.45))
                        .overlay(
                            HStack(spacing: 6) {
                                Image(systemName: s.studyBookshelfSolved ? "lock.open.fill" : "lock.fill")
                                    .foregroundColor(s.studyBookshelfSolved ? VaultTheme.amberGlow : VaultTheme.brassDark)
                                Text(s.studyBookshelfSolved ? store.t("SECRET NICHE OPEN", "暗格已开") : store.t("SEALED COMPARTMENT", "隐藏暗格"))
                                    .font(.system(size: 10, weight: .bold, design: .monospaced))
                                    .foregroundColor(VaultTheme.creamText)
                            }
                        )
                        .frame(height: 46)

                    // 4 Emblem Leather Volumes
                    HStack(spacing: 10) {
                        let bookStyles: [(Color, String)] = [
                            (Color(red: 0.12, green: 0.36, blue: 0.24), "leaf.fill"),
                            (Color(red: 0.48, green: 0.14, blue: 0.15), "gearshape.fill"),
                            (Color(red: 0.62, green: 0.42, blue: 0.12), "sun.max.fill"),
                            (Color(red: 0.15, green: 0.24, blue: 0.48), "star.fill")
                        ]
                        ForEach(0..<4, id: \.self) { i in
                            let pressed = s.studyBookProgress.contains(i) || s.studyBookshelfSolved
                            RoundedRectangle(cornerRadius: 5)
                                .fill(bookStyles[i].0)
                                .overlay(RoundedRectangle(cornerRadius: 5).strokeBorder(VaultTheme.brassBright.opacity(0.75), lineWidth: 1.5))
                                .overlay(
                                    Image(systemName: bookStyles[i].1)
                                        .font(.system(size: 18))
                                        .foregroundColor(VaultTheme.brassBright)
                                )
                                .offset(y: pressed ? 10 : 0)
                        }
                    }
                    .frame(height: 155)
                }
                .padding(16)
            }
        }

        // 2. Antique Brass Gramophone on Side Table (Right)
        hotspot(
            label: LText("Brass Gramophone", "黄铜留声机"),
            solved: s.studyGramophonePlayed,
            x: w * 0.75, y: h * 0.50, width: min(w * 0.26, 210), height: min(h * 0.46, 250),
            action: { store.openCloseUp(.studyGramophone) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(VaultTheme.walnutMid.opacity(0.85))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassMid, lineWidth: 2))
                VStack(spacing: 12) {
                    // Horn illustration
                    ZStack {
                        Circle()
                            .fill(RadialGradient(colors: [VaultTheme.brassBright, VaultTheme.brassDark], center: .center, startRadius: 4, endRadius: 44))
                            .frame(width: 78, height: 78)
                        Image(systemName: s.studyGramophonePlayed ? "music.note.list" : "speaker.wave.2.fill")
                            .font(.system(size: 28))
                            .foregroundColor(VaultTheme.walnutDeep)
                    }
                    RoundedRectangle(cornerRadius: 6)
                        .fill(Color(red: 0.25, green: 0.14, blue: 0.08))
                        .overlay(RoundedRectangle(cornerRadius: 6).strokeBorder(VaultTheme.brassMid, lineWidth: 1.5))
                        .frame(width: 112, height: 48)
                        .overlay(
                            HStack(spacing: 6) {
                                Image(systemName: s.studyCrankAttached ? "checkmark.circle.fill" : "exclamationmark.triangle")
                                    .foregroundColor(s.studyCrankAttached ? VaultTheme.solvedEmerald : VaultTheme.amberGlow)
                                Text(s.studyCrankAttached ? store.t("Ready", "就绪") : store.t("No Crank", "缺摇柄"))
                                    .font(.system(size: 11, weight: .semibold, design: .serif))
                                    .foregroundColor(VaultTheme.creamText)
                            }
                        )
                }
                .padding(16)
            }
        }
    }

    @ViewBuilder
    private func studyWestWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. Coupled 3-Gear Brass Wall Mechanism (Left)
        hotspot(
            label: LText("Coupled Gear Wall", "联动齿轮墙"),
            solved: s.studyGearsSolved,
            x: w * 0.30, y: h * 0.44, width: min(w * 0.34, 275), height: min(h * 0.46, 250),
            action: { store.openCloseUp(.studyGearWall) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(Color(red: 0.11, green: 0.09, blue: 0.08))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                HStack(spacing: 14) {
                    ForEach(0..<3, id: \.self) { i in
                        let installed = (i != 1) || s.studyGearInserted
                        ZStack {
                            Image(systemName: installed ? "gearshape.fill" : "circle.dashed")
                                .font(.system(size: 46))
                                .foregroundColor(installed ? (s.studyGearsSolved ? VaultTheme.solvedEmerald : VaultTheme.brassBright) : VaultTheme.brassDark)
                                .rotationEffect(.degrees(Double(s.studyGearAngles[i]) * 90.0))
                            if installed {
                                Image(systemName: "arrow.up")
                                    .font(.system(size: 14, weight: .black))
                                    .foregroundColor(VaultTheme.walnutDeep)
                                    .rotationEffect(.degrees(Double(s.studyGearAngles[i]) * 90.0))
                            }
                        }
                    }
                }
            }
        }

        // 2. Astronomical Brass Safe (Right Alcove)
        hotspot(
            label: LText("Astronomical Safe", "星象密码箱"),
            solved: s.studyWeightTaken,
            x: w * 0.74, y: h * 0.56, width: min(w * 0.28, 225), height: min(h * 0.38, 210),
            action: { store.openCloseUp(.studySafe) }
        ) {
            let syms = ["☽", "☀", "★", "♄", "☄"]
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(LinearGradient(colors: [Color(red: 0.16, green: 0.18, blue: 0.17), Color(red: 0.08, green: 0.10, blue: 0.10)], startPoint: .top, endPoint: .bottom))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 3))
                VStack(spacing: 12) {
                    HStack(spacing: 8) {
                        ForEach(0..<3, id: \.self) { i in
                            Text(syms[s.studySafeDials[i]])
                                .font(.system(size: 22))
                                .foregroundColor(s.studySafeUnlocked ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                                .frame(width: 44, height: 44)
                                .background(Circle().fill(VaultTheme.walnutDeep))
                                .overlay(Circle().strokeBorder(VaultTheme.brassMid, lineWidth: 1.5))
                        }
                    }
                    Text(s.studySafeUnlocked ? store.t("SAFE OPEN", "已开启") : store.t("3-SYMBOL DIAL", "三环星象锁"))
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(VaultTheme.mutedBrassText)
                }
            }
        }
    }

    // MARK: - CHAPTER II: THE BOTANICAL CONSERVATORY (4 WALLS)

    @ViewBuilder
    private func consNorthWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. Stained-Glass Blossom Transom (Top Center)
        hotspot(
            label: LText("Blossom Transom", "彩绘玻璃花窗"),
            solved: s.consTerrariumUnlocked,
            x: w * 0.50, y: h * 0.18, width: min(w * 0.56, 440), height: min(h * 0.20, 112),
            action: { store.openCloseUp(.consTransom) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 18)
                    .fill(LinearGradient(colors: [Color(red: 0.10, green: 0.26, blue: 0.22), Color(red: 0.07, green: 0.15, blue: 0.16)], startPoint: .top, endPoint: .bottom))
                    .overlay(RoundedRectangle(cornerRadius: 18).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                HStack(spacing: 18) {
                    ForEach([5, 3, 6, 4], id: \.self) { count in
                        BlossomEmblemMini(petals: count, size: 42)
                    }
                }
            }
        }

        // 2. Wrought-Iron Conservatory Gate (Center)
        hotspot(
            label: s.consBoilerSolved ? LText("Iron Gate (Hydraulics Open)", "铁艺大门（液压已开）") : LText("Conservatory Gate", "温室铁艺大门"),
            solved: s.escaped,
            x: w * 0.45, y: h * 0.55, width: min(w * 0.28, 225), height: min(h * 0.44, 245),
            action: { store.openCloseUp(.consExitGate) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 16)
                    .fill(Color(red: 0.08, green: 0.15, blue: 0.12))
                    .overlay(RoundedRectangle(cornerRadius: 16).strokeBorder(VaultTheme.brassGradient, lineWidth: 3))
                HStack(spacing: 16) {
                    ForEach(0..<5, id: \.self) { _ in
                        Rectangle().fill(VaultTheme.brassDark.opacity(0.6)).frame(width: 4)
                    }
                }
                .padding(.vertical, 12)
                Circle()
                    .fill(VaultTheme.walnutDeep)
                    .overlay(Circle().strokeBorder(s.consBoilerSolved ? VaultTheme.amberGlow : VaultTheme.brassMid, lineWidth: 3))
                    .frame(width: 66, height: 66)
                    .overlay(
                        Image(systemName: s.consBoilerSolved ? "sun.max.fill" : "lock.fill")
                            .font(.system(size: 26))
                            .foregroundColor(s.consBoilerSolved ? VaultTheme.amberGlow : VaultTheme.brassMid)
                    )
            }
        }

        // 3. Hanging Brass Birdcage (Right)
        hotspot(
            label: LText("Brass Birdcage", "悬吊黄铜鸟笼"),
            solved: s.consMedallionRightTaken,
            x: w * 0.80, y: h * 0.47, width: min(w * 0.20, 155), height: min(h * 0.36, 195),
            action: { store.openCloseUp(.consBirdcage) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 48)
                    .fill(Color.black.opacity(0.32))
                    .overlay(RoundedRectangle(cornerRadius: 48).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 8) {
                    Image(systemName: s.consPrismSolved ? "lock.open.fill" : "lock.fill")
                        .font(.system(size: 22))
                        .foregroundColor(s.consPrismSolved ? VaultTheme.solvedEmerald : VaultTheme.brassMid)
                    if !s.consMedallionRightTaken {
                        ArtifactIconView(item: .medallionRight, size: 36)
                    } else {
                        Text(store.t("Empty", "已空"))
                            .font(.system(size: 11, design: .serif))
                            .foregroundColor(VaultTheme.mutedBrassText)
                    }
                }
            }
        }
    }

    @ViewBuilder
    private func consEastWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. Apothecary Brass Balance Scale (Left)
        hotspot(
            label: LText("Apothecary Balance", "药剂精密天平"),
            solved: s.consWrenchTaken,
            x: w * 0.32, y: h * 0.48, width: min(w * 0.34, 275), height: min(h * 0.44, 240),
            action: { store.openCloseUp(.consScale) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(Color(red: 0.12, green: 0.16, blue: 0.13))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 10) {
                    Image(systemName: "scalemass.fill")
                        .font(.system(size: 48))
                        .foregroundColor(s.consScaleSolved ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                    let total = s.consScalePlacedWeights.reduce(0, +)
                    Text("11g  ⇄  \(total)g")
                        .font(.system(size: 14, weight: .bold, design: .monospaced))
                        .foregroundColor(s.consScaleSolved ? VaultTheme.solvedEmerald : VaultTheme.creamText)
                }
            }
        }

        // 2. Pressed Botanist's Folio (Right)
        hotspot(
            label: LText("Botanist's Folio", "植物压花手稿"),
            solved: s.journalEntries.contains(where: { $0.id == "cons_folio" }),
            x: w * 0.72, y: h * 0.42, width: min(w * 0.24, 190), height: min(h * 0.28, 150),
            action: { store.openCloseUp(.consFolio) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 10)
                    .fill(VaultTheme.parchment)
                    .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.brassMid, lineWidth: 2))
                VStack(spacing: 6) {
                    Image(systemName: "leaf.circle.fill")
                        .font(.system(size: 32))
                        .foregroundColor(Color(red: 0.18, green: 0.46, blue: 0.28))
                    Text(store.t("65 PSI · 11g", "65 PSI · 11g"))
                        .font(.system(size: 11, weight: .bold, design: .monospaced))
                        .foregroundColor(VaultTheme.inkSepia)
                }
            }
        }

        // 3. Collectible 3g Brass Weight (Lower Right)
        if !s.consWeight3Taken {
            hotspot(
                label: LText("3g Weight", "3克砝码"),
                x: w * 0.76, y: h * 0.67, width: 92, height: 82,
                action: { store.pickupConsWeight3() }
            ) {
                ArtifactIconView(item: .weight3g, size: 50)
            }
        }
    }

    @ViewBuilder
    private func consSouthWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. Sunbeam Prism Table (Left-Center)
        hotspot(
            label: LText("Sunbeam Prism Table", "日光棱镜台"),
            solved: s.consPrismSolved,
            x: w * 0.34, y: h * 0.50, width: min(w * 0.38, 305), height: min(h * 0.44, 240),
            action: { store.openCloseUp(.consPrismTable) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(Color(red: 0.08, green: 0.14, blue: 0.12))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 10) {
                    HStack(spacing: 16) {
                        Image(systemName: "sun.max.fill").foregroundColor(VaultTheme.amberGlow).font(.system(size: 26))
                        Image(systemName: "arrow.right").foregroundColor(VaultTheme.brassBright)
                        Image(systemName: s.consPrismInserted ? "diamond.fill" : "diamond")
                            .foregroundColor(s.consPrismInserted ? Color.cyan : VaultTheme.mutedBrassText)
                            .font(.system(size: 26))
                        Image(systemName: "arrow.right").foregroundColor(VaultTheme.brassBright)
                        Image(systemName: "rhombus.fill")
                            .foregroundColor(s.consPrismSolved ? Color.red : VaultTheme.crimsonSeal.opacity(0.6))
                            .font(.system(size: 26))
                    }
                    Text(s.consPrismSolved ? store.t("RUBY CHARGED", "红宝石已充能") : store.t("OPTICAL MIRROR BENCH", "光学折射镜台"))
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(s.consPrismSolved ? VaultTheme.solvedEmerald : VaultTheme.mutedBrassText)
                }
            }
        }

        // 2. Locked Glass Terrarium (Right)
        hotspot(
            label: LText("Glass Terrarium", "玻璃生态箱"),
            solved: s.consTerrariumLootTaken,
            x: w * 0.76, y: h * 0.50, width: min(w * 0.27, 218), height: min(h * 0.44, 238),
            action: { store.openCloseUp(.consTerrarium) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(LinearGradient(colors: [Color(red: 0.13, green: 0.30, blue: 0.22).opacity(0.85), Color(red: 0.07, green: 0.16, blue: 0.12)], startPoint: .top, endPoint: .bottom))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 10) {
                    Image(systemName: "camera.macro")
                        .font(.system(size: 38))
                        .foregroundColor(VaultTheme.solvedEmerald)
                    HStack(spacing: 6) {
                        ForEach(0..<4, id: \.self) { i in
                            Text("\(s.consTerrariumDigits[i])")
                                .font(.system(size: 14, weight: .bold, design: .monospaced))
                                .foregroundColor(VaultTheme.brassBright)
                                .frame(width: 24, height: 28)
                                .background(RoundedRectangle(cornerRadius: 4).fill(VaultTheme.walnutDeep))
                        }
                    }
                }
            }
        }
    }

    @ViewBuilder
    private func consWestWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. Victorian Brass Steam Boiler (Center-Left)
        hotspot(
            label: LText("Steam Pressure Boiler", "蒸汽压力炉"),
            solved: s.consBoilerSolved,
            x: w * 0.38, y: h * 0.48, width: min(w * 0.42, 340), height: min(h * 0.52, 285),
            action: { store.openCloseUp(.consBoiler) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 18)
                    .fill(LinearGradient(colors: [Color(red: 0.32, green: 0.20, blue: 0.12), Color(red: 0.16, green: 0.10, blue: 0.07)], startPoint: .leading, endPoint: .trailing))
                    .overlay(RoundedRectangle(cornerRadius: 18).strokeBorder(VaultTheme.brassGradient, lineWidth: 3))
                VStack(spacing: 14) {
                    ZStack {
                        Circle()
                            .fill(VaultTheme.parchment)
                            .overlay(Circle().strokeBorder(VaultTheme.brassMid, lineWidth: 4))
                            .frame(width: 82, height: 82)
                        VStack(spacing: 2) {
                            Text("\(store.currentBoilerPSI)")
                                .font(.system(size: 22, weight: .black, design: .monospaced))
                                .foregroundColor(store.currentBoilerPSI == 65 ? VaultTheme.solvedEmerald : VaultTheme.inkSepia)
                            Text("PSI")
                                .font(.system(size: 10, weight: .bold, design: .monospaced))
                                .foregroundColor(VaultTheme.inkSepia.opacity(0.7))
                        }
                    }
                    HStack(spacing: 12) {
                        ForEach(0..<4, id: \.self) { i in
                            Circle()
                                .fill(s.consValvesOpen[i] ? VaultTheme.solvedEmerald : VaultTheme.crimsonSeal)
                                .frame(width: 24, height: 24)
                                .overlay(Circle().strokeBorder(VaultTheme.brassBright, lineWidth: 2))
                        }
                    }
                }
            }
        }

        // 2. Potting Shelf with hidden 8g Brass Weight (Right)
        if !s.consWeight8Taken {
            hotspot(
                label: LText("8g Weight", "8克砝码"),
                x: w * 0.78, y: h * 0.62, width: 106, height: 92,
                action: { store.pickupConsWeight8() }
            ) {
                ZStack {
                    RoundedRectangle(cornerRadius: 12)
                        .fill(VaultTheme.walnutMid.opacity(0.85))
                        .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(VaultTheme.brassMid, lineWidth: 1.5))
                    ArtifactIconView(item: .weight8g, size: 52)
                }
            }
        }
    }

    // MARK: - CHAPTER III: THE CELESTIAL OBSERVATORY (4 WALLS)

    @ViewBuilder
    private func obsNorthWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. Indigo Enamel Star Chart (Top Left)
        hotspot(
            label: LText("Enamel Star Chart", "靛蓝珐琅星图"),
            solved: s.obsDiscSolved,
            x: w * 0.25, y: h * 0.36, width: min(w * 0.30, 240), height: min(h * 0.34, 185),
            action: { store.openCloseUp(.obsStarChart) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 12)
                    .fill(VaultTheme.indigoNight)
                    .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 8) {
                    Image(systemName: "sparkles")
                        .font(.system(size: 30))
                        .foregroundColor(VaultTheme.amberGlow)
                    Text("★ XII · ☽ IV · ☀ VIII")
                        .font(.system(size: 12, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.brassBright)
                }
            }
        }

        // 2. Grand Starlight Vault Hatch (Center-Right)
        hotspot(
            label: s.obsConduitsSolved ? LText("Starlight Vault (Powered)", "星光秘库（已通电）") : LText("Starlight Vault", "星光秘库巨门"),
            solved: s.escaped,
            x: w * 0.67, y: h * 0.48, width: min(w * 0.34, 270), height: min(h * 0.56, 290),
            action: { store.openCloseUp(.obsExitVault) }
        ) {
            ZStack {
                Circle()
                    .fill(
                        RadialGradient(
                            colors: [
                                s.obsConduitsSolved ? Color(red: 0.16, green: 0.28, blue: 0.48) : Color(red: 0.10, green: 0.12, blue: 0.18),
                                Color(red: 0.05, green: 0.06, blue: 0.11)
                            ],
                            center: .center,
                            startRadius: 10,
                            endRadius: 130
                        )
                    )
                    .overlay(Circle().strokeBorder(VaultTheme.brassGradient, lineWidth: 6))
                Circle()
                    .strokeBorder(s.obsConduitsSolved ? Color.cyan : VaultTheme.brassDark, style: StrokeStyle(lineWidth: 2, dash: [6, 5]))
                    .padding(24)
                VStack(spacing: 6) {
                    Image(systemName: s.obsConduitsSolved ? "star.circle.fill" : "lock.shield.fill")
                        .font(.system(size: 40))
                        .foregroundColor(s.obsConduitsSolved ? VaultTheme.amberGlow : VaultTheme.brassMid)
                    Text(s.obsConduitsSolved ? store.t("POWER ONLINE", "能量就绪") : store.t("SEALED VAULT", "能源未接通"))
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(s.obsConduitsSolved ? Color.cyan : VaultTheme.mutedBrassText)
                }
            }
        }
    }

    @ViewBuilder
    private func obsEastWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. Brass Refracting Telescope (Left)
        hotspot(
            label: LText("Brass Telescope", "黄铜折射望远镜"),
            solved: s.obsTelescopeUnlocked,
            x: w * 0.25, y: h * 0.43, width: min(w * 0.28, 225), height: min(h * 0.44, 240),
            action: { store.openCloseUp(.obsTelescope) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(VaultTheme.indigoNight.opacity(0.9))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 10) {
                    Image(systemName: "binoculars.fill")
                        .font(.system(size: 42))
                        .foregroundColor(s.obsTelescopeUnlocked ? Color.cyan : VaultTheme.brassBright)
                    Text(s.obsTelescopeUnlocked ? store.t("EYEPIECE OPEN", "目镜已开") : store.t("CAP LOCKED", "目镜已上锁"))
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(s.obsTelescopeUnlocked ? Color.cyan : VaultTheme.mutedBrassText)
                }
            }
        }

        // 2. Concentric Astrolabe Cipher Disc (Center-Right)
        hotspot(
            label: LText("Astrolabe Cipher Disc", "同心星盘密码盘"),
            solved: s.obsAstrolabeCoreTaken,
            x: w * 0.62, y: h * 0.44, width: min(w * 0.26, 205), height: min(h * 0.40, 210),
            action: { store.openCloseUp(.obsCipherDisc) }
        ) {
            ZStack {
                Circle()
                    .fill(VaultTheme.walnutMid)
                    .overlay(Circle().strokeBorder(VaultTheme.brassGradient, lineWidth: 4))
                Circle()
                    .strokeBorder(VaultTheme.brassBright.opacity(0.65), lineWidth: 2)
                    .padding(18)
                Circle()
                    .strokeBorder(Color.cyan.opacity(s.obsDiscSolved ? 0.9 : 0.35), lineWidth: 2)
                    .padding(38)
                Image(systemName: s.obsDiscSolved ? "sparkles" : "sun.and.horizon.fill")
                    .font(.system(size: 26))
                    .foregroundColor(s.obsDiscSolved ? Color.cyan : VaultTheme.brassBright)
            }
        }

        // 3. Vance's Final Letter & Eyepiece Key (Far Right)
        hotspot(
            label: LText("Final Letter", "范斯书信"),
            solved: s.journalEntries.contains(where: { $0.id == "obs_letter" }),
            x: w * 0.85, y: h * 0.36, width: 112, height: 100,
            action: { store.openCloseUp(.obsLetter) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 8)
                    .fill(VaultTheme.parchment)
                    .overlay(RoundedRectangle(cornerRadius: 8).strokeBorder(VaultTheme.brassDark, lineWidth: 2))
                Image(systemName: "envelope.open.fill")
                    .font(.system(size: 28))
                    .foregroundColor(VaultTheme.inkSepia)
            }
        }

        if !s.obsLensKeyTaken {
            hotspot(
                label: LText("Eyepiece Key", "目镜解锁匙"),
                x: w * 0.85, y: h * 0.63, width: 96, height: 84,
                action: { store.pickupObsLensKey() }
            ) {
                ArtifactIconView(item: .lensKey, size: 48)
            }
        }
    }

    @ViewBuilder
    private func obsSouthWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session

        // 1. 5-Pipe Brass Astro-Organ (Left)
        hotspot(
            label: LText("5-Pipe Astro-Organ", "五管星辰风琴"),
            solved: s.obsSaturnRingTaken,
            x: w * 0.31, y: h * 0.46, width: min(w * 0.36, 290), height: min(h * 0.52, 280),
            action: { store.openCloseUp(.obsOrgan) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(Color(red: 0.12, green: 0.09, blue: 0.15))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                HStack(alignment: .bottom, spacing: 12) {
                    let heights: [CGFloat] = [125, 102, 146, 92, 118]
                    let labels = ["I", "II", "III", "IV", "V"]
                    ForEach(0..<5, id: \.self) { i in
                        VStack(spacing: 4) {
                            Capsule()
                                .fill(VaultTheme.brassGradient)
                                .frame(width: 24, height: heights[i])
                            Text(labels[i])
                                .font(.system(size: 10, weight: .bold, design: .serif))
                                .foregroundColor(VaultTheme.brassBright)
                        }
                    }
                }
                .padding(.bottom, 16)
            }
        }

        // 2. Coordinate Instrument Cabinet (Right)
        hotspot(
            label: LText("Instrument Cabinet", "星历器械柜"),
            solved: s.obsCabinetLootTaken,
            x: w * 0.74, y: h * 0.49, width: min(w * 0.29, 232), height: min(h * 0.46, 250),
            action: { store.openCloseUp(.obsCabinet) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(VaultTheme.walnutMid)
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 12) {
                    Image(systemName: s.obsCabinetUnlocked ? "lock.open.fill" : "dial.medium.fill")
                        .font(.system(size: 34))
                        .foregroundColor(s.obsCabinetUnlocked ? VaultTheme.solvedEmerald : VaultTheme.brassBright)
                    HStack(spacing: 6) {
                        ForEach(0..<4, id: \.self) { i in
                            Text("\(s.obsCabinetDigits[i])")
                                .font(.system(size: 15, weight: .bold, design: .monospaced))
                                .foregroundColor(VaultTheme.brassBright)
                                .frame(width: 28, height: 32)
                                .background(RoundedRectangle(cornerRadius: 5).fill(VaultTheme.walnutDeep))
                        }
                    }
                }
            }
        }
    }

    @ViewBuilder
    private func obsWestWall(w: CGFloat, h: CGFloat) -> some View {
        let s = store.session
        let energized = store.computeEnergizedConduits()

        // 1. 3x3 Celestial Conduit Matrix (Left)
        hotspot(
            label: LText("Conduit Matrix", "天穹导能矩阵"),
            solved: energized.reachesOutput,
            x: w * 0.31, y: h * 0.48, width: min(w * 0.36, 290), height: min(h * 0.48, 260),
            action: { store.openCloseUp(.obsConduitMatrix) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(Color(red: 0.07, green: 0.09, blue: 0.15))
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 10) {
                    LazyVGrid(columns: Array(repeating: GridItem(.fixed(34), spacing: 6), count: 3), spacing: 6) {
                        ForEach(0..<9, id: \.self) { i in
                            RoundedRectangle(cornerRadius: 5)
                                .fill(energized.energized.contains(i) ? VaultTheme.amberGlow.opacity(0.35) : VaultTheme.walnutDeep)
                                .overlay(RoundedRectangle(cornerRadius: 5).strokeBorder(energized.energized.contains(i) ? VaultTheme.amberGlow : VaultTheme.brassDark, lineWidth: 1.5))
                                .frame(height: 34)
                        }
                    }
                    Text(s.obsFuseInserted ? store.t("FUSE ACTIVE", "导能管已通电") : store.t("FUSE MISSING", "缺直流导能管"))
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(s.obsFuseInserted ? VaultTheme.amberGlow : VaultTheme.mutedBrassText)
                }
            }
        }

        // 2. Celestial Orrery Pedestal (Right)
        hotspot(
            label: LText("Celestial Orrery", "机械天球仪"),
            solved: s.obsConduitsSolved,
            x: w * 0.74, y: h * 0.49, width: min(w * 0.28, 225), height: min(h * 0.48, 260),
            action: { store.openCloseUp(.obsOrrery) }
        ) {
            ZStack {
                RoundedRectangle(cornerRadius: 14)
                    .fill(VaultTheme.indigoNight)
                    .overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(VaultTheme.brassGradient, lineWidth: 2.5))
                VStack(spacing: 10) {
                    ZStack {
                        Circle()
                            .strokeBorder(s.obsSaturnRingPlaced ? VaultTheme.amberGlow : VaultTheme.brassDark, style: StrokeStyle(lineWidth: 2.5, dash: s.obsSaturnRingPlaced ? [] : [5, 5]))
                            .frame(width: 96, height: 96)
                        Circle()
                            .fill(RadialGradient(colors: [VaultTheme.amberGlow, VaultTheme.brassMid], center: .center, startRadius: 4, endRadius: 24))
                            .frame(width: 34, height: 34)
                    }
                    Text(s.obsConduitsSolved ? store.t("ORRERY ALIGNED", "天球仪已激活") : (s.obsSaturnRingPlaced ? store.t("RING MOUNTED", "土星环已装入") : store.t("RING MISSING", "缺黄铜土星环")))
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(s.obsConduitsSolved ? Color.cyan : VaultTheme.mutedBrassText)
                }
            }
        }
    }
}

/// Decorative stained-glass blossom rendered with exact petal count (used in Chapter II Transom).
struct BlossomEmblemMini: View {
    let petals: Int
    var size: CGFloat = 56

    var body: some View {
        ZStack {
            ForEach(0..<petals, id: \.self) { i in
                Capsule()
                    .fill(
                        LinearGradient(
                            colors: [VaultTheme.amberGlow.opacity(0.92), Color(red: 0.88, green: 0.44, blue: 0.28)],
                            startPoint: .top,
                            endPoint: .bottom
                        )
                    )
                    .overlay(Capsule().strokeBorder(VaultTheme.walnutDeep.opacity(0.65), lineWidth: 1))
                    .frame(width: size * 0.24, height: size * 0.44)
                    .offset(y: -size * 0.26)
                    .rotationEffect(.degrees(Double(i) * (360.0 / Double(petals))))
            }
            Circle()
                .fill(VaultTheme.brassBright)
                .overlay(Circle().strokeBorder(VaultTheme.walnutDeep, lineWidth: 1.2))
                .frame(width: size * 0.26, height: size * 0.26)
        }
        .frame(width: size, height: size)
    }
}
