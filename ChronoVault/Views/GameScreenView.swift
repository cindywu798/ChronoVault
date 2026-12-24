import SwiftUI
#if canImport(PencilKit)
import PencilKit
#endif

struct GameScreenView: View {
    @EnvironmentObject var store: EscapeStore
    #if canImport(PencilKit)
    @State private var drawings: [ChapterID: PKDrawing] = [:]
    #endif
    @State private var revealedHintTier: HintTier = .nudge

    var body: some View {
        GeometryReader { geo in
            let isLandscapeRail = geo.size.width >= 820

            ZStack {
                VaultTheme.walnutDeep.ignoresSafeArea()

                VStack(spacing: 0) {
                    topBrassHUD(compact: !isLandscapeRail)

                    if isLandscapeRail {
                        HStack(spacing: 0) {
                            roomStageContainer
                                .frame(maxWidth: .infinity, maxHeight: .infinity)

                            rightSatchelRail
                                .frame(width: min(296, max(252, geo.size.width * 0.25)))
                        }
                    } else {
                        VStack(spacing: 0) {
                            roomStageContainer
                                .frame(maxWidth: .infinity, maxHeight: .infinity)

                            bottomSatchelDock
                        }
                    }
                }

                // Slide-over Apple Pencil Field Notebook Drawer
                if store.showNotebook {
                    HStack {
                        Spacer()
                        #if canImport(PencilKit)
                        PencilNotebookDrawerView(drawing: bindingForCurrentDrawing())
                            .frame(width: min(geo.size.width - 32, isLandscapeRail ? 410 : geo.size.width - 28))
                            .padding(.vertical, 16)
                            .padding(.trailing, isLandscapeRail ? 276 : 14)
                            .transition(.move(edge: .trailing).combined(with: .opacity))
                        #endif
                    }
                    .zIndex(25)
                }

                // Close-Up Interactive Puzzle Modal
                if let closeUp = store.activeCloseUp {
                    CloseUpModalOverlay(closeUp: closeUp)
                        .transition(.opacity.combined(with: .scale(scale: 0.96)))
                        .zIndex(30)
                }

                // Escape Victory Overlay
                if store.showEscapeVictory {
                    escapeVictoryOverlay
                        .transition(.opacity.combined(with: .scale(scale: 0.94)))
                        .zIndex(40)
                }
            }
            .animation(.easeInOut(duration: 0.22), value: store.activeCloseUp?.id)
            .animation(.spring(response: 0.34, dampingFraction: 0.82), value: store.showNotebook)
            .sheet(isPresented: $store.showJournal) {
                fieldJournalSheet
            }
            .sheet(isPresented: $store.showHintSheet) {
                hintLanternSheet
            }
            .sheet(isPresented: $store.showSettings) {
                settingsSheet
            }
            .sheet(item: $store.inspectingItem) { item in
                itemInspectSheet(item)
            }
        }
    }

    #if canImport(PencilKit)
    private func bindingForCurrentDrawing() -> Binding<PKDrawing> {
        let ch = store.activeChapter
        return Binding(
            get: { drawings[ch] ?? PKDrawing() },
            set: { drawings[ch] = $0 }
        )
    }
    #endif

    // MARK: - Top Brass Navigation HUD

