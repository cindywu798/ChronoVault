import SwiftUI

struct TitleScreenView: View {
    @EnvironmentObject var store: EscapeStore
    @State private var slowSpin: Bool = false
    @State private var glowPulse: Bool = false

    var body: some View {
        GeometryReader { geo in
            let isWide = geo.size.width > 740
            ZStack {
                // Deep Victorian walnut & emerald atmosphere
                LinearGradient(
                    colors: [
                        Color(red: 0.06, green: 0.045, blue: 0.035),
                        Color(red: 0.13, green: 0.09, blue: 0.06),
                        Color(red: 0.05, green: 0.08, blue: 0.07)
                    ],
                    startPoint: .topLeading,
                    endPoint: .bottomTrailing
                )
                .ignoresSafeArea()

                // Ambient rotating brass astrolabe watermark
                ZStack {
                    Circle()
                        .strokeBorder(VaultTheme.brassMid.opacity(0.18), style: StrokeStyle(lineWidth: 2, dash: [8, 6]))
                        .frame(width: min(geo.size.width, geo.size.height) * 0.86)
                        .rotationEffect(.degrees(slowSpin ? 360 : 0))
                    Circle()
                        .strokeBorder(VaultTheme.brassBright.opacity(0.14), lineWidth: 1.5)
                        .frame(width: min(geo.size.width, geo.size.height) * 0.64)
                        .rotationEffect(.degrees(slowSpin ? -360 : 0))
                }
                .allowsHitTesting(false)

                VStack(spacing: 0) {
                    // Top bar with EN / 中文 toggle
                    HStack {
                        HStack(spacing: 8) {
                            Image(systemName: "clock.badge.checkmark")
                                .foregroundColor(VaultTheme.brassBright)
                            Text("EST. 1894 · OBSERVATORY HILL")
                                .font(.system(size: 11, weight: .bold, design: .monospaced))
                                .foregroundColor(VaultTheme.mutedBrassText)
                        }
                        Spacer()
                        Button {
                            store.toggleLanguage()
                        } label: {
                            HStack(spacing: 6) {
                                Image(systemName: "globe")
                                Text(store.language == .en ? "EN / 中文" : "中文 / EN")
                            }
                            .font(.system(size: 13, weight: .semibold, design: .serif))
                            .foregroundColor(VaultTheme.brassBright)
                            .padding(.horizontal, 14)
                            .padding(.vertical, 7)
                            .background(Capsule().fill(VaultTheme.walnutMid))
                            .overlay(Capsule().strokeBorder(VaultTheme.brassMid.opacity(0.7), lineWidth: 1.2))
                        }
                    }
                    .padding(.horizontal, 28)
                    .padding(.top, 20)

                    Spacer()

                    if isWide {
                        HStack(spacing: 48) {
                            vaultCrestEmblem(size: 260)
                            titleCopyAndActions(alignment: .leading)
                                .frame(maxWidth: 460)
                        }
                        .padding(.horizontal, 40)
                    } else {
                        VStack(spacing: 28) {
                            vaultCrestEmblem(size: 190)
                            titleCopyAndActions(alignment: .center)
                                .padding(.horizontal, 28)
                        }
                    }

                    Spacer()

                    // Footer feature highlights
                    HStack(spacing: 24) {
                        featureTag(icon: "door.left.hand.open", text: LText("100 Vaults · 30 Venues", "100 门机关 · 30 场景"))
                        featureTag(icon: "cube.transparent", text: LText("3 Estate Chapters", "3 大庄园剧情章"))
                        featureTag(icon: "pencil.and.outline", text: LText("Apple Pencil Notebook", "手写线索草稿本"))
                    }
                    .padding(.bottom, 24)
                }
            }
            .onAppear {
                withAnimation(.linear(duration: 70).repeatForever(autoreverses: false)) {
                    slowSpin = true
                }
                withAnimation(.easeInOut(duration: 2.6).repeatForever(autoreverses: true)) {
                    glowPulse = true
                }
            }
        }
    }