    private func topBrassHUD(compact: Bool) -> some View {
        HStack(spacing: 10) {
            Button {
                store.route = .chapters
                HapticsManager.shared.brassTap()
            } label: {
                HStack(spacing: 5) {
                    Image(systemName: "books.vertical.fill")
                    if !compact {
                        Text(store.t("Archive", "章节"))
                    }
                }
                .font(.system(size: 13, weight: .semibold, design: .serif))
                .foregroundColor(VaultTheme.brassBright)
                .padding(.horizontal, 11)
                .padding(.vertical, 7)
                .background(Capsule().fill(VaultTheme.walnutMid))
                .overlay(Capsule().strokeBorder(VaultTheme.brassMid.opacity(0.65), lineWidth: 1))
            }

            // Current Wall Title & Compass Selector
            HStack(spacing: 6) {
                ForEach(WallDirection.allCases) { dir in
                    let active = store.currentWall == dir
                    Button {
                        store.turnTo(dir)
                    } label: {
                        Text(store.t(dir.shortCode))
                            .font(.system(size: 12, weight: .black, design: .monospaced))
                            .foregroundColor(active ? VaultTheme.walnutDeep : VaultTheme.mutedBrassText)
                            .frame(width: 28, height: 28)
                            .background(Circle().fill(active ? VaultTheme.brassBright : VaultTheme.walnutMid))
                    }
                }
                if !compact {
                    Text(store.t(store.currentWall.wallName(for: store.activeChapter)))
                        .font(.system(size: 14, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                        .padding(.leading, 6)
                        .lineLimit(1)
                }
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(Capsule().fill(Color.black.opacity(0.32)))

            Spacer()

            // Timer pill
            HStack(spacing: 5) {
                Image(systemName: "clock")
                    .font(.system(size: 11))
                    .foregroundColor(VaultTheme.brassMid)
                Text(store.formattedTime(store.session.elapsedSeconds))
                    .font(.system(size: 13, weight: .bold, design: .monospaced))
                    .foregroundColor(VaultTheme.creamText)
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 6)
            .background(Capsule().fill(VaultTheme.walnutMid))

            // Glint Scan button
            Button {
                store.triggerGlintScan()
            } label: {
                Image(systemName: "sparkle.magnifyingglass")
                    .font(.system(size: 14))
                    .foregroundColor(store.glintHighlightActive ? VaultTheme.walnutDeep : VaultTheme.amberGlow)
                    .padding(8)
                    .background(Circle().fill(store.glintHighlightActive ? VaultTheme.amberGlow : VaultTheme.walnutMid))
            }
            .accessibilityLabel(store.t("Highlight Interactive Objects", "高亮可交互机关"))

            // Language toggle
            Button {
                store.toggleLanguage()
            } label: {
                Text(store.language.shortLabel)
                    .font(.system(size: 12, weight: .bold, design: .monospaced))
                    .foregroundColor(VaultTheme.brassBright)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 6)
                    .background(Capsule().fill(VaultTheme.walnutMid))
                    .overlay(Capsule().strokeBorder(VaultTheme.brassMid.opacity(0.6), lineWidth: 1))
            }

            // Settings
            Button {
                store.showSettings = true
                HapticsManager.shared.brassTap()
            } label: {
                Image(systemName: "gearshape.fill")
                    .font(.system(size: 15))
                    .foregroundColor(VaultTheme.mutedBrassText)
                    .padding(8)
                    .background(Circle().fill(VaultTheme.walnutMid))
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 9)
        .background(VaultTheme.walnutDeep)
        .overlay(
            Rectangle()
                .fill(VaultTheme.brassMid.opacity(0.4))
                .frame(height: 1),
            alignment: .bottom
        )
    }

    // MARK: - Room Stage with Left/Right Turn Arrows & Narration Toast

    private var roomStageContainer: some View {
        ZStack {
            RoomWallCanvasView()

            // Turn Left / Turn Right brass edge arrows
            HStack {
                Button {
                    store.turnLeft()
                } label: {
                    Image(systemName: "chevron.left")
                        .font(.system(size: 22, weight: .bold))
                        .foregroundColor(VaultTheme.brassBright)
                        .frame(width: 44, height: 68)
                        .background(
                            RoundedRectangle(cornerRadius: 12, style: .continuous)
                                .fill(VaultTheme.walnutDeep.opacity(0.75))
                                .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(VaultTheme.brassMid.opacity(0.6), lineWidth: 1.2))
                        )
                }
                .padding(.leading, 12)

                Spacer()

                Button {
                    store.turnRight()
                } label: {
                    Image(systemName: "chevron.right")
                        .font(.system(size: 22, weight: .bold))
                        .foregroundColor(VaultTheme.brassBright)
                        .frame(width: 44, height: 68)
                        .background(
                            RoundedRectangle(cornerRadius: 12, style: .continuous)
                                .fill(VaultTheme.walnutDeep.opacity(0.75))
                                .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(VaultTheme.brassMid.opacity(0.6), lineWidth: 1.2))
                        )
                }
                .padding(.trailing, 12)
            }

            // Floating Narration Toast Banner
            if let message = store.bannerMessage {
                VStack {
                    HStack(spacing: 8) {
                        Image(systemName: store.bannerIsPositive ? "sparkles" : "info.circle.fill")
                            .foregroundColor(store.bannerIsPositive ? VaultTheme.solvedEmerald : VaultTheme.amberGlow)
                        Text(message)
                            .font(.system(size: 13.5, weight: .semibold, design: .serif))
                            .foregroundColor(VaultTheme.creamText)
                            .multilineTextAlignment(.center)
                    }
                    .padding(.horizontal, 16)
                    .padding(.vertical, 10)
                    .background(
                        Capsule()
                            .fill(VaultTheme.walnutDeep.opacity(0.94))
                            .overlay(
                                Capsule().strokeBorder(
                                    store.bannerIsPositive ? VaultTheme.solvedEmerald : VaultTheme.brassBright,
                                    lineWidth: 1.5
                                )
                            )
                    )
                    .shadow(color: .black.opacity(0.5), radius: 10, y: 4)
                    .padding(.top, 14)
                    .padding(.horizontal, 24)
                    Spacer()
                }
                .transition(.move(edge: .top).combined(with: .opacity))
                .allowsHitTesting(false)
            }
        }
    }

    // MARK: - iPad Landscape Right Satchel & Field Tools Rail

    private var rightSatchelRail: some View {
        VStack(spacing: 12) {
            // Header + Combine toggle
            HStack {
                Label(store.t("Satchel", "随身行囊"), systemImage: "briefcase.fill")
                    .font(.system(size: 15, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.brassBright)
                Spacer()
                Button {
                    store.toggleCombineMode()
                } label: {
                    Label(store.t("Combine", "组合"), systemImage: "wand.and.stars")
                        .font(.system(size: 11, weight: .bold, design: .serif))
                        .foregroundColor(store.isCombineMode ? VaultTheme.walnutDeep : VaultTheme.amberGlow)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 5)
                        .background(Capsule().fill(store.isCombineMode ? VaultTheme.amberGlow : VaultTheme.walnutDeep))
                        .overlay(Capsule().strokeBorder(VaultTheme.amberGlow.opacity(0.75), lineWidth: 1))
                }
            }
            .padding(.horizontal, 14)
            .padding(.top, 14)

            // Selected item detail strip
            if let sel = store.selectedItem {
                HStack(spacing: 8) {
                    ArtifactIconView(item: sel, size: 28)
                    VStack(alignment: .leading, spacing: 2) {
                        Text(store.isCombineMode ? store.t("Combine with…", "选择组合目标…") : store.t("Equipped", "当前装备"))
                            .font(.system(size: 9, weight: .bold, design: .monospaced))
                            .foregroundColor(VaultTheme.amberGlow)
                        Text(store.t(sel.name))
                            .font(.system(size: 12, weight: .bold, design: .serif))
                            .foregroundColor(VaultTheme.creamText)
                            .lineLimit(1)
                    }
                    Spacer()
                    Button {
                        store.inspectingItem = sel
                    } label: {
                        Image(systemName: "info.circle")
                            .foregroundColor(VaultTheme.brassBright)
                    }
                }
                .padding(10)
                .background(RoundedRectangle(cornerRadius: 10).fill(VaultTheme.walnutDeep))
                .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.amberGlow.opacity(0.65), lineWidth: 1.2))
                .padding(.horizontal, 12)
            }

            // Velvet Inventory Grid (2 columns x 4 rows)
            ScrollView(showsIndicators: false) {
                LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
                    let items = store.session.inventory
                    let slotCount = max(8, items.count)
                    ForEach(0..<slotCount, id: \.self) { idx in
                        if idx < items.count {
                            inventorySlotView(items[idx], compact: false)
                        } else {
                            emptySlotView(height: 82)
                        }
                    }
                }
                .padding(.horizontal, 12)
                .padding(.vertical, 4)
            }

            Divider().overlay(VaultTheme.brassDark)

            // Field Tools: Apple Pencil Notebook, Journal, Hint Lantern
            VStack(spacing: 8) {
                Button {
                    store.showNotebook.toggle()
                    HapticsManager.shared.brassTap()
                    SoundManager.shared.playBrassClick()
                } label: {
                    HStack {
                        Image(systemName: "pencil.and.outline")
                        Text(store.t("Apple Pencil Notebook", "手写线索草稿本"))
                        Spacer()
                        Image(systemName: store.showNotebook ? "chevron.right" : "chevron.left")
                            .font(.caption)
                    }
                    .font(.system(size: 13, weight: .semibold, design: .serif))
                    .foregroundColor(store.showNotebook ? VaultTheme.walnutDeep : VaultTheme.creamText)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 10)
                    .background(RoundedRectangle(cornerRadius: 10).fill(store.showNotebook ? VaultTheme.brassBright : VaultTheme.walnutDeep))
                    .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.brassMid, lineWidth: 1.2))
                }

                HStack(spacing: 8) {
                    Button {
                        store.showJournal = true
                        HapticsManager.shared.brassTap()
                    } label: {
                        HStack(spacing: 5) {
                            Image(systemName: "book.closed.fill")
                            Text(store.t("Journal (\(store.session.journalEntries.count))", "日志 (\(store.session.journalEntries.count))"))
                        }
                        .font(.system(size: 12, weight: .semibold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 9)
                        .background(RoundedRectangle(cornerRadius: 10).fill(VaultTheme.walnutDeep))
                        .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.brassMid.opacity(0.65), lineWidth: 1))
                    }

                    Button {
                        revealedHintTier = .nudge
                        store.showHintSheet = true
                        HapticsManager.shared.brassTap()
                    } label: {
                        HStack(spacing: 5) {
                            Image(systemName: "lightbulb.fill")
                            Text(store.t("Hint", "提示"))
                        }
                        .font(.system(size: 12, weight: .semibold, design: .serif))
                        .foregroundColor(VaultTheme.amberGlow)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 9)
                        .background(RoundedRectangle(cornerRadius: 10).fill(VaultTheme.walnutDeep))
                        .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(VaultTheme.amberGlow.opacity(0.65), lineWidth: 1))
                    }
                }
            }
            .padding(.horizontal, 12)
            .padding(.bottom, 14)
        }
        .background(
            LinearGradient(
                colors: [VaultTheme.walnutMid, VaultTheme.walnutDeep],
                startPoint: .top,
                endPoint: .bottom
            )
        )
        .overlay(
            Rectangle()
                .fill(VaultTheme.brassMid.opacity(0.45))
                .frame(width: 1.5),
            alignment: .leading
        )
    }

    // MARK: - Compact Bottom Dock (iPhone & iPad Split View / Portrait)

    private var bottomSatchelDock: some View {
        VStack(spacing: 8) {
            HStack(spacing: 8) {
                Button {
                    store.toggleCombineMode()
                } label: {
                    Label(store.t("Combine", "组合"), systemImage: "wand.and.stars")
                        .font(.system(size: 11, weight: .bold, design: .serif))
                        .foregroundColor(store.isCombineMode ? VaultTheme.walnutDeep : VaultTheme.amberGlow)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 6)
                        .background(Capsule().fill(store.isCombineMode ? VaultTheme.amberGlow : VaultTheme.walnutDeep))
                }

                Button {
                    store.showNotebook.toggle()
                    HapticsManager.shared.brassTap()
                } label: {
                    Label(store.t("Notes", "草稿"), systemImage: "pencil.and.outline")
                        .font(.system(size: 11, weight: .semibold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 6)
                        .background(Capsule().fill(VaultTheme.walnutDeep))
                }

                Button {
                    store.showJournal = true
                } label: {
                    Label("\(store.session.journalEntries.count)", systemImage: "book.closed.fill")
                        .font(.system(size: 11, weight: .semibold, design: .monospaced))
                        .foregroundColor(VaultTheme.creamText)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 6)
                        .background(Capsule().fill(VaultTheme.walnutDeep))
                }

                Spacer()

                Button {
                    revealedHintTier = .nudge
                    store.showHintSheet = true
                } label: {
                    Label(store.t("Hint", "提示"), systemImage: "lightbulb.fill")
                        .font(.system(size: 11, weight: .semibold, design: .serif))
                        .foregroundColor(VaultTheme.amberGlow)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 6)
                        .background(Capsule().fill(VaultTheme.walnutDeep))
                }
            }
            .padding(.horizontal, 12)
            .padding(.top, 8)

            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 10) {
                    let items = store.session.inventory
                    let count = max(5, items.count)
                    ForEach(0..<count, id: \.self) { idx in
                        if idx < items.count {
                            inventorySlotView(items[idx], compact: true)
                                .frame(width: 78)
                        } else {
                            emptySlotView(height: 66)
                                .frame(width: 78)
                        }
                    }
                }
                .padding(.horizontal, 12)
                .padding(.bottom, 10)
            }
        }
        .background(VaultTheme.walnutMid)
        .overlay(Rectangle().fill(VaultTheme.brassMid.opacity(0.45)).frame(height: 1.5), alignment: .top)
    }

    private func inventorySlotView(_ item: ItemID, compact: Bool) -> some View {
        let selected = store.selectedItem == item
        return Button {
            store.tapInventoryItem(item)
        } label: {
            VStack(spacing: 4) {
                ArtifactIconView(item: item, size: compact ? 32 : 38)
                Text(store.t(item.name))
                    .font(.system(size: compact ? 9.5 : 10.5, weight: .semibold, design: .serif))
                    .foregroundColor(selected ? VaultTheme.amberGlow : VaultTheme.creamText)
                    .lineLimit(2)
                    .multilineTextAlignment(.center)
                    .minimumScaleFactor(0.8)
            }
            .padding(.horizontal, 6)
            .padding(.vertical, compact ? 6 : 8)
            .frame(maxWidth: .infinity, minHeight: compact ? 66 : 82)
            .background(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .fill(selected ? VaultTheme.walnutLight : VaultTheme.velvetSlot)
            )
            .overlay(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .strokeBorder(
                        selected ? VaultTheme.amberGlow : VaultTheme.brassDark.opacity(0.85),
                        lineWidth: selected ? 2.2 : 1.2
                    )
            )
        }
        .buttonStyle(.plain)
        .contextMenu {
            Button {
                store.inspectingItem = item
            } label: {
                Label(store.t("Inspect Artifact", "查看物品详情"), systemImage: "magnifyingglass")
            }
        }
    }

    private func emptySlotView(height: CGFloat) -> some View {
        RoundedRectangle(cornerRadius: 12, style: .continuous)
            .fill(VaultTheme.velvetSlot.opacity(0.55))
            .overlay(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .strokeBorder(VaultTheme.brassDark.opacity(0.35), style: StrokeStyle(lineWidth: 1, dash: [4, 4]))
            )
            .frame(height: height)
    }

    // MARK: - Sheets & Victory Overlay

    private var fieldJournalSheet: some View {
        NavigationStack {
            ZStack {
                VaultTheme.walnutDeep.ignoresSafeArea()
                if store.session.journalEntries.isEmpty {
                    VStack(spacing: 12) {
                        Image(systemName: "book.closed")
                            .font(.system(size: 44))
                            .foregroundColor(VaultTheme.brassMid)
                        Text(store.t("No clues logged yet. Read letters, specimen cases, and charts to automatically record notes here.",
                                     "暂无线索记录。阅读信件、标本匣和星图时，重要线索会自动收录于此。"))
                            .font(.system(size: 14, design: .serif))
                            .foregroundColor(VaultTheme.mutedBrassText)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal, 36)
                    }
                } else {
                    ScrollView {
                        VStack(spacing: 14) {
                            ForEach(store.session.journalEntries) { entry in
                                VStack(alignment: .leading, spacing: 8) {
                                    HStack {
                                        Text(store.t(entry.title))
                                            .font(.system(size: 16, weight: .bold, design: .serif))
                                            .foregroundColor(VaultTheme.inkSepia)
                                        Spacer()
                                        Text(store.t(entry.tag))
                                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                                            .foregroundColor(VaultTheme.walnutDeep)
                                            .padding(.horizontal, 8)
                                            .padding(.vertical, 3)
                                            .background(Capsule().fill(VaultTheme.brassBright))
                                    }
                                    Text(store.t(entry.body))
                                        .font(.system(size: 14, design: .serif))
                                        .foregroundColor(VaultTheme.inkSepia.opacity(0.9))
                                        .lineSpacing(4)
                                }
                                .padding(16)
                                .background(RoundedRectangle(cornerRadius: 12).fill(VaultTheme.parchment))
                                .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(VaultTheme.brassDark, lineWidth: 1.5))
                            }
                        }
                        .padding(18)
                    }
                }
            }
            .navigationTitle(store.t("Field Journal", "线索日志"))
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button(store.t("Done", "完成")) { store.showJournal = false }
                }
            }
        }
    }

    private var hintLanternSheet: some View {
        let hint = store.currentContextualHint()
        return NavigationStack {
            ZStack {
                VaultTheme.walnutDeep.ignoresSafeArea()
                VStack(spacing: 18) {
                    Image(systemName: "lightbulb.max.fill")
                        .font(.system(size: 42))
                        .foregroundColor(VaultTheme.amberGlow)

                    Text(store.t("Graduated Hint Lantern", "三阶渐进提示灯"))
                        .font(.system(size: 20, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.creamText)

                    Text(store.t("Hints adapt to your exact live progress. Zero hints earns 3 Golden Stars.",
                                 "提示会根据你当前的实时进度动态生成。零提示通关可获三星评价。"))
                        .font(.system(size: 13, design: .serif))
                        .foregroundColor(VaultTheme.mutedBrassText)
                        .multilineTextAlignment(.center)

                    VStack(alignment: .leading, spacing: 12) {
                        ForEach(HintTier.allCases, id: \.rawValue) { tier in
                            let unlocked = tier.rawValue <= revealedHintTier.rawValue
                            VStack(alignment: .leading, spacing: 6) {
                                Text(store.t(tier.label))
                                    .font(.system(size: 12, weight: .bold, design: .monospaced))
                                    .foregroundColor(VaultTheme.brassBright)
                                if unlocked {
                                    Text(store.t(hint.text(for: tier)))
                                        .font(.system(size: 14.5, design: .serif))
                                        .foregroundColor(VaultTheme.creamText)
                                        .lineSpacing(4)
                                } else {
                                    Button(store.t("Reveal This Tier", "展开此级提示")) {
                                        revealedHintTier = tier
                                        store.recordHintRequested()
                                        HapticsManager.shared.brassTap()
                                    }
                                    .buttonStyle(BrassActionButtonStyle(prominent: false))
                                }
                            }
                            .padding(14)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .brassCard(cornerRadius: 12)
                        }
                    }

                    Spacer()
                }
                .padding(20)
            }
            .onAppear {
                store.recordHintRequested()
            }
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button(store.t("Close", "关闭")) { store.showHintSheet = false }
                }
            }
        }
    }

    private func itemInspectSheet(_ item: ItemID) -> some View {
        NavigationStack {
            ZStack {
                VaultTheme.walnutDeep.ignoresSafeArea()
                VStack(spacing: 18) {
                    ArtifactIconView(item: item, size: 92)
                    Text(store.t(item.name))
                        .font(.system(size: 22, weight: .bold, design: .serif))
                        .foregroundColor(VaultTheme.brassBright)
                    Text(store.t(item.detail))
                        .font(.system(size: 15, design: .serif))
                        .foregroundColor(VaultTheme.creamText)
                        .multilineTextAlignment(.center)
                        .lineSpacing(5)
                        .padding(.horizontal, 24)
                    Spacer()
                }
                .padding(.top, 36)
            }
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button(store.t("Close", "关闭")) { store.inspectingItem = nil }
                }
            }
        }
    }

    private var settingsSheet: some View {
        NavigationStack {
            Form {
                Section(store.t("Language", "语言设置")) {
                    Picker(store.t("Interface Language", "界面语言"), selection: $store.language) {
                        ForEach(AppLanguage.allCases) { lang in
                            Text(lang.displayName).tag(lang)
                        }
                    }
                    .pickerStyle(.segmented)
                }

                Section(store.t("Audio & Tactile Feedback", "音效与触感反馈")) {
                    Toggle(store.t("Mechanical Foley Sound", "黄铜机关音效"), isOn: $store.soundEnabled)
                    Toggle(store.t("Study Clockwork Ambience", "座钟环境音"), isOn: $store.ambientEnabled)
                    Toggle(store.t("Haptic Feedback", "震动触觉反馈"), isOn: $store.hapticsEnabled)
                }

                Section(store.t("Current Sanctuary", "当前密室章节")) {
                    Button(role: .destructive) {
                        store.showSettings = false
                        store.resetChapter(store.activeChapter)
                    } label: {
                        Label(store.t("Reset Current Chapter", "重置本章进度"), systemImage: "arrow.counterclockwise")
                    }
                }
            }
            .navigationTitle(store.t("Settings", "设置"))
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button(store.t("Done", "完成")) { store.showSettings = false }
                }
            }
        }
    }

    private var escapeVictoryOverlay: some View {
        let s = store.session
        let stars = store.computeStars(hintsUsed: s.hintsUsed)
        return ZStack {
            Color.black.opacity(0.76).ignoresSafeArea()
            VStack(spacing: 18) {
                Image(systemName: "key.fill")
                    .font(.system(size: 52))
                    .foregroundColor(VaultTheme.amberGlow)
                    .shadow(color: VaultTheme.amberGlow.opacity(0.7), radius: 14)

                Text(store.t("SANCTUARY ESCAPED!", "成功逃离密室！"))
                    .font(.system(size: 13, weight: .black, design: .monospaced))
                    .tracking(2.2)
                    .foregroundColor(VaultTheme.solvedEmerald)

                Text(store.t(store.activeChapter.title))
                    .font(.system(size: 26, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.creamText)

                HStack(spacing: 8) {
                    ForEach(1...3, id: \.self) { i in
                        Image(systemName: i <= stars ? "star.fill" : "star")
                            .font(.system(size: 28))
                            .foregroundColor(i <= stars ? VaultTheme.amberGlow : VaultTheme.brassDark)
                    }
                }

                Text(store.t(store.activeChapter.escapeEpilogue))
                    .font(.system(size: 14.5, design: .serif))
                    .foregroundColor(VaultTheme.creamText.opacity(0.9))
                    .multilineTextAlignment(.center)
                    .lineSpacing(5)
                    .padding(.horizontal, 12)

                HStack(spacing: 24) {
                    VStack {
                        Text(store.t("Time", "用时")).font(.caption).foregroundColor(VaultTheme.mutedBrassText)
                        Text(store.formattedTime(s.elapsedSeconds))
                            .font(.system(size: 18, weight: .bold, design: .monospaced))
                            .foregroundColor(VaultTheme.brassBright)
                    }
                    VStack {
                        Text(store.t("Hints", "提示次数")).font(.caption).foregroundColor(VaultTheme.mutedBrassText)
                        Text("\(s.hintsUsed)")
                            .font(.system(size: 18, weight: .bold, design: .monospaced))
                            .foregroundColor(VaultTheme.brassBright)
                    }
                }
                .padding(.vertical, 6)

                HStack(spacing: 14) {
                    Button(store.t("Estate Archive", "返回章节页")) {
                        store.showEscapeVictory = false
                        store.route = .chapters
                    }
                    .buttonStyle(BrassActionButtonStyle(prominent: false))

                    if let next = store.activeChapter.nextChapter {
                        Button(store.t("Next: \(next.title.en)", "下一章：\(next.title.zh)")) {
                            store.openChapter(next)
                        }
                        .buttonStyle(BrassActionButtonStyle(prominent: true))
                    } else {
                        Button(store.t("Return to Title", "返回首页")) {
                            store.showEscapeVictory = false
                            store.route = .title
                        }
                        .buttonStyle(BrassActionButtonStyle(prominent: true))
                    }
                }
            }
            .padding(28)
            .frame(maxWidth: 500)
            .brassCard(cornerRadius: 24, borderWidth: 2.5)
            .padding(24)
        }
    }
}