    private func vaultCrestEmblem(size: CGFloat) -> some View {
        ZStack {
            Circle()
                .fill(
                    RadialGradient(
                        colors: [VaultTheme.amberGlow.opacity(glowPulse ? 0.36 : 0.18), Color.clear],
                        center: .center,
                        startRadius: 10,
                        endRadius: size * 0.62
                    )
                )
                .frame(width: size * 1.15, height: size * 1.15)

            Circle()
                .fill(VaultTheme.brassPlateGradient)
                .overlay(Circle().strokeBorder(VaultTheme.brassGradient, lineWidth: 5))
                .frame(width: size, height: size)

            Circle()
                .strokeBorder(VaultTheme.brassBright.opacity(0.55), style: StrokeStyle(lineWidth: 2, dash: [4, 4]))
                .frame(width: size * 0.80, height: size * 0.80)
                .rotationEffect(.degrees(slowSpin ? 360 : 0))

            Image(systemName: "gearshape.2.fill")
                .font(.system(size: size * 0.42))
                .foregroundColor(VaultTheme.brassDark.opacity(0.55))

            Circle()
                .fill(VaultTheme.walnutDeep)
                .overlay(Circle().strokeBorder(VaultTheme.brassBright, lineWidth: 2.5))
                .frame(width: size * 0.38, height: size * 0.38)

            Image(systemName: "key.fill")
                .font(.system(size: size * 0.18, weight: .bold))
                .foregroundStyle(VaultTheme.brassGradient)
                .shadow(color: VaultTheme.amberGlow.opacity(0.8), radius: 8)
        }
    }

    private func titleCopyAndActions(alignment: HorizontalAlignment) -> some View {
        VStack(alignment: alignment, spacing: 18) {
            Text(store.t("VICTORIAN ESCAPE MYSTERY", "维多利亚机械密室逃脱"))
                .font(.system(size: 12, weight: .bold, design: .monospaced))
                .tracking(2.5)
                .foregroundColor(VaultTheme.brassBright)

            Text(store.t("ChronoVault", "时计秘室 · ChronoVault"))
                .font(.system(size: 46, weight: .bold, design: .serif))
                .foregroundStyle(
                    LinearGradient(
                        colors: [VaultTheme.creamText, VaultTheme.brassBright],
                        startPoint: .top,
                        endPoint: .bottom
                    )
                )

            Text(store.t("3 Estate Chapters + 100 Vaults Mode", "3 大庄园剧情章 + 100 门机关逃脱"))
                .font(.system(size: 20, weight: .medium, design: .serif))
                .italic()
                .foregroundColor(VaultTheme.mutedBrassText)

            Text(store.t(
                "Explore 4 panoramic walls across the Vance Estate, or conquer 100 escalating Prison-Break Vaults across 30 distinct dark-mystery rooms and 13 tactile adult mechanics.",
                "既可环视四面墙体探索范斯庄园三部曲，也可挑战全新「百门机关密室」：30 套独立暗黑场景、13 种硬核成人机关、五大递进难度！"
            ))
            .font(.system(size: 15, design: .serif))
            .foregroundColor(VaultTheme.creamText.opacity(0.84))
            .multilineTextAlignment(alignment == .leading ? .leading : .center)
            .lineSpacing(5)

            HStack(spacing: 12) {
                Button {
                    store.route = .vaultsMap
                    HapticsManager.shared.brassTap()
                    SoundManager.shared.playBrassClick()
                } label: {
                    HStack(spacing: 8) {
                        Image(systemName: "door.left.hand.open")
                        Text(store.t("100 Vaults Mode", "百门机关密室"))
                    }
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                }
                .buttonStyle(BrassActionButtonStyle(prominent: true))

                Button {
                    store.route = .chapters
                    HapticsManager.shared.brassTap()
                    SoundManager.shared.playBrassClick()
                } label: {
                    HStack(spacing: 6) {
                        Image(systemName: "building.columns.fill")
                        Text(store.t("Estate Chapters", "庄园剧情篇"))
                    }
                    .padding(.horizontal, 6)
                    .padding(.vertical, 4)
                }
                .buttonStyle(BrassActionButtonStyle(prominent: false))
            }
            .padding(.top, 6)
        }
    }

    private func featureTag(icon: String, text: LText) -> some View {
        HStack(spacing: 6) {
            Image(systemName: icon)
                .font(.system(size: 12))
                .foregroundColor(VaultTheme.brassMid)
            Text(store.t(text))
                .font(.system(size: 12, design: .serif))
                .foregroundColor(VaultTheme.mutedBrassText)
        }
    }
}

// MARK: - Estate Archive Chapter Select

struct ChapterSelectView: View {
    @EnvironmentObject var store: EscapeStore

    var body: some View {
        GeometryReader { geo in
            let isWide = geo.size.width > 820
            ZStack {
                LinearGradient(
                    colors: [VaultTheme.walnutDeep, Color(red: 0.11, green: 0.08, blue: 0.055)],
                    startPoint: .top,
                    endPoint: .bottom
                )
                .ignoresSafeArea()

                VStack(spacing: 20) {
                    // Header bar
                    HStack {
                        Button {
                            store.route = .title
                            HapticsManager.shared.brassTap()
                        } label: {
                            Label(store.t("Title", "主页"), systemImage: "chevron.left")
                                .font(.system(size: 14, weight: .semibold, design: .serif))
                                .foregroundColor(VaultTheme.brassBright)
                                .padding(.horizontal, 12)
                                .padding(.vertical, 7)
                                .background(Capsule().fill(VaultTheme.walnutMid))
                        }

                        Spacer()

                        VStack(spacing: 2) {
                            Text(store.t("VANCE ESTATE ARCHIVE", "范斯庄园密室档案"))
                                .font(.system(size: 11, weight: .bold, design: .monospaced))
                                .tracking(2)
                                .foregroundColor(VaultTheme.brassBright)
                            Text(store.t("Choose a Sealed Sanctuary", "选择要探索的密室章节"))
                                .font(.system(size: 22, weight: .bold, design: .serif))
                                .foregroundColor(VaultTheme.creamText)
                        }

                        Spacer()

                        HStack(spacing: 8) {
                            Button {
                                store.route = .vaultsMap
                                HapticsManager.shared.brassTap()
                                SoundManager.shared.playBrassClick()
                            } label: {
                                HStack(spacing: 5) {
                                    Image(systemName: "door.left.hand.open")
                                    Text(store.t("100 Vaults", "百门模式"))
                                }
                                .font(.system(size: 13, weight: .bold, design: .serif))
                                .foregroundColor(VaultTheme.walnutDeep)
                                .padding(.horizontal, 12)
                                .padding(.vertical, 7)
                                .background(Capsule().fill(VaultTheme.brassBright))
                            }

                            Button {
                                store.toggleLanguage()
                            } label: {
                                Text(store.language.shortLabel)
                                    .font(.system(size: 13, weight: .bold, design: .monospaced))
                                    .foregroundColor(VaultTheme.brassBright)
                                    .padding(.horizontal, 12)
                                    .padding(.vertical, 7)
                                    .background(Capsule().fill(VaultTheme.walnutMid))
                                    .overlay(Capsule().strokeBorder(VaultTheme.brassMid, lineWidth: 1))
                            }
                        }
                    }
                    .padding(.horizontal, 26)
                    .padding(.top, 16)

                    ScrollView(showsIndicators: false) {
                        if isWide {
                            HStack(alignment: .top, spacing: 20) {
                                ForEach(ChapterID.allCases) { chapter in
                                    chapterCard(chapter)
                                }
                            }
                            .padding(.horizontal, 26)
                            .padding(.vertical, 12)
                        } else {
                            VStack(spacing: 18) {
                                ForEach(ChapterID.allCases) { chapter in
                                    chapterCard(chapter)
                                }
                            }
                            .padding(.horizontal, 20)
                            .padding(.vertical, 10)
                        }
                    }
                }
            }
        }
    }

    private func chapterCard(_ chapter: ChapterID) -> some View {
        let rec = store.records[chapter] ?? ChapterRecord()
        let sess = store.sessions[chapter] ?? ChapterSessionState()
        let accent = VaultTheme.color(hex: chapter.accentHex)
        let hasProgress = sess.elapsedSeconds > 0 && !sess.escaped

        return VStack(alignment: .leading, spacing: 14) {
            // Illustrated Banner Header
            ZStack {
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .fill(
                        LinearGradient(
                            colors: [accent.opacity(0.32), VaultTheme.walnutDeep],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .frame(height: 118)
                    .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(accent.opacity(0.55), lineWidth: 1.5))

                HStack {
                    VStack(alignment: .leading, spacing: 4) {
                        Text(store.t("CHAPTER \(chapter.romanNumeral)", "第 \(chapter.romanNumeral) 章"))
                            .font(.system(size: 11, weight: .black, design: .monospaced))
                            .foregroundColor(accent)
                        Text(store.t(chapter.title))
                            .font(.system(size: 19, weight: .bold, design: .serif))
                            .foregroundColor(VaultTheme.creamText)
                        Text(store.t(chapter.subtitle))
                            .font(.system(size: 12, design: .serif))
                            .foregroundColor(VaultTheme.mutedBrassText)
                    }
                    Spacer()
                    Image(systemName: chapterIcon(chapter))
                        .font(.system(size: 40))
                        .foregroundColor(accent)
                        .shadow(color: accent.opacity(0.45), radius: 8)
                }
                .padding(16)
            }

            Text(store.t(chapter.introStory))
                .font(.system(size: 13.5, design: .serif))
                .foregroundColor(VaultTheme.creamText.opacity(0.85))
                .lineSpacing(4)
                .fixedSize(horizontal: false, vertical: true)

            // Stats row
            HStack(spacing: 12) {
                if rec.completed {
                    HStack(spacing: 3) {
                        ForEach(1...3, id: \.self) { star in
                            Image(systemName: star <= rec.bestStars ? "star.fill" : "star")
                                .font(.system(size: 13))
                                .foregroundColor(star <= rec.bestStars ? VaultTheme.amberGlow : VaultTheme.brassDark)
                        }
                    }
                    if let best = rec.bestSeconds {
                        Text(store.t("Best \(store.formattedTime(best))", "最佳 \(store.formattedTime(best))"))
                            .font(.system(size: 12, weight: .semibold, design: .monospaced))
                            .foregroundColor(VaultTheme.solvedEmerald)
                    }
                } else if hasProgress {
                    Label(store.t("In Progress · \(store.formattedTime(sess.elapsedSeconds))", "探索中 · \(store.formattedTime(sess.elapsedSeconds))"), systemImage: "hourglass")
                        .font(.system(size: 12, weight: .semibold, design: .monospaced))
                        .foregroundColor(VaultTheme.amberGlow)
                } else {
                    Label(store.t("Sealed Sanctuary", "尚未开启"), systemImage: "lock.fill")
                        .font(.system(size: 12, design: .serif))
                        .foregroundColor(VaultTheme.mutedBrassText)
                }
                Spacer()
            }

            HStack(spacing: 10) {
                Button {
                    store.openChapter(chapter)
                } label: {
                    Text(
                        hasProgress
                        ? store.t("Resume Investigation", "继续探索")
                        : (rec.completed ? store.t("Revisit Room", "重游密室") : store.t("Enter Room", "进入密室"))
                    )
                    .frame(maxWidth: .infinity)
                }
                .buttonStyle(BrassActionButtonStyle(prominent: true))

                if hasProgress || sess.escaped {
                    Button {
                        store.resetChapter(chapter)
                    } label: {
                        Image(systemName: "arrow.counterclockwise")
                    }
                    .buttonStyle(BrassActionButtonStyle(prominent: false))
                }
            }
        }
        .padding(16)
        .frame(maxWidth: .infinity)
        .brassCard(cornerRadius: 18)
    }

    private func chapterIcon(_ ch: ChapterID) -> String {
        switch ch {
        case .study: return "clock.fill"
        case .conservatory: return "leaf.fill"
        case .observatory: return "sparkles"
        }
    }
}
