import Foundation
import SwiftUI

// MARK: - Difficulty Tiers, Room Flows & 13 Adult Mechanics

enum VaultDifficultyTier: Int, CaseIterable, Codable {
    case initiate = 1      // Rooms 1–20
    case investigator = 2  // Rooms 21–40
    case cryptographer = 3 // Rooms 41–60
    case infiltrator = 4   // Rooms 61–80
    case grandmaster = 5   // Rooms 81–100

    static func forRoom(_ num: Int) -> VaultDifficultyTier {
        switch num {
        case 1...20: return .initiate
        case 21...40: return .investigator
        case 41...60: return .cryptographer
        case 61...80: return .infiltrator
        default: return .grandmaster
        }
    }

    var badge: LText {
        switch self {
        case .initiate:      return LText("★ Initiate", "★ 见习密探")
        case .investigator:  return LText("★★ Investigator", "★★ 调查员")
        case .cryptographer: return LText("★★★ Cryptographer", "★★★ 密码专家")
        case .infiltrator:   return LText("★★★★ Infiltrator", "★★★★ 潜行大师")
        case .grandmaster:   return LText("★★★★★ Grandmaster", "★★★★★ 宗师秘库")
        }
    }

    var colorHex: String {
        switch self {
        case .initiate:      return "5FB487"
        case .investigator:  return "6BB8E8"
        case .cryptographer: return "E6B450"
        case .infiltrator:   return "E07A5F"
        case .grandmaster:   return "C77DFF"
        }
    }
}

enum VaultRoomFlow: String, Codable {
    case toolClueSafe    // Find hidden brass tool -> decode sealed clue -> crack vault safe
    case directMechanism // Jump directly into tactile contraption (no tool hunt)
    case clueSynthesis   // Inspect unsealed dossier directly -> deduce -> crack vault safe
    case dualLockCraft   // Crack BOTH Mechanism A & Mechanism B -> forge Master Vault Key
}

enum VaultPuzzleKind: String, CaseIterable, Codable {
    case cipherLock     // 3- or 4-digit brass rollers decoded from ciphers
    case algebraLock    // Linear / multiplicative symbolic systems on 3-digit rollers
    case sequenceLock   // Prime / Fibonacci / polynomial sequences on 2- or 3-digit rollers
    case wordLock       // 4- or 5-letter Cryptex dials
    case pipeConnect    // 3x3 -> 4x4 -> 5x5 rotatable brass conduits (BFS flow)
    case gearSync       // 3 -> 4 coupled brass clockwork gears (all arrows UP)
    case mazeGrid       // 4x4 -> 5x5+Relic -> 6x6+Relic security laser grid
    case lightsOut      // Logic-constraint breakers (Ch1-2) -> 4/5-switch coupled Lights-Out (Ch3-10)
    case runeSequence   // 4/5/6 alchemical runes (Forward / Reverse / Odd-Even)
    case balanceSum     // Precision brass weights (4->6 weights, exact-count in Tier 2-5)
    case organNotes     // 5-pipe Victorian brass organ (4->6 notes + Reverse Echo)
    case deductionPick  // Adult math/logic/science 6-card deductive filter
    case mirrorMatrix   // Stained-glass Mirror / Upside-Down / Cycle-Shift matrix

    var label: LText {
        switch self {
        case .cipherLock:    return LText("Cipher Dials", "密码滚轮")
        case .algebraLock:   return LText("Vault Algebra", "代数方程锁")
        case .sequenceLock:  return LText("Series Matrix", "数列推演锁")
        case .wordLock:      return LText("Brass Cryptex", "黄铜字母筒")
        case .pipeConnect:   return LText("Conduit Circuit", "蒸汽导能管")
        case .gearSync:      return LText("Coupled Gears", "联动齿轮阵")
        case .mazeGrid:      return LText("Security Maze", "潜行网格阵")
        case .lightsOut:     return LText("Relay Breakers", "联动继电器")
        case .runeSequence:  return LText("Alchemical Runes", "炼金符文序")
        case .balanceSum:    return LText("Bullion Scale", "精密配平秤")
        case .organNotes:    return LText("Pipe Organ", "五管管风琴")
        case .deductionPick: return LText("Logic Filter", "逻辑甄别盘")
        case .mirrorMatrix:  return LText("Glass Cipher", "彩窗映射阵")
        }
    }

    var icon: String {
        switch self {
        case .cipherLock:    return "dial.medium.fill"
        case .algebraLock:   return "function"
        case .sequenceLock:  return "chart.line.uptrend.xyaxis"
        case .wordLock:      return "textformat.abc"
        case .pipeConnect:   return "point.topleft.down.curvedto.point.bottomright.up"
        case .gearSync:      return "gearshape.2.fill"
        case .mazeGrid:      return "square.grid.3x3.topleft.filled"
        case .lightsOut:     return "bolt.horizontal.fill"
        case .runeSequence:  return "sparkles"
        case .balanceSum:    return "scalemass.fill"
        case .organNotes:    return "music.note.list"
        case .deductionPick: return "checklist"
        case .mirrorMatrix:  return "rectangle.split.2x2"
        }
    }
}

// MARK: - Scene Templates & Hotspot Rects

struct VaultHotspotRect {
    let cx: Double
    let cy: Double
    let w: Double
    let h: Double
}

struct VaultSceneTemplate {
    let id: String
    let imageName: String
    let name: LText
    let clueSpotName: LText
    let safeSpotName: LText
    let doorSpotName: LText
    let accentHex: String
    let clueRect: VaultHotspotRect
    let safeRect: VaultHotspotRect
    let doorRect: VaultHotspotRect
    let toolX: Double
    let toolY: Double
}

struct VaultChapterInfo: Identifiable {
    let id: Int // 1...10
    let title: LText
    let subtitle: LText
    let accentHex: String
    let icon: String
    var roomRange: ClosedRange<Int> { ((id - 1) * 10 + 1)...(id * 10) }
    var tier: VaultDifficultyTier { VaultDifficultyTier.forRoom((id - 1) * 10 + 1) }
}

// MARK: - Puzzle Spec & Room Spec

struct VaultPipeSpec {
    let gridSize: Int
    let shapes: [Int] // 0=straight, 1=elbow, 2=tee
    let initRots: [Int]
    let hintText: LText
}

struct VaultGearSpec {
    let count: Int
    let initAngles: [Int] // 0..3; solved when all == 0
    let couplings: [[Int]]
    let solutionClicks: [Int] // 1-based gear labels for hint
}

struct VaultMazeSpec {
    let gridSize: Int
    let start: Int
    let goal: Int
    let relicIndex: Int?
    let walls: [Int]
    let solutionDirs: String
}

struct VaultLightsSpec {
    let count: Int
    let coupled: Bool
    let initStates: [Bool]
    let couplings: [[Int]] // used if coupled == true
    let targetStates: [Bool] // used if coupled == false; for coupled target is all true
    let labels: [LText]
    let solutionText: LText
}

struct VaultPuzzleSpec {
    let kind: VaultPuzzleKind
    let title: LText
    let prompt: LText
    let clueBody: LText
    let hintNudge: LText
    let hintSolution: LText

    // Digit / Word Locks
    var digitsAnswer: [Int] = []
    var wordAnswer: String = ""

    // Tactile Mechanisms
    var pipe: VaultPipeSpec? = nil
    var gear: VaultGearSpec? = nil
    var maze: VaultMazeSpec? = nil
    var lights: VaultLightsSpec? = nil

    // Rune / Organ / Balance / Deduction / Matrix
    var runeSymbols: [String] = []
    var runeAnswer: [Int] = []
    var organAnswer: [Int] = []
    var weights: [Int] = []
    var weightTarget: Int = 0
    var weightRequiredCount: Int? = nil
    var weightUnit: String = "g"
    var pickOptions: [LText] = []
    var pickAnswer: [Int] = []
    var matrixLeftRows: [[String]] = []
    var matrixAnswer: [Int] = []
    var matrixTransformTag: LText = LText("MIRROR", "镜像")
}

struct VaultRoomSpec: Identifiable {
    let number: Int // 1...100
    var id: Int { number }
    let chapter: Int // 1...10
    let slotInChapter: Int // 0...9
    let isBoss: Bool
    let tier: VaultDifficultyTier
    let flow: VaultRoomFlow
    let scene: VaultSceneTemplate
    let roomTitle: LText
    let toolName: LText
    let toolSymbol: String
    let keyName: LText
    let keyHalfAName: LText
    let keyHalfBName: LText
    let primaryPuzzle: VaultPuzzleSpec
    let secondaryPuzzle: VaultPuzzleSpec? // Non-nil for dualLockCraft
}

// MARK: - Complete 100-Vault Catalog (30 Unique Adult Scenes, 0 Repeats in First 30 & Per Chapter)

enum HundredVaultsCatalog {

    // 10 Adult Chapters across 5 Escalating Difficulty Tiers
    static let chapters: [VaultChapterInfo] = [
        VaultChapterInfo(id: 1, title: LText("I · The Vance Manor Wing", "一 · 范斯庄园西翼"), subtitle: LText("Rooms 1–10 · ★ Initiate", "第 1–10 关 · ★ 见习密探"), accentHex: "D4A24C", icon: "building.columns.fill"),
        VaultChapterInfo(id: 2, title: LText("II · Guilds of Foggy London", "二 · 雾都秘密行会"), subtitle: LText("Rooms 11–20 · ★ Initiate", "第 11–20 关 · ★ 见习密探"), accentHex: "5FB487", icon: "key.viewfinder"),
        VaultChapterInfo(id: 3, title: LText("III · Forbidden Expeditions", "三 · 禁域远征秘藏"), subtitle: LText("Rooms 21–30 · ★★ Investigator", "第 21–30 关 · ★★ 调查员"), accentHex: "6BB8E8", icon: "safari.fill"),
        VaultChapterInfo(id: 4, title: LText("IV · Alcatraz & Noir Files", "四 · 铁牢与黑色档案"), subtitle: LText("Rooms 31–40 · ★★ Investigator", "第 31–40 关 · ★★ 调查员"), accentHex: "8AA8C7", icon: "lock.shield.fill"),
        VaultChapterInfo(id: 5, title: LText("V · Subterranean Cipher Ring", "五 · 地下密码掩体"), subtitle: LText("Rooms 41–50 · ★★★ Cryptographer", "第 41–50 关 · ★★★ 密码专家"), accentHex: "E6B450", icon: "waveform.path.ecg"),
        VaultChapterInfo(id: 6, title: LText("VI · Relics of the Nile", "六 · 尼罗河法老秘陵"), subtitle: LText("Rooms 51–60 · ★★★ Cryptographer", "第 51–60 关 · ★★★ 密码专家"), accentHex: "DF9A4E", icon: "sun.max.fill"),
        VaultChapterInfo(id: 7, title: LText("VII · Abyssal Nautilus Deck", "七 · 深渊鹦鹉螺舰桥"), subtitle: LText("Rooms 61–70 · ★★★★ Infiltrator", "第 61–70 关 · ★★★★ 潜行大师"), accentHex: "4ECDC4", icon: "ferry.fill"),
        VaultChapterInfo(id: 8, title: LText("VIII · Obsidian Jungle Sanctum", "八 · 黑曜石雨林神殿"), subtitle: LText("Rooms 71–80 · ★★★★ Infiltrator", "第 71–80 关 · ★★★★ 潜行大师"), accentHex: "7BC96F", icon: "flame.fill"),
        VaultChapterInfo(id: 9, title: LText("IX · Stormbound Sky Dreadnought", "九 · 风暴飞艇舰长室"), subtitle: LText("Rooms 81–90 · ★★★★★ Grandmaster", "第 81–90 关 · ★★★★★ 宗师秘库"), accentHex: "C77DFF", icon: "cloud.bolt.fill"),
        VaultChapterInfo(id: 10, title: LText("X · The Grand Chronosphere", "十 · 终极永恒时计库"), subtitle: LText("Rooms 91–100 · ★★★★★ Grandmaster", "第 91–100 关 · ★★★★★ 宗师秘库"), accentHex: "F6C762", icon: "sparkles")
    ]

    // 30 Completely Distinct Door-Facing Photorealistic Adult Scenes
    static let scenes: [VaultSceneTemplate] = [
        // 0..9 (Ch. 1)
        VaultSceneTemplate(id: "v_study", imageName: "v_study", name: LText("Horologist's Study", "钟表师书房"), clueSpotName: LText("Writing Desk", "胡桃木书桌"), safeSpotName: LText("Clockwork Safe", "机械密码柜"), doorSpotName: LText("Oak Study Door", "橡木书房门"), accentHex: "D4A24C", clueRect: .init(cx: 0.20, cy: 0.72, w: 0.28, h: 0.24), safeRect: .init(cx: 0.52, cy: 0.56, w: 0.19, h: 0.34), doorRect: .init(cx: 0.80, cy: 0.53, w: 0.18, h: 0.52), toolX: 0.14, toolY: 0.84),
        VaultSceneTemplate(id: "v_library", imageName: "v_library", name: LText("Candlelit Library", "烛光古籍库"), clueSpotName: LText("Reading Table", "丝绒阅览桌"), safeSpotName: LText("Lectern Strongbox", "铁箍藏宝匣"), doorSpotName: LText("Arched Library Door", "拱形藏书门"), accentHex: "C97B4B", clueRect: .init(cx: 0.14, cy: 0.80, w: 0.24, h: 0.22), safeRect: .init(cx: 0.50, cy: 0.56, w: 0.19, h: 0.28), doorRect: .init(cx: 0.77, cy: 0.54, w: 0.18, h: 0.48), toolX: 0.24, toolY: 0.82),
        VaultSceneTemplate(id: "v_wine", imageName: "v_wine", name: LText("Estate Wine Cellar", "地下石砌酒窖"), clueSpotName: LText("Oak Cask Table", "橡木桶案台"), safeSpotName: LText("Iron Cellar Chest", "铆钉铁箱"), doorSpotName: LText("Timber Cellar Door", "铁钉酒窖门"), accentHex: "B85D43", clueRect: .init(cx: 0.14, cy: 0.76, w: 0.24, h: 0.30), safeRect: .init(cx: 0.50, cy: 0.58, w: 0.22, h: 0.32), doorRect: .init(cx: 0.82, cy: 0.55, w: 0.16, h: 0.52), toolX: 0.34, toolY: 0.70),
        VaultSceneTemplate(id: "v_conservatory", imageName: "v_conservatory", name: LText("Moonlit Conservatory", "月光玻璃温室"), clueSpotName: LText("Potting Bench", "植物标本台"), safeSpotName: LText("Brass Reliquary", "黄铜玻璃匣"), doorSpotName: LText("Wrought-Iron Gate", "铁艺花窗门"), accentHex: "5FB487", clueRect: .init(cx: 0.18, cy: 0.72, w: 0.26, h: 0.26), safeRect: .init(cx: 0.50, cy: 0.58, w: 0.18, h: 0.30), doorRect: .init(cx: 0.86, cy: 0.55, w: 0.16, h: 0.54), toolX: 0.24, toolY: 0.85),
        VaultSceneTemplate(id: "v_parlor", imageName: "v_parlor", name: LText("Victorian Parlor", "壁炉会客厅"), clueSpotName: LText("Fireside Table", "壁炉边几"), safeSpotName: LText("Rosewood Puzzle Box", "紫檀机关箱"), doorSpotName: LText("Mahogany Parlor Door", "红木客厅门"), accentHex: "C86464", clueRect: .init(cx: 0.14, cy: 0.76, w: 0.24, h: 0.26), safeRect: .init(cx: 0.50, cy: 0.76, w: 0.24, h: 0.22), doorRect: .init(cx: 0.86, cy: 0.52, w: 0.16, h: 0.56), toolX: 0.34, toolY: 0.60),
        VaultSceneTemplate(id: "v_clockshop", imageName: "v_clockshop", name: LText("Watchmaker's Workshop", "制表大师工坊"), clueSpotName: LText("Calipers Bench", "精密制表台"), safeSpotName: LText("Clockwork Cabinet", "齿轮机关柜"), doorSpotName: LText("Reinforced Shop Door", "铁栓工坊门"), accentHex: "E0B054", clueRect: .init(cx: 0.14, cy: 0.76, w: 0.24, h: 0.26), safeRect: .init(cx: 0.50, cy: 0.48, w: 0.20, h: 0.36), doorRect: .init(cx: 0.86, cy: 0.54, w: 0.16, h: 0.56), toolX: 0.30, toolY: 0.65),
        VaultSceneTemplate(id: "v_kitchen", imageName: "v_kitchen", name: LText("Estate Copper Scullery", "庄园红铜厨房"), clueSpotName: LText("Butcher Block", "橡木料理台"), safeSpotName: LText("Silverware Strongbox", "银器保险箱"), doorSpotName: LText("Pantry Timber Door", "石拱储藏门"), accentHex: "D4834C", clueRect: .init(cx: 0.12, cy: 0.74, w: 0.22, h: 0.28), safeRect: .init(cx: 0.54, cy: 0.58, w: 0.20, h: 0.26), doorRect: .init(cx: 0.87, cy: 0.56, w: 0.14, h: 0.48), toolX: 0.26, toolY: 0.66),
        VaultSceneTemplate(id: "v_gallery", imageName: "v_gallery", name: LText("Aristocrat Gallery", "贵族油画廊"), clueSpotName: LText("Marble Console", "大理石玄关桌"), safeSpotName: LText("Gilded Collector Box", "鎏金收藏匣"), doorSpotName: LText("Gilded Gallery Door", "雕花画廊门"), accentHex: "B55464", clueRect: .init(cx: 0.16, cy: 0.70, w: 0.22, h: 0.28), safeRect: .init(cx: 0.50, cy: 0.60, w: 0.20, h: 0.28), doorRect: .init(cx: 0.86, cy: 0.56, w: 0.16, h: 0.56), toolX: 0.16, toolY: 0.86),
        VaultSceneTemplate(id: "v_chapel", imageName: "v_chapel", name: LText("Gothic Manor Chapel", "哥特石砌礼拜堂"), clueSpotName: LText("Stone Lectern", "石雕经文台"), safeSpotName: LText("Bronze Reliquary", "青铜圣物匣"), doorSpotName: LText("Ironbound Chapel Door", "哥特尖拱门"), accentHex: "8E9AD4", clueRect: .init(cx: 0.18, cy: 0.60, w: 0.16, h: 0.26), safeRect: .init(cx: 0.50, cy: 0.56, w: 0.15, h: 0.28), doorRect: .init(cx: 0.85, cy: 0.54, w: 0.15, h: 0.54), toolX: 0.36, toolY: 0.68),
        VaultSceneTemplate(id: "v_bank", imageName: "v_bank", name: LText("Grand Bank Treasury", "皇家银行金库"), clueSpotName: LText("Bullion Counter", "金条核算柜"), safeSpotName: LText("Octagonal Cipher Pedestal", "八角密文台"), doorSpotName: LText("Circular Steel Vault", "圆形钢铁金库门"), accentHex: "F6C762", clueRect: .init(cx: 0.19, cy: 0.66, w: 0.30, h: 0.26), safeRect: .init(cx: 0.50, cy: 0.66, w: 0.22, h: 0.36), doorRect: .init(cx: 0.80, cy: 0.52, w: 0.26, h: 0.54), toolX: 0.32, toolY: 0.76),

        // 10..19 (Ch. 2)
        VaultSceneTemplate(id: "v_apothecary", imageName: "v_apothecary", name: LText("Alchemist's Apothecary", "炼金药剂室"), clueSpotName: LText("Alembic Bench", "蒸馏炼金台"), safeSpotName: LText("Apothecary Cipher Tower", "炼金密码柱"), doorSpotName: LText("Studded Oak Door", "黄铜药房门"), accentHex: "6CC484", clueRect: .init(cx: 0.14, cy: 0.72, w: 0.24, h: 0.28), safeRect: .init(cx: 0.50, cy: 0.50, w: 0.16, h: 0.34), doorRect: .init(cx: 0.88, cy: 0.56, w: 0.16, h: 0.54), toolX: 0.26, toolY: 0.80),
        VaultSceneTemplate(id: "v_tailor", imageName: "v_tailor", name: LText("Savile Row Atelier", "萨维尔高定裁缝室"), clueSpotName: LText("Cutting Table", "红木裁剪台"), safeSpotName: LText("Leather Cipher Trunk", "皮质密码箱"), doorSpotName: LText("Atelier Glass Door", "玻璃镶板门"), accentHex: "7AA2D4", clueRect: .init(cx: 0.17, cy: 0.72, w: 0.28, h: 0.24), safeRect: .init(cx: 0.50, cy: 0.74, w: 0.26, h: 0.26), doorRect: .init(cx: 0.86, cy: 0.54, w: 0.16, h: 0.58), toolX: 0.34, toolY: 0.68),
        VaultSceneTemplate(id: "v_printing", imageName: "v_printing", name: LText("Secret Printing Press", "地下活字印刷所"), clueSpotName: LText("Compositor Bench", "活字排版台"), safeSpotName: LText("Cast-Iron Strongbox", "铸铁密码箱"), doorSpotName: LText("Riveted Press Door", "钢铆作坊门"), accentHex: "C99B63", clueRect: .init(cx: 0.14, cy: 0.72, w: 0.24, h: 0.28), safeRect: .init(cx: 0.50, cy: 0.66, w: 0.22, h: 0.24), doorRect: .init(cx: 0.87, cy: 0.54, w: 0.16, h: 0.54), toolX: 0.32, toolY: 0.70),
        VaultSceneTemplate(id: "v_detective", imageName: "v_detective", name: LText("Noir Detective Office", "雨夜侦探事务所"), clueSpotName: LText("Detective Desk", "侦探档案桌"), safeSpotName: LText("Evidence Safe", "铁证保险柜"), doorSpotName: LText("Frosted Office Door", "磨砂玻璃门"), accentHex: "6B9BB8", clueRect: .init(cx: 0.16, cy: 0.74, w: 0.26, h: 0.26), safeRect: .init(cx: 0.55, cy: 0.48, w: 0.16, h: 0.30), doorRect: .init(cx: 0.83, cy: 0.52, w: 0.20, h: 0.60), toolX: 0.38, toolY: 0.72),
        VaultSceneTemplate(id: "v_theatre", imageName: "v_theatre", name: LText("Opera Backstage Vault", "歌剧院后台秘室"), clueSpotName: LText("Masquerade Vanity", "面具化妆台"), safeSpotName: LText("Illusionist Trunk", "魔术机关箱"), doorSpotName: LText("Stage Steel Door", "后台钢栓门"), accentHex: "D65A6A", clueRect: .init(cx: 0.16, cy: 0.68, w: 0.24, h: 0.30), safeRect: .init(cx: 0.50, cy: 0.66, w: 0.18, h: 0.24), doorRect: .init(cx: 0.87, cy: 0.54, w: 0.16, h: 0.54), toolX: 0.36, toolY: 0.76),
        VaultSceneTemplate(id: "v_museum", imageName: "v_museum", name: LText("Antiquities Vault", "博物馆文物秘库"), clueSpotName: LText("Curator's Desk", "馆长鉴定桌"), safeSpotName: LText("Bronze Relic Box", "青铜文物匣"), doorSpotName: LText("Gilded Security Door", "鎏金青铜大门"), accentHex: "C8A85A", clueRect: .init(cx: 0.17, cy: 0.72, w: 0.28, h: 0.26), safeRect: .init(cx: 0.50, cy: 0.68, w: 0.18, h: 0.26), doorRect: .init(cx: 0.87, cy: 0.52, w: 0.16, h: 0.56), toolX: 0.24, toolY: 0.84),
        VaultSceneTemplate(id: "v_boiler", imageName: "v_boiler", name: LText("Steam Boiler Vault", "地下蒸汽锅炉房"), clueSpotName: LText("Pressure Bench", "压力表工作台"), safeSpotName: LText("Valve Control Console", "蒸汽阀控台"), doorSpotName: LText("Bulkhead Wheel Door", "圆形手轮舱门"), accentHex: "E07E4A", clueRect: .init(cx: 0.14, cy: 0.72, w: 0.26, h: 0.28), safeRect: .init(cx: 0.50, cy: 0.62, w: 0.20, h: 0.34), doorRect: .init(cx: 0.81, cy: 0.55, w: 0.22, h: 0.44), toolX: 0.36, toolY: 0.74),
        VaultSceneTemplate(id: "v_courtroom", imageName: "v_courtroom", name: LText("Old Bailey Chambers", "伦敦法官内室"), clueSpotName: LText("Judge's Desk", "法官法槌桌"), safeSpotName: LText("Legal Strongbox", "律法档案箱"), doorSpotName: LText("Double Oak Doors", "双开橡木法门"), accentHex: "B88B54", clueRect: .init(cx: 0.15, cy: 0.70, w: 0.26, h: 0.26), safeRect: .init(cx: 0.54, cy: 0.64, w: 0.20, h: 0.26), doorRect: .init(cx: 0.87, cy: 0.52, w: 0.18, h: 0.56), toolX: 0.32, toolY: 0.72),
        VaultSceneTemplate(id: "v_train", imageName: "v_train", name: LText("Orient Express Sleeper", "东方快车卧铺厢"), clueSpotName: LText("Carriage Table", "车窗折叠桌"), safeSpotName: LText("Art-Deco Cipher Case", "复古密码皮箱"), doorSpotName: LText("Vestibule Glass Door", "彩玻车厢门"), accentHex: "D46B6B", clueRect: .init(cx: 0.26, cy: 0.70, w: 0.26, h: 0.22), safeRect: .init(cx: 0.56, cy: 0.72, w: 0.20, h: 0.28), doorRect: .init(cx: 0.84, cy: 0.52, w: 0.20, h: 0.62), toolX: 0.24, toolY: 0.84),
        VaultSceneTemplate(id: "v_cathedral", imageName: "v_cathedral", name: LText("Cathedral Bell Crypt", "大教堂钟楼地穴"), clueSpotName: LText("Astrolabe Lectern", "星盘经文台"), safeSpotName: LText("Gilded Cipher Altar", "八角鎏金祭坛"), doorSpotName: LText("Rose-Lock Crypt Gate", "玫瑰锁石门"), accentHex: "9B8EE0", clueRect: .init(cx: 0.15, cy: 0.72, w: 0.18, h: 0.36), safeRect: .init(cx: 0.44, cy: 0.70, w: 0.20, h: 0.24), doorRect: .init(cx: 0.84, cy: 0.56, w: 0.18, h: 0.52), toolX: 0.30, toolY: 0.78),

        // 20..29 (Ch. 3)
        VaultSceneTemplate(id: "v_submarine", imageName: "v_submarine", name: LText("Nautilus Brass Bridge", "鹦鹉螺潜艇舰桥"), clueSpotName: LText("Navigation Chart Table", "航海星图台"), safeSpotName: LText("Diving Helm Console", "黄铜舵轮机关"), doorSpotName: LText("Pressure Hatch Door", "深潜气密舱门"), accentHex: "4ECDC4", clueRect: .init(cx: 0.18, cy: 0.70, w: 0.28, h: 0.26), safeRect: .init(cx: 0.50, cy: 0.64, w: 0.18, h: 0.36), doorRect: .init(cx: 0.88, cy: 0.54, w: 0.16, h: 0.54), toolX: 0.34, toolY: 0.60),
        VaultSceneTemplate(id: "v_airship", imageName: "v_airship", name: LText("Steampunk Airship Deck", "蒸汽飞艇舰长舱"), clueSpotName: LText("Navigator's Desk", "领航观测桌"), safeSpotName: LText("Compass Cipher Desk", "罗盘密码台"), doorSpotName: LText("Riveted Airlock Door", "飞艇气闸门"), accentHex: "7AA2F7", clueRect: .init(cx: 0.15, cy: 0.72, w: 0.26, h: 0.28), safeRect: .init(cx: 0.53, cy: 0.66, w: 0.20, h: 0.30), doorRect: .init(cx: 0.87, cy: 0.54, w: 0.16, h: 0.56), toolX: 0.30, toolY: 0.64),
        VaultSceneTemplate(id: "v_lighthouse", imageName: "v_lighthouse", name: LText("Storm Cliff Lighthouse", "风暴悬崖灯塔"), clueSpotName: LText("Maritime Log Desk", "航海日志桌"), safeSpotName: LText("Signal Cipher Chest", "信号密码铁箱"), doorSpotName: LText("Sea-Oak Tower Door", "铁箍灯塔门"), accentHex: "6BB8E8", clueRect: .init(cx: 0.14, cy: 0.74, w: 0.26, h: 0.26), safeRect: .init(cx: 0.55, cy: 0.68, w: 0.18, h: 0.26), doorRect: .init(cx: 0.86, cy: 0.56, w: 0.16, h: 0.52), toolX: 0.30, toolY: 0.70),
        VaultSceneTemplate(id: "v_egypt", imageName: "v_egypt", name: LText("Pharaoh Burial Vault", "法老黄金墓室"), clueSpotName: LText("Expedition Altar", "考古圣甲虫台"), safeSpotName: LText("Obsidian Sarcophagus Box", "黑曜金饰秘匣"), doorSpotName: LText("Sandstone Seal Gate", "砂岩轮锁墓门"), accentHex: "E8B94A", clueRect: .init(cx: 0.14, cy: 0.74, w: 0.26, h: 0.26), safeRect: .init(cx: 0.55, cy: 0.64, w: 0.22, h: 0.28), doorRect: .init(cx: 0.81, cy: 0.48, w: 0.18, h: 0.44), toolX: 0.26, toolY: 0.68),
        VaultSceneTemplate(id: "v_mayan", imageName: "v_mayan", name: LText("Obsidian Jungle Temple", "黑曜雨林神殿"), clueSpotName: LText("Explorer Stone Altar", "探险石雕祭台"), safeSpotName: LText("Jade Sun-Disc Chest", "翡翠日轮秘箱"), doorSpotName: LText("Concentric Temple Gate", "同心石环神门"), accentHex: "5FD18C", clueRect: .init(cx: 0.20, cy: 0.72, w: 0.28, h: 0.26), safeRect: .init(cx: 0.50, cy: 0.64, w: 0.18, h: 0.28), doorRect: .init(cx: 0.82, cy: 0.52, w: 0.20, h: 0.54), toolX: 0.36, toolY: 0.78),
        VaultSceneTemplate(id: "v_orient", imageName: "v_orient", name: LText("Imperial Jade Vault", "古韵漆金茶阁"), clueSpotName: LText("Rosewood Tea Desk", "红木香茗案"), safeSpotName: LText("Lacquer Jade Box", "黑漆玉锁机关盒"), doorSpotName: LText("Circular Moon Gate", "满月青铜环门"), accentHex: "D66E5A", clueRect: .init(cx: 0.19, cy: 0.78, w: 0.30, h: 0.24), safeRect: .init(cx: 0.56, cy: 0.70, w: 0.18, h: 0.26), doorRect: .init(cx: 0.82, cy: 0.56, w: 0.24, h: 0.46), toolX: 0.36, toolY: 0.70),
        VaultSceneTemplate(id: "v_arctic", imageName: "v_arctic", name: LText("Polar Expedition Cabin", "极光冰船舰长室"), clueSpotName: LText("Sextant Chart Desk", "六分仪航海桌"), safeSpotName: LText("Expedition Cipher Chest", "极地铁箍密码箱"), doorSpotName: LText("Frosted Hull Door", "霜结船舱门"), accentHex: "6EE2D4", clueRect: .init(cx: 0.16, cy: 0.74, w: 0.28, h: 0.26), safeRect: .init(cx: 0.56, cy: 0.68, w: 0.22, h: 0.32), doorRect: .init(cx: 0.87, cy: 0.50, w: 0.16, h: 0.58), toolX: 0.34, toolY: 0.68),
        VaultSceneTemplate(id: "v_prison", imageName: "v_prison", name: LText("Alcatraz Iron Cellblock", "恶魔岛铁牢秘室"), clueSpotName: LText("Steel Cell Desk", "铁壁囚室桌"), safeSpotName: LText("Warden's Lock Console", "典狱长机关台"), doorSpotName: LText("Barred Steel Cell Door", "重型铁栅囚门"), accentHex: "90A4AE", clueRect: .init(cx: 0.14, cy: 0.72, w: 0.24, h: 0.28), safeRect: .init(cx: 0.50, cy: 0.62, w: 0.20, h: 0.32), doorRect: .init(cx: 0.86, cy: 0.56, w: 0.16, h: 0.56), toolX: 0.26, toolY: 0.62),
        VaultSceneTemplate(id: "v_bunker", imageName: "v_bunker", name: LText("Cold-War Cipher Bunker", "冷战密电掩体"), clueSpotName: LText("Enigma Rotor Desk", "转子密码机桌"), safeSpotName: LText("Analog Relay Console", "模拟继电控台"), doorSpotName: LText("Circular Blast Door", "圆形防爆巨门"), accentHex: "8BC34A", clueRect: .init(cx: 0.14, cy: 0.74, w: 0.26, h: 0.28), safeRect: .init(cx: 0.57, cy: 0.70, w: 0.24, h: 0.32), doorRect: .init(cx: 0.86, cy: 0.54, w: 0.20, h: 0.46), toolX: 0.34, toolY: 0.72),
        VaultSceneTemplate(id: "v_observatory", imageName: "v_observatory", name: LText("Celestial Orrery Dome", "星穹永恒天球台"), clueSpotName: LText("Astronomer's Desk", "星象观测书桌"), safeSpotName: LText("Chronosphere Pedestal", "永恒时计机关台"), doorSpotName: LText("Starlight Astrolabe Door", "星光星盘秘门"), accentHex: "F6C762", clueRect: .init(cx: 0.16, cy: 0.78, w: 0.28, h: 0.26), safeRect: .init(cx: 0.50, cy: 0.68, w: 0.24, h: 0.34), doorRect: .init(cx: 0.86, cy: 0.54, w: 0.18, h: 0.52), toolX: 0.32, toolY: 0.74)
    ]

    // 10x10 Scene Matrix: Rooms 1..30 = 30/30 unique! Every chapter = 10/10 unique! All 10 Bosses = 10/10 unique!
    static let chapterSceneMatrix: [[Int]] = [
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],           // Ch 1: Boss 10 = v_bank (9)
        [10, 11, 12, 13, 14, 15, 16, 17, 18, 19], // Ch 2: Boss 20 = v_cathedral (19)
        [20, 21, 29, 23, 24, 25, 26, 27, 28, 22], // Ch 3: Boss 30 = v_lighthouse (22)
        [13, 1, 16, 5, 11, 26, 2, 15, 17, 27],    // Ch 4: Boss 40 = v_prison (27)
        [12, 18, 0, 14, 25, 6, 10, 3, 7, 28],     // Ch 5: Boss 50 = v_bunker (28)
        [15, 8, 4, 26, 1, 17, 10, 12, 25, 23],    // Ch 6: Boss 60 = v_egypt (23)
        [16, 22, 5, 18, 13, 2, 11, 26, 0, 20],    // Ch 7: Boss 70 = v_submarine (20)
        [3, 10, 14, 7, 23, 6, 15, 19, 8, 24],     // Ch 8: Boss 80 = v_mayan (24)
        [5, 16, 18, 13, 22, 1, 12, 20, 11, 21],   // Ch 9: Boss 90 = v_airship (21)
        [9, 19, 27, 28, 23, 20, 24, 21, 8, 29]    // Ch 10: Boss 100 = v_observatory (29)
    ]

    // Each chapter uses 10 distinct primary mechanics (zero repeats inside any chapter!)
    private static let verifiedSchedules: [[VaultPuzzleKind]] = [
        [.deductionPick, .pipeConnect, .algebraLock, .mazeGrid, .wordLock, .sequenceLock, .gearSync, .balanceSum, .organNotes, .cipherLock],
        [.algebraLock, .gearSync, .lightsOut, .deductionPick, .runeSequence, .pipeConnect, .mirrorMatrix, .mazeGrid, .wordLock, .sequenceLock],
        [.sequenceLock, .mazeGrid, .cipherLock, .balanceSum, .pipeConnect, .organNotes, .lightsOut, .runeSequence, .mirrorMatrix, .algebraLock],
        [.wordLock, .pipeConnect, .deductionPick, .gearSync, .algebraLock, .mazeGrid, .lightsOut, .balanceSum, .runeSequence, .cipherLock],
        [.cipherLock, .lightsOut, .sequenceLock, .pipeConnect, .mirrorMatrix, .gearSync, .deductionPick, .organNotes, .mazeGrid, .wordLock],
        [.algebraLock, .mazeGrid, .runeSequence, .balanceSum, .gearSync, .cipherLock, .pipeConnect, .lightsOut, .organNotes, .sequenceLock],
        [.sequenceLock, .gearSync, .cipherLock, .pipeConnect, .deductionPick, .mirrorMatrix, .mazeGrid, .algebraLock, .balanceSum, .wordLock],
        [.wordLock, .lightsOut, .algebraLock, .mazeGrid, .organNotes, .pipeConnect, .runeSequence, .cipherLock, .gearSync, .sequenceLock],
        [.deductionPick, .algebraLock, .pipeConnect, .mirrorMatrix, .cipherLock, .gearSync, .balanceSum, .wordLock, .mazeGrid, .sequenceLock],
        [.organNotes, .cipherLock, .lightsOut, .runeSequence, .algebraLock, .pipeConnect, .balanceSum, .sequenceLock, .gearSync, .wordLock]
    ]

    // Tools & Keys rotating per scene flavor
    private static let toolPool: [(LText, String)] = [
        (LText("Brass Loupe", "黄铜放大镜"), "magnifyingglass"),
        (LText("UV Prism Lens", "紫外棱镜片"), "diamond.fill"),
        (LText("Cipher Caliper", "密码游标尺"), "ruler.fill"),
        (LText("Skeleton Pick", "万能黄铜钩"), "wrench.and.screwdriver.fill"),
        (LText("Wax Seal Knife", "火漆拆信刀"), "scissors"),
        (LText("Magnetic Compass", "精铜罗盘仪"), "safari.fill"),
        (LText("Tuning Fork", "黄铜定音叉"), "tuningfork"),
        (LText("Oil Lantern", "古董煤油灯"), "flame.fill"),
        (LText("Brass Wrench", "铸铜扳手"), "wrench.adjustable.fill"),
        (LText("Decoding Stencil", "镂空破译板"), "square.grid.3x3")
    ]

    private static let keyNames: [LText] = [
        LText("Horologist's Vault Key", "钟表师金库匙"),
        LText("Gilded Guild Key", "行会鎏金秘匙"),
        LText("Expedition Seal Key", "远征印章密钥"),
        LText("Warden's Master Key", "典狱长总钥匙"),
        LText("Cipher Core Token", "密电核心令牌"),
        LText("Pharaoh Scarab Key", "法老圣甲虫匙"),
        LText("Nautilus Hatch Key", "深潜舱门总匙"),
        LText("Obsidian Sun Key", "黑曜日轮圣匙"),
        LText("Skyship Captain Key", "飞艇舰长秘匙"),
        LText("Eternal Chronosphere Key", "永恒时计总密钥")
    ]

    // MARK: - All 100 Rooms Built Deterministically

    static let allRooms: [VaultRoomSpec] = (1...100).map { buildRoom($0) }

    static func room(_ number: Int) -> VaultRoomSpec {
        let clamped = max(1, min(100, number))
        return allRooms[clamped - 1]
    }

    private static func buildRoom(_ number: Int) -> VaultRoomSpec {
        let chIdx = (number - 1) / 10 // 0..9
        let slot = (number - 1) % 10  // 0..9
        let isBoss = (slot == 9)
        let tier = VaultDifficultyTier.forRoom(number)
        let sceneIdx = chapterSceneMatrix[chIdx][slot]
        let scene = scenes[sceneIdx]
        let primaryKind = verifiedSchedules[chIdx][slot]

        // Assign Room Flow (4 distinct archetypes; progressive Dual-Lock scaling!)
        let isDualLock: Bool = {
            if isBoss { return true }
            if tier == .infiltrator && (slot == 2 || slot == 7) { return true } // Ch 7-8: slots 2, 7, 9
            if tier == .grandmaster && (slot == 1 || slot == 4 || slot == 7) { return true } // Ch 9-10: slots 1, 4, 7, 9
            return false
        }()

        let flow: VaultRoomFlow
        if isDualLock {
            flow = .dualLockCraft
        } else if primaryKind == .pipeConnect || primaryKind == .gearSync || primaryKind == .mazeGrid || primaryKind == .balanceSum || (primaryKind == .lightsOut && chIdx >= 2) {
            flow = .directMechanism
        } else if slot % 2 == 0 {
            flow = .toolClueSafe
        } else {
            flow = .clueSynthesis
        }

        let primary = makePuzzle(kind: primaryKind, chIdx: chIdx, variant: (chIdx + slot) % 10, isBoss: isBoss)

        var secondary: VaultPuzzleSpec? = nil
        if flow == .dualLockCraft {
            // Secondary mechanism is ALWAYS a tactile contraption disjoint from primary!
            let tactileKinds: [VaultPuzzleKind] = [.pipeConnect, .gearSync, .mazeGrid, .lightsOut]
            let secKind = tactileKinds[(chIdx + slot) % tactileKinds.count]
            let secCh = (chIdx + (isBoss ? 0 : 1)) % 10
            // Ensure coupled lightsOut if secKind == .lightsOut
            let effectiveSecCh = (secKind == .lightsOut && secCh < 2) ? secCh + 2 : secCh
            secondary = makePuzzle(kind: secKind, chIdx: effectiveSecCh, variant: effectiveSecCh, isBoss: false)
        }

        let tool = toolPool[(number - 1) % toolPool.count]
        let keyBase = keyNames[chIdx]
        let roomTitle = isBoss
            ? LText("Vault #\(number) · Boss: \(scene.name.en)", "第 \(number) 室 · 首领：\(scene.name.zh)")
            : LText("Vault #\(number) · \(scene.name.en)", "第 \(number) 室 · \(scene.name.zh)")

        return VaultRoomSpec(
            number: number,
            chapter: chIdx + 1,
            slotInChapter: slot,
            isBoss: isBoss,
            tier: tier,
            flow: flow,
            scene: scene,
            roomTitle: roomTitle,
            toolName: tool.0,
            toolSymbol: tool.1,
            keyName: keyBase,
            keyHalfAName: LText("Relic Key Bow (A)", "秘钥柄部 (A)"),
            keyHalfBName: LText("Relic Key Blade (B)", "秘钥齿部 (B)"),
            primaryPuzzle: primary,
            secondaryPuzzle: secondary
        )
    }

    // MARK: - 13 Adult Puzzle Banks (10 Escalating Chapters Each!)

    private static func makePuzzle(kind: VaultPuzzleKind, chIdx: Int, variant: Int, isBoss: Bool) -> VaultPuzzleSpec {
        let idx = max(0, min(9, chIdx))
        switch kind {
        case .cipherLock:    return cipherBank[idx]
        case .algebraLock:   return algebraBank[idx]
        case .sequenceLock:  return sequenceBank[idx]
        case .wordLock:      return wordBank[idx]
        case .pipeConnect:   return pipeBank[idx]
        case .gearSync:      return gearBank[idx]
        case .mazeGrid:      return mazeBank[idx]
        case .lightsOut:     return lightsBank[idx]
        case .runeSequence:  return runeBank[idx]
        case .balanceSum:    return balanceBank[idx]
        case .organNotes:    return organBank[idx]
        case .deductionPick: return deductionBank[idx]
        case .mirrorMatrix:  return mirrorBank[idx]
        }
    }

    // 1. CIPHER LOCK (3->4 digit rollers; Roman, Clock, A1Z26, Caesar, Polybius, Morse, Prime-index)
    private static let cipherBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .cipherLock,
            title: LText("Roman Numeral Seal", "罗马数字火漆锁"),
            prompt: LText("Decode the 3 Roman numerals into digits.", "将 3 组罗马数字译为密码滚轮数字。"),
            clueBody: LText("Engraved ledger stamp:\nIV  ·  IX  ·  VI\n(Read Left → Right)", "账册铜印铭文：\nIV  ·  IX  ·  VI\n（从左至右读取）"),
            hintNudge: LText("IV = 4, IX = 9, VI = 6.", "IV=4，IX=9，VI=6。"),
            hintSolution: LText("Dial 4 - 9 - 6.", "拨至 4 - 9 - 6。"),
            digitsAnswer: [4, 9, 6]
        ),
        VaultPuzzleSpec(
            kind: .cipherLock,
            title: LText("A1Z26 Alphabet Cipher", "字母序数密码锁"),
            prompt: LText("Convert each letter (A=1..I=9) into a digit.", "按 A=1…I=9 将字母转换为滚轮数字。"),
            clueBody: LText("Initials on the guild envelope:\nC  ·  G  ·  B  ·  H\n(A = 1, B = 2, C = 3...)", "行会信封火漆缩写：\nC  ·  G  ·  B  ·  H\n（A=1, B=2, C=3…）"),
            hintNudge: LText("C is 3rd, G is 7th, B is 2nd, H is 8th.", "C第3、G第7、B第2、H第8。"),
            hintSolution: LText("Dial 3 - 7 - 2 - 8.", "拨至 3 - 7 - 2 - 8。"),
            digitsAnswer: [3, 7, 2, 8]
        ),
        VaultPuzzleSpec(
            kind: .cipherLock,
            title: LText("Horologist's Clock Cipher", "钟面镜像时刻锁"),
            prompt: LText("Find the real time from a mirror clock reading.", "推算镜中倒影座钟对应的真实时刻。"),
            clueBody: LText("Mirror reflection shows 08:15.\nReal time = 12:00 − Mirror Time.\nEnter HHMM as 4 digits.", "镜中座钟显示 08:15。\n真实时刻 = 12:00 − 镜中时刻。\n按 4 位 HHMM 输入。"),
            hintNudge: LText("12:00 minus 08:15 equals 03:45.", "12:00 减去 08:15 等于 03:45。"),
            hintSolution: LText("Dial 0 - 3 - 4 - 5.", "拨至 0 - 3 - 4 - 5。"),
            digitsAnswer: [0, 3, 4, 5]
        ),
        VaultPuzzleSpec(
            kind: .cipherLock,
            title: LText("Caesar Shift (−2) Dials", "凯撒左移 2 位密码"),
            prompt: LText("Shift each cipher letter back by 2, then map A=1.", "将每个密文字母向前退 2 位，再按 A=1 转为数字。"),
            clueBody: LText("Intercepted noir cable:\nH  ·  D  ·  K  ·  F\nShift backward 2 letters (e.g. C→A=1).", "截获密电：\nH  ·  D  ·  K  ·  F\n每字母前移 2 位后再换算 A=1。"),
            hintNudge: LText("H→F(6), D→B(2), K→I(9), F→D(4).", "H→F(6)，D→B(2)，K→I(9)，F→D(4)。"),
            hintSolution: LText("Dial 6 - 2 - 9 - 4.", "拨至 6 - 2 - 9 - 4。"),
            digitsAnswer: [6, 2, 9, 4]
        ),
        VaultPuzzleSpec(
            kind: .cipherLock,
            title: LText("Morse Dot-Dash Count", "莫尔斯电码脉冲锁"),
            prompt: LText("Decode the 4 Morse digits into the lock.", "将 4 组莫尔斯数字电码译入密码滚轮。"),
            clueBody: LText("Bunker radio tape:\n··−−−  |  −−−−·  |  ····−  |  −····\n(Standard International Morse 0–9)", "掩体电台纸带：\n··−−− | −−−−· | ····− | −····\n（标准莫尔斯数字：点开头数点，划开头 5+划数）"),
            hintNudge: LText("··−−−=2, −−−−·=9, ····−=4, −····=6.", "··−−−=2，−−−−·=9，····−=4，−····=6。"),
            hintSolution: LText("Dial 2 - 9 - 4 - 6.", "拨至 2 - 9 - 4 - 6。"),
            digitsAnswer: [2, 9, 4, 6]
        ),
        VaultPuzzleSpec(
            kind: .cipherLock,
            title: LText("Atbash Mirror Cipher", "阿特巴什倒序密码"),
            prompt: LText("Invert Z=1, Y=2, X=3... to extract the 4 digits.", "按倒序字母表 Z=1, Y=2, X=3… 破译 4 位密码。"),
            clueBody: LText("Papyrus cipher cartouche:\nS  ·  V  ·  X  ·  R\nRule: Z=1, Y=2, X=3, W=4, V=5, U=6, T=7, S=8, R=9.", "莎草纸倒序铭文：\nS  ·  V  ·  X  ·  R\n规则：Z=1, Y=2, X=3 … R=9。"),
            hintNudge: LText("S=8, V=5, X=3, R=9.", "S=8，V=5，X=3，R=9。"),
            hintSolution: LText("Dial 8 - 5 - 3 - 9.", "拨至 8 - 5 - 3 - 9。"),
            digitsAnswer: [8, 5, 3, 9]
        ),
        VaultPuzzleSpec(
            kind: .cipherLock,
            title: LText("Compass Bearing Code", "航海罗盘方位密码"),
            prompt: LText("Divide each compass degree by 45° to get 0–7.", "将 4 组罗盘方位角各除以 45° 得到密码。"),
            clueBody: LText("Submarine helm log:\nSE (135°) · W (270°) · NE (45°) · NW (315°)\nCode = Bearing ÷ 45", "潜艇航向日志：\n东南 135° · 西 270° · 东北 45° · 西北 315°\n每位密码 = 角度 ÷ 45。"),
            hintNudge: LText("135/45=3, 270/45=6, 45/45=1, 315/45=7.", "135÷45=3，270÷45=6，45÷45=1，315÷45=7。"),
            hintSolution: LText("Dial 3 - 6 - 1 - 7.", "拨至 3 - 6 - 1 - 7。"),
            digitsAnswer: [3, 6, 1, 7]
        ),
        VaultPuzzleSpec(
            kind: .cipherLock,
            title: LText("Binary Bitstream Lock", "四组二进制位码锁"),
            prompt: LText("Convert each 4-bit binary nibble (8-4-2-1) to decimal.", "将 4 组四位二进制（权重 8-4-2-1）转为十进制。"),
            clueBody: LText("Punch-card strip:\n0111 · 0101 · 1001 · 0011\n(Weights from left: 8, 4, 2, 1)", "穿孔纸带电码：\n0111 · 0101 · 1001 · 0011\n（从左到右位权为 8、4、2、1）"),
            hintNudge: LText("0111=7, 0101=5, 1001=9, 0011=3.", "0111=7，0101=5，1001=9，0011=3。"),
            hintSolution: LText("Dial 7 - 5 - 9 - 3.", "拨至 7 - 5 - 9 - 3。"),
            digitsAnswer: [7, 5, 9, 3]
        ),
        VaultPuzzleSpec(
            kind: .cipherLock,
            title: LText("Polybius Tap Grid", "波利比奥斯方阵锁"),
            prompt: LText("Read Row & Col (1–5) for letters G and Q.", "在 5×5 密码表（I/J合并）中查出 G 与 Q 的行列坐标。"),
            clueBody: LText("5×5 Polybius (A–E row 1, F–K[I=J] row 2, L–P row 3, Q–U row 4):\nEnter (Row,Col) of G, then (Row,Col) of Q.", "5×5 方阵（第1行A-E，第2行F-K含I/J合并，第3行L-P，第4行Q-U）：\n依次输入 G 与 Q 的（行,列）坐标。"),
            hintNudge: LText("G is Row 2 Col 2 (2,2); Q is Row 4 Col 1 (4,1).", "G 在第 2 行第 2 列；Q 在第 4 行第 1 列。"),
            hintSolution: LText("Dial 2 - 2 - 4 - 1.", "拨至 2 - 2 - 4 - 1。"),
            digitsAnswer: [2, 2, 4, 1]
        ),
        VaultPuzzleSpec(
            kind: .cipherLock,
            title: LText("Chronosphere Modulo Key", "宗师模运算密码锁"),
            prompt: LText("Compute each expression mod 10 to unlock.", "分别计算 4 组算式对 10 取余（个位数）。"),
            clueBody: LText("Vance's Master Theorem:\n① 3⁴ mod 10\n② 7² mod 10\n③ 2⁵ mod 10\n④ (13 × 17) mod 10", "范斯的终极数论手稿：\n① 3⁴ 的个位\n② 7² 的个位\n③ 2⁵ 的个位\n④ 13×17 的个位"),
            hintNudge: LText("81→1, 49→9, 32→2, 221→1.", "81取1，49取9，32取2，221取1。"),
            hintSolution: LText("Dial 1 - 9 - 2 - 1.", "拨至 1 - 9 - 2 - 1。"),
            digitsAnswer: [1, 9, 2, 1]
        )
    ]

    // 2. ALGEBRA LOCK (Escalating 2-var -> 3-var -> 4-var symbolic equation systems)
    private static let algebraBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .algebraLock,
            title: LText("Brass Ledger Equations", "账本联立方程锁"),
            prompt: LText("Solve for ◆, ▲, ★ and dial them in order.", "解出 ◆、▲、★ 三个未知数并按序拨动滚轮。"),
            clueBody: LText("◆ + ◆ = 14\n◆ + ▲ = 12\n▲ × ★ = 15\nEnter: ◆ · ▲ · ★", "◆ + ◆ = 14\n◆ + ▲ = 12\n▲ × ★ = 15\n按序输入：◆ · ▲ · ★"),
            hintNudge: LText("◆=7, so ▲=12−7=5, and ★=15÷5=3.", "◆=7，故 ▲=5，★=15÷5=3。"),
            hintSolution: LText("Dial 7 - 5 - 3.", "拨至 7 - 5 - 3。"),
            digitsAnswer: [7, 5, 3]
        ),
        VaultPuzzleSpec(
            kind: .algebraLock,
            title: LText("Guild Ratio Vault", "行会比例方程锁"),
            prompt: LText("Deduce A, B, C from the 3 brass equations.", "联立三组黄铜方程求解 A、B、C。"),
            clueBody: LText("A × 3 = 18\nA + B = 15\nB − C = 5\nEnter: A · B · C", "A × 3 = 18\nA + B = 15\nB − C = 5\n按序输入：A · B · C"),
            hintNudge: LText("A=6, B=9, C=4.", "A=6，B=9，C=4。"),
            hintSolution: LText("Dial 6 - 9 - 4.", "拨至 6 - 9 - 4。"),
            digitsAnswer: [6, 9, 4]
        ),
        VaultPuzzleSpec(
            kind: .algebraLock,
            title: LText("Triangular Sum System", "三角联立方程锁"),
            prompt: LText("Solve the simultaneous 3-symbol system.", "求解三元联立方程组。"),
            clueBody: LText("X + Y = 11\nY + Z = 13\nX + Z = 10\nEnter: X · Y · Z", "X + Y = 11\nY + Z = 13\nX + Z = 10\n按序输入：X · Y · Z"),
            hintNudge: LText("Sum all three: 2(X+Y+Z)=34 ⇒ X+Y+Z=17. Subtract each!", "三式相加得 X+Y+Z=17，分别相减即得解。"),
            hintSolution: LText("X=4, Y=7, Z=6 → Dial 4 - 7 - 6.", "X=4, Y=7, Z=6 → 拨至 4 - 7 - 6。"),
            digitsAnswer: [4, 7, 6]
        ),
        VaultPuzzleSpec(
            kind: .algebraLock,
            title: LText("Weighted Brass System", "加权联立密码锁"),
            prompt: LText("Solve the weighted equations for P, Q, R.", "解出加权方程中的 P、Q、R。"),
            clueBody: LText("2P + Q = 19\nP + Q = 11\nQ × R = 21\nEnter: P · Q · R", "2P + Q = 19\nP + Q = 11\nQ × R = 21\n按序输入：P · Q · R"),
            hintNudge: LText("Subtract row 2 from row 1: P=8, so Q=3, R=7.", "一式减二式得 P=8，进而 Q=3，R=7。"),
            hintSolution: LText("Dial 8 - 3 - 7.", "拨至 8 - 3 - 7。"),
            digitsAnswer: [8, 3, 7]
        ),
        VaultPuzzleSpec(
            kind: .algebraLock,
            title: LText("Quadratic Relic Lock", "平方数方程密码"),
            prompt: LText("Solve for positive digits A, B, C.", "求出正整数 A、B、C 并输入。"),
            clueBody: LText("A² = 25\nA × B = 45\nB − C² = 5\nEnter: A · B · C", "A² = 25\nA × B = 45\nB − C² = 5\n按序输入：A · B · C"),
            hintNudge: LText("A=5, B=9, C²=4 ⇒ C=2.", "A=5，B=9，C²=4 故 C=2。"),
            hintSolution: LText("Dial 5 - 9 - 2.", "拨至 5 - 9 - 2。"),
            digitsAnswer: [5, 9, 2]
        ),
        VaultPuzzleSpec(
            kind: .algebraLock,
            title: LText("Pharaoh's 4-Seal System", "法老四元方程锁"),
            prompt: LText("Solve for 4 single-digit values A, B, C, D.", "求解四元密码 A、B、C、D。"),
            clueBody: LText("A + B = 13   &   A − B = 3\nB × C = 35\nC + D = 16\nEnter: A · B · C · D", "A + B = 13 且 A − B = 3\nB × C = 35\nC + D = 16\n按序输入：A · B · C · D"),
            hintNudge: LText("A=8, B=5, C=7, D=9.", "A=8，B=5，C=7，D=9。"),
            hintSolution: LText("Dial 8 - 5 - 7 - 9.", "拨至 8 - 5 - 7 - 9。"),
            digitsAnswer: [8, 5, 7, 9]
        ),
        VaultPuzzleSpec(
            kind: .algebraLock,
            title: LText("Nautilus Depth Matrix", "深潜四元联立锁"),
            prompt: LText("Deduce digits A, B, C, D from 4 constraints.", "联立 4 个约束条件解出 A、B、C、D。"),
            clueBody: LText("3A − B = 19\nA + B = 9\nC = B × 3\nD = C + 2\nEnter: A · B · C · D", "3A − B = 19\nA + B = 9\nC = B × 3\nD = C + 2\n按序输入：A · B · C · D"),
            hintNudge: LText("Add rows 1+2: 4A=28 ⇒ A=7, B=2, C=6, D=8.", "前两式相加得 4A=28 → A=7, B=2, C=6, D=8。"),
            hintSolution: LText("Dial 7 - 2 - 6 - 8.", "拨至 7 - 2 - 6 - 8。"),
            digitsAnswer: [7, 2, 6, 8]
        ),
        VaultPuzzleSpec(
            kind: .algebraLock,
            title: LText("Temple Factor Cipher", "神殿乘积方程锁"),
            prompt: LText("Find distinct digits W, X, Y, Z.", "求解互异的一位数 W、X、Y、Z。"),
            clueBody: LText("W × X = 24  (W < X)\nX × Y = 48\nY + Z = 15\nW + X + Y + Z = 25\nEnter: W · X · Y · Z", "W × X = 24（且 W < X）\nX × Y = 48\nY + Z = 15\n四数之和为 25，输入 W·X·Y·Z"),
            hintNudge: LText("W+X = 25−15 = 10 & W×X = 24 ⇒ W=4, X=6, so Y=8, Z=7.", "W+X=10 且 W×X=24 得 W=4, X=6，进而 Y=8, Z=7。"),
            hintSolution: LText("Dial 4 - 6 - 8 - 7.", "拨至 4 - 6 - 8 - 7。"),
            digitsAnswer: [4, 6, 8, 7]
        ),
        VaultPuzzleSpec(
            kind: .algebraLock,
            title: LText("Airship Pressure System", "飞艇压差四元锁"),
            prompt: LText("Solve the 4-variable linear system.", "求解四元线性方程组。"),
            clueBody: LText("A + B + C = 16\nA + B = 10\nB + C = 9\nD = A − B + 5\nEnter: A · B · C · D", "A + B + C = 16\nA + B = 10\nB + C = 9\nD = A − B + 5\n按序输入：A · B · C · D"),
            hintNudge: LText("C=6, A=7, B=3, D=7−3+5=9.", "C=6，A=7，B=3，D=9。"),
            hintSolution: LText("Dial 7 - 3 - 6 - 9.", "拨至 7 - 3 - 6 - 9。"),
            digitsAnswer: [7, 3, 6, 9]
        ),
        VaultPuzzleSpec(
            kind: .algebraLock,
            title: LText("Grandmaster Diophantine", "宗师不定方程锁"),
            prompt: LText("Solve for unique single digits A, B, C, D.", "联立方程求出唯一的一位数解 A、B、C、D。"),
            clueBody: LText("2A + 3B = 25   (A > B)\nA − B = 5\nC² − A = 17\nD = (A × B) − 20\nEnter: A · B · C · D", "2A + 3B = 25（A > B）\nA − B = 5\nC² − A = 17\nD = (A × B) − 20\n按序输入：A · B · C · D"),
            hintNudge: LText("A=8, B=3 (16+9=25); C²=25 ⇒ C=5; D=24−20=4.", "A=8, B=3；C²=25 得 C=5；D=24−20=4。"),
            hintSolution: LText("Dial 8 - 3 - 5 - 4.", "拨至 8 - 3 - 5 - 4。"),
            digitsAnswer: [8, 3, 5, 4]
        )
    ]

    // 3. SEQUENCE LOCK (2- or 3-digit rollers: Fibonacci, primes, squares±k, ×2+k, alternating)
    private static let sequenceBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .sequenceLock,
            title: LText("Fibonacci Brass Reel", "斐波那契数列锁"),
            prompt: LText("Find the next 2-digit term in the series.", "推算数列下一项（两位数）并拨动滚轮。"),
            clueBody: LText("Engraved progression:\n3,  5,  8,  13,  21,  [ ?? ]", "黄铜镌刻数列：\n3,  5,  8,  13,  21,  [ ?? ]"),
            hintNudge: LText("Each term is the sum of the previous two: 13 + 21.", "每项为前两项之和：13 + 21。"),
            hintSolution: LText("Dial 3 - 4 (34).", "拨至 3 - 4（34）。"),
            digitsAnswer: [3, 4]
        ),
        VaultPuzzleSpec(
            kind: .sequenceLock,
            title: LText("Second-Difference Series", "二阶等差数列锁"),
            prompt: LText("Compute the missing 2-digit number.", "分析相邻差值规律，求出缺失项。"),
            clueBody: LText("Guild ledger sequence:\n4,  7,  12,  19,  28,  [ ?? ]", "行会账簿数列：\n4,  7,  12,  19,  28,  [ ?? ]"),
            hintNudge: LText("Differences increase by +2 each step: +3, +5, +7, +9, +11.", "相邻差为 +3, +5, +7, +9, +11。"),
            hintSolution: LText("28 + 11 = 39 → Dial 3 - 9.", "28 + 11 = 39 → 拨至 3 - 9。"),
            digitsAnswer: [3, 9]
        ),
        VaultPuzzleSpec(
            kind: .sequenceLock,
            title: LText("Doubling Offset Series", "倍增偏移数列锁"),
            prompt: LText("Predict the next 2-digit value.", "推算递推数列的下一项。"),
            clueBody: LText("Expedition log:\n2,  5,  11,  23,  47,  [ ?? ]", "远征手札数列：\n2,  5,  11,  23,  47,  [ ?? ]"),
            hintNudge: LText("Rule: multiply by 2 and add 1 (47 × 2 + 1).", "规律：前项 × 2 + 1（47 × 2 + 1）。"),
            hintSolution: LText("47 × 2 + 1 = 95 → Dial 9 - 5.", "47×2+1=95 → 拨至 9 - 5。"),
            digitsAnswer: [9, 5]
        ),
        VaultPuzzleSpec(
            kind: .sequenceLock,
            title: LText("Prime-Gap Progression", "素数增量数列锁"),
            prompt: LText("Find the next 2-digit term.", "找出按素数递增的下一项。"),
            clueBody: LText("Cellblock cipher scratch:\n5,  7,  10,  15,  22,  33,  [ ?? ]", "囚室墙面刻痕：\n5,  7,  10,  15,  22,  33,  [ ?? ]"),
            hintNudge: LText("Differences are consecutive primes: +2, +3, +5, +7, +11, +13.", "差值依次为连续素数：+2, +3, +5, +7, +11, +13。"),
            hintSolution: LText("33 + 13 = 46 → Dial 4 - 6.", "33 + 13 = 46 → 拨至 4 - 6。"),
            digitsAnswer: [4, 6]
        ),
        VaultPuzzleSpec(
            kind: .sequenceLock,
            title: LText("Cubic Offset Sequence", "立方偏移数列锁"),
            prompt: LText("Compute the 3-digit missing term.", "推算缺失的三位数项。"),
            clueBody: LText("Bunker math strip:\n2,  9,  28,  65,  [ ??? ]\n(Hint: compare with cubes 1³, 2³, 3³...)", "掩体演算纸带：\n2,  9,  28,  65,  [ ??? ]\n（提示：对照立方数 1³, 2³, 3³…）"),
            hintNudge: LText("Formula is n³ + 1. For n = 5: 5³ + 1 = 126.", "通项为 n³ + 1，n=5 时为 125 + 1 = 126。"),
            hintSolution: LText("Dial 1 - 2 - 6 (126).", "拨至 1 - 2 - 6（126）。"),
            digitsAnswer: [1, 2, 6]
        ),
        VaultPuzzleSpec(
            kind: .sequenceLock,
            title: LText("Tribonacci Chamber", "三项递推数列锁"),
            prompt: LText("Find the 3-digit next number.", "算出三项和递推数列的下一项（三位数）。"),
            clueBody: LText("Pharaoh's step stones:\n2,  4,  7,  13,  24,  44,  81,  [ ??? ]", "墓室阶梯数刻：\n2,  4,  7,  13,  24,  44,  81,  [ ??? ]"),
            hintNudge: LText("Each term equals the sum of the previous THREE terms: 24 + 44 + 81.", "每项为前三项之和：24 + 44 + 81。"),
            hintSolution: LText("24 + 44 + 81 = 149 → Dial 1 - 4 - 9.", "24+44+81=149 → 拨至 1 - 4 - 9。"),
            digitsAnswer: [1, 4, 9]
        ),
        VaultPuzzleSpec(
            kind: .sequenceLock,
            title: LText("Alternating Dual Stream", "双轨交错数列锁"),
            prompt: LText("Enter the next two terms [A][B] as 3 digits.", "找出双轨交错数列的下一个三位数项。"),
            clueBody: LText("Nautilus sonar pulses:\n3,  8,  18,  38,  78,  [ ??? ]", "声纳脉冲读数：\n3,  8,  18,  38,  78,  [ ??? ]"),
            hintNudge: LText("Rule: × 2 + 2 each step (78 × 2 + 2).", "规律：前项 × 2 + 2（78 × 2 + 2）。"),
            hintSolution: LText("78 × 2 + 2 = 158 → Dial 1 - 5 - 8.", "78×2+2=158 → 拨至 1 - 5 - 8。"),
            digitsAnswer: [1, 5, 8]
        ),
        VaultPuzzleSpec(
            kind: .sequenceLock,
            title: LText("Factorial Minus Index", "阶乘递推数列锁"),
            prompt: LText("Decode the 3-digit master sequence term.", "推算高阶乘积数列的下一项（三位数）。"),
            clueBody: LText("Obsidian glyphs:\n1,  2,  6,  24,  120,  [ ??? ]", "黑曜石阶梯铭文：\n1,  2,  6,  24,  120,  [ ??? ]"),
            hintNudge: LText("Factorials: 1!, 2!, 3!, 4!, 5!, next is 6! = 120 × 6.", "连续阶乘：1! 到 5!，下一项 6! = 120 × 6。"),
            hintSolution: LText("6! = 720 → Dial 7 - 2 - 0.", "6! = 720 → 拨至 7 - 2 - 0。"),
            digitsAnswer: [7, 2, 0]
        ),
        VaultPuzzleSpec(
            kind: .sequenceLock,
            title: LText("Prime-Square Series", "素数平方数列锁"),
            prompt: LText("Compute the next 3-digit vault number.", "求出素数平方数列的下一项（三位数）。"),
            clueBody: LText("Airship log:\n4,  9,  25,  49,  121,  169,  [ ??? ]", "飞艇高度密表：\n4,  9,  25,  49,  121,  169,  [ ??? ]"),
            hintNudge: LText("Squares of primes: 2², 3², 5², 7², 11², 13², next is 17².", "连续素数的平方：2², 3², 5², 7², 11², 13²，下一项 17²。"),
            hintSolution: LText("17² = 289 → Dial 2 - 8 - 9.", "17² = 289 → 拨至 2 - 8 - 9。"),
            digitsAnswer: [2, 8, 9]
        ),
        VaultPuzzleSpec(
            kind: .sequenceLock,
            title: LText("Grandmaster Recurrence", "宗师二阶倍增锁"),
            prompt: LText("Deduce the final 3-digit Chronosphere term.", "解出永恒时计的终极递推三位数。"),
            clueBody: LText("Chronosphere ring:\n2,  6,  14,  30,  62,  126,  [ ??? ]\n(Notice: 2ⁿ − 2)", "天球仪外环刻数：\n2,  6,  14,  30,  62,  126,  [ ??? ]\n（提示：每项均为 2ⁿ − 2）"),
            hintNudge: LText("Rule: × 2 + 2 (126 × 2 + 2 = 254, or 2⁸ − 2).", "规律：前项 × 2 + 2（126×2+2 = 254）。"),
            hintSolution: LText("Dial 2 - 5 - 4 (254).", "拨至 2 - 5 - 4（254）。"),
            digitsAnswer: [2, 5, 4]
        )
    ]

    // 4. WORD CRYPTEX (4-letter Tier 1 -> 5-letter Tier 2-5 cryptic riddles & anagrams)
    private static let wordBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .wordLock,
            title: LText("4-Ring Brass Cryptex", "四环黄铜字母筒"),
            prompt: LText("Rotate the 4 brass rings to spell the riddle's answer.", "旋转 4 枚字母环，拼出谜语答案。"),
            clueBody: LText("Riddle on the parchment:\n\"I have hands yet cannot clap, and a face that never sleeps.\"\n(4 letters — measured by every horologist)", "羊皮纸谜语：\n“我有指针却不能鼓掌，永不眠息地流逝。”\n（4个英文字母：时间）"),
            hintNudge: LText("What every clock measures: T _ M _.", "所有钟表所计量的对象：T _ M _。"),
            hintSolution: LText("Spell T - I - M - E.", "拼出 T - I - M - E。"),
            wordAnswer: "TIME"
        ),
        VaultPuzzleSpec(
            kind: .wordLock,
            title: LText("Alchemist's Element Cryptex", "炼金元素字母筒"),
            prompt: LText("Spell the noble metal (symbol Au) in 4 letters.", "用 4 个英文字母拼出元素符号为 Au 的贵金属。"),
            clueBody: LText("Alchemy ledger:\nAtomic Number 79 · Symbol Au\nUnscramble: L - D - O - G", "炼金手稿：\n原子序数 79 · 符号 Au\n重排字母：L - D - O - G"),
            hintNudge: LText("Au is the chemical symbol for GOLD.", "Au 对应的英文金属名称是 GOLD。"),
            hintSolution: LText("Spell G - O - L - D.", "拼出 G - O - L - D。"),
            wordAnswer: "GOLD"
        ),
        VaultPuzzleSpec(
            kind: .wordLock,
            title: LText("Acrostic Cryptex (5 Rings)", "五环藏头诗密码筒"),
            prompt: LText("Take the FIRST letter of each line to spell the word.", "取每行首字母拼出 5 位密钥。"),
            clueBody: LText("Vessels anchor at dawn,\nAcross unmapped tides,\nUnderneath iron clouds,\nLanterns pierce the mist,\nTreasures await the bold.", "藏头诗线索（取各行首字母）：\nVessels anchor at dawn,\nAcross unmapped tides,\nUnderneath iron clouds,\nLanterns pierce the mist,\nTreasures await the bold."),
            hintNudge: LText("First letters: V - A - U - L - T.", "每行首字母依次为 V-A-U-L-T。"),
            hintSolution: LText("Spell V - A - U - L - T.", "拼出 V - A - U - L - T。"),
            wordAnswer: "VAULT"
        ),
        VaultPuzzleSpec(
            kind: .wordLock,
            title: LText("Optician's 5-Ring Cryptex", "光学折射五环密码筒"),
            prompt: LText("Unscramble the 5-letter optical instrument.", "重排 5 个字母拼出能将白光分解为彩虹的光学器具。"),
            clueBody: LText("Curator's clue:\n\"Splits pure sunlight into seven spectral hues.\"\nLetters: M - S - I - R - P", "馆长线索：\n“将白光折射为七色彩虹的玻璃器具。”\n乱序字母：M - S - I - R - P"),
            hintNudge: LText("Starts with P, ends with M: P R _ S M.", "以 P 开头、M 结尾：棱镜（PRISM）。"),
            hintSolution: LText("Spell P - R - I - S - M.", "拼出 P - R - I - S - M。"),
            wordAnswer: "PRISM"
        ),
        VaultPuzzleSpec(
            kind: .wordLock,
            title: LText("Caesar (+1) Word Cryptex", "凯撒移位五环密筒"),
            prompt: LText("Shift EVERY letter BACK by 1 (B→A, C→B).", "将每个密文字母在字母表中向前退 1 位（B→A）。"),
            clueBody: LText("Encrypted bunker callsign:\nD - S - Z - Q - U\nDecode: shift every letter −1.", "掩体加密呼号：\nD - S - Z - Q - U\n解密规则：每个字母向前退 1 位。"),
            hintNudge: LText("D→C, S→R, Z→Y, Q→P, U→T.", "D→C, S→R, Z→Y, Q→P, U→T。"),
            hintSolution: LText("Spell C - R - Y - P - T.", "拼出 C - R - Y - P - T。"),
            wordAnswer: "CRYPT"
        ),
        VaultPuzzleSpec(
            kind: .wordLock,
            title: LText("Antiquity 5-Ring Cryptex", "文物五环字母筒"),
            prompt: LText("Decode the reverse-spelled expedition word.", "将倒写古语还原为 5 字母英文词（遗物）。"),
            clueBody: LText("Mirrored inscription on sarcophagus:\nC - I - L - E - R\nRead from RIGHT to LEFT.", "石棺镜像铭文：\nC - I - L - E - R\n从右向左逆序拼读。"),
            hintNudge: LText("Reverse CILER → R E L I C.", "倒读 CILER 即得 RELIC。"),
            hintSolution: LText("Spell R - E - L - I - C.", "拼出 R - E - L - I - C。"),
            wordAnswer: "RELIC"
        ),
        VaultPuzzleSpec(
            kind: .wordLock,
            title: LText("Horology 5-Ring Cryptex", "钟表五环字母筒"),
            prompt: LText("Decode the A1Z26 numeric code into 5 letters.", "按 A=1…Z=26 将 5 个数字译为英文单词。"),
            clueBody: LText("Submarine chronometer stamp:\n3 · 12 · 15 · 3 · 11\n(A=1, B=2, C=3 ... K=11, L=12 ... O=15)", "潜艇时计编号：\n3 · 12 · 15 · 3 · 11\n（A=1, C=3, K=11, L=12, O=15）"),
            hintNudge: LText("3=C, 12=L, 15=O, 3=C, 11=K.", "3=C, 12=L, 15=O, 3=C, 11=K。"),
            hintSolution: LText("Spell C - L - O - C - K.", "拼出 C - L - O - C - K。"),
            wordAnswer: "CLOCK"
        ),
        VaultPuzzleSpec(
            kind: .wordLock,
            title: LText("Temple Caesar (−3) Cryptex", "神殿凯撒左移 3 位密筒"),
            prompt: LText("Shift each letter FORWARD by 3 (A→D) to decode.", "将每个字母向后移 3 位（A→D）破译圣殿秘词。"),
            clueBody: LText("Carved jade cipher:\nC - I - X - J - B\nShift each letter +3 (wrap Z→A).", "玉碑铭文：\nC - I - X - J - B\n每字母后移 3 位（Z 后回绕至 A）。"),
            hintNudge: LText("C+3=F, I+3=L, X+3=A, J+3=M, B+3=E.", "C+3=F，I+3=L，X+3=A，J+3=M，B+3=E。"),
            hintSolution: LText("Spell F - L - A - M - E.", "拼出 F - L - A - M - E。"),
            wordAnswer: "FLAME"
        ),
        VaultPuzzleSpec(
            kind: .wordLock,
            title: LText("Skyship Anagram Cryptex", "飞艇变位词五环筒"),
            prompt: LText("Unscramble the 5-letter Greek finale symbol.", "重排 5 个字母拼出希腊字母表最后一个字母。"),
            clueBody: LText("Captain's log:\n\"The last letter of the Greek alphabet — the end of all journeys.\"\nLetters: G - A - M - E - O", "舰长日志：\n“希腊字母表的最后一个字母，象征一切旅途的终点。”\n乱序字母：G - A - M - E - O"),
            hintNudge: LText("Starts with O, ends with A: O M _ G A.", "以 O 开头、A 结尾：OMEGA。"),
            hintSolution: LText("Spell O - M - E - G - A.", "拼出 O - M - E - G - A。"),
            wordAnswer: "OMEGA"
        ),
        VaultPuzzleSpec(
            kind: .wordLock,
            title: LText("Grand Chronosphere Cryptex", "终极天球五环密码筒"),
            prompt: LText("Take every SECOND letter from the cipher ribbon.", "每隔一个字母抽取（第 1、3、5、7、9 位）拼出终极密词。"),
            clueBody: LText("Starlight Cipher Ribbon:\nA q E x T m H k R\nRead positions 1, 3, 5, 7, 9 (uppercase).", "星光秘带密文：\nA q E x T m H k R\n只读奇数位置的大写字母（第 1、3、5、7、9 位）。"),
            hintNudge: LText("Uppercase letters: A - E - T - H - R.", "大写字母依次为 A - E - T - H - R（以太）。"),
            hintSolution: LText("Spell A - E - T - H - R.", "拼出 A - E - T - H - R。"),
            wordAnswer: "AETHR"
        )
    ]

    // 5. PIPE CONNECT (Verified 3x3 -> 4x4 -> 5x5 brass conduit circuits)
    private static let pipeBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .pipeConnect,
            title: LText("3×3 Brass Steam Conduit", "3×3 黄铜蒸汽导管"),
            prompt: LText("Rotate pipes to route golden steam from IN (top-left) to OUT (bottom-right).", "旋转黄铜管道，将金色蒸汽从左上 IN 导通至右下 OUT。"),
            clueBody: LText("Tap any pipe tile to rotate 90° clockwise.", "点击任意管道即可顺时针旋转 90°。"),
            hintNudge: LText("Start at top-left IN pointing left-to-right, step down through center.", "从左上入口横向接入，经中央折向右下出口。"),
            hintSolution: LText("Path: (1,1)→(1,2)→(2,2)→(2,3)→(3,3)→OUT.", "路线：(1,1)→(1,2)→(2,2)→(2,3)→(3,3)→OUT。"),
            pipe: VaultPipeSpec(gridSize: 3, shapes: [0, 1, 0, 1, 1, 1, 1, 2, 1], initRots: [2, 1, 3, 2, 3, 3, 3, 2, 1], hintText: LText("Route through (1,1)-(1,2)-(2,2)-(2,3)-(3,3).", "经 (1,1)-(1,2)-(2,2)-(2,3)-(3,3) 导通。"))
        ),
        VaultPuzzleSpec(
            kind: .pipeConnect,
            title: LText("3×3 Alchemy Siphon Grid", "3×3 炼金虹吸管阵"),
            prompt: LText("Connect IN (top-left) to OUT (bottom-right).", "旋转导管，连通左上 IN 与右下 OUT。"),
            clueBody: LText("Lit golden pipes show active pressure from IN.", "亮起金光的管道代表已接通入口压力。"),
            hintNudge: LText("Drop downward immediately at (1,1) toward (2,1).", "入口 (1,1) 立即向下转至 (2,1)，再经中下导通。"),
            hintSolution: LText("Path: (1,1)→(2,1)→(2,2)→(3,2)→(3,3)→OUT.", "路线：(1,1)→(2,1)→(2,2)→(3,2)→(3,3)→OUT。"),
            pipe: VaultPipeSpec(gridSize: 3, shapes: [1, 0, 1, 1, 1, 1, 2, 1, 0], initRots: [1, 1, 0, 3, 3, 1, 0, 1, 2], hintText: LText("Route via (1,1)-(2,1)-(2,2)-(3,2)-(3,3).", "经 (1,1)-(2,1)-(2,2)-(3,2)-(3,3) 导通。"))
        ),
        VaultPuzzleSpec(
            kind: .pipeConnect,
            title: LText("3×3 S-Bend Conduit", "3×3 蛇形导能管道"),
            prompt: LText("Route power along the winding S-curve to OUT.", "绕行 S 形折返路径将能量导通至 OUT。"),
            clueBody: LText("Go all the way across row 1 before winding back through the center.", "先横向贯通第一行，再经中层折返至右下出口。"),
            hintNudge: LText("Go right across row 1: (1,1)→(1,2)→(1,3), then down and left.", "第一行全向右贯通，再向下左折后通向出口。"),
            hintSolution: LText("Path: (1,1)→(1,2)→(1,3)→(2,3)→(2,2)→(3,2)→(3,3).", "路线：(1,1)→(1,2)→(1,3)→(2,3)→(2,2)→(3,2)→(3,3)。"),
            pipe: VaultPipeSpec(gridSize: 3, shapes: [0, 0, 1, 0, 1, 1, 0, 1, 0], initRots: [2, 2, 1, 0, 3, 2, 1, 2, 2], hintText: LText("Sweep row 1 right, dip to (2,3)→(2,2)→(3,2)→(3,3).", "先向右走满第一行，经 (2,3)→(2,2)→(3,2)→(3,3)。"))
        ),
        VaultPuzzleSpec(
            kind: .pipeConnect,
            title: LText("4×4 Vault Power Grid", "4×4 金库高压管网"),
            prompt: LText("Route 4×4 brass conduits from IN to OUT.", "在 4×4 管网中将高压蒸汽从左上 IN 导通至右下 OUT。"),
            clueBody: LText("Follow the staircase diagonal across the 4×4 panel.", "沿阶梯状对角线连通 4×4 管阵。"),
            hintNudge: LText("Step down-right in a staircase: (1,1)→(1,2)→(2,2)→(2,3)→(3,3)→(3,4)→(4,4).", "呈阶梯状向右下方交替前进直至出口。"),
            hintSolution: LText("Staircase: (1,1)-(1,2)-(2,2)-(2,3)-(3,3)-(3,4)-(4,4).", "阶梯路线：(1,1)-(1,2)-(2,2)-(2,3)-(3,3)-(3,4)-(4,4)。"),
            pipe: VaultPipeSpec(gridSize: 4, shapes: [0, 1, 0, 1, 2, 1, 1, 2, 0, 1, 1, 1, 1, 2, 0, 1], initRots: [2, 1, 2, 1, 0, 1, 0, 1, 0, 3, 3, 3, 0, 3, 2, 2], hintText: LText("Staircase down-right to (4,4).", "沿阶梯对角线通向右下出口。"))
        ),
        VaultPuzzleSpec(
            kind: .pipeConnect,
            title: LText("4×4 Bunker Coolant Loop", "4×4 掩体冷却回路"),
            prompt: LText("Connect the 4×4 looping conduit from IN to OUT.", "连通 4×4 折返冷却管道至右下出口。"),
            clueBody: LText("Descend column 1 first, loop upward through center, then exit bottom-right.", "先沿第 1 列下行，再经中区折返至右下出口。"),
            hintNudge: LText("Go down col 1 to (3,1), right to (3,2), up to (2,2)→(2,3)→(3,3)→(4,3)→(4,4).", "沿第 1 列下至 (3,1)，经中区 (2,2)-(2,3) 折向右下。"),
            hintSolution: LText("(1,1)→(2,1)→(3,1)→(3,2)→(2,2)→(2,3)→(3,3)→(4,3)→(4,4).", "(1,1)→(2,1)→(3,1)→(3,2)→(2,2)→(2,3)→(3,3)→(4,3)→(4,4)。"),
            pipe: VaultPipeSpec(gridSize: 4, shapes: [1, 0, 1, 2, 0, 1, 1, 0, 1, 1, 0, 1, 2, 0, 1, 0], initRots: [1, 0, 3, 2, 1, 3, 1, 2, 2, 2, 1, 2, 1, 0, 2, 2], hintText: LText("Drop down col 1, rise at col 2, exit bottom-right.", "先沿左列下行，经第 2 列上折再通向右下。"))
        ),
        VaultPuzzleSpec(
            kind: .pipeConnect,
            title: LText("4×4 Nile Sluice Matrix", "4×4 尼罗河水闸管阵"),
            prompt: LText("Route golden flow through the 4×4 temple sluice.", "调整 4×4 石槽管阵将金流引入右下出口。"),
            clueBody: LText("Cross row 1 to column 3, weave left at row 3, then sweep row 4 to OUT.", "先走第一行至第 3 列，第三行左折后再贯通底行。"),
            hintNudge: LText("(1,1)→(1,2)→(1,3)→(2,3)→(3,3)→(3,2)→(4,2)→(4,3)→(4,4).", "(1,1)→(1,2)→(1,3)→(2,3)→(3,3)→(3,2)→(4,2)→(4,3)→(4,4)。"),
            hintSolution: LText("Row 1 to col 3, down to (3,3), left to (3,2), down to row 4 & right.", "第1行至第3列，下至(3,3)左折(3,2)，下至第4行向右。"),
            pipe: VaultPipeSpec(gridSize: 4, shapes: [0, 0, 1, 0, 1, 2, 0, 1, 2, 1, 1, 2, 0, 1, 0, 0], initRots: [2, 2, 1, 3, 2, 1, 1, 3, 2, 2, 1, 3, 2, 2, 2, 2], hintText: LText("Row 1→col 3→(3,3)→(3,2)→row 4→OUT.", "第1行→第3列→(3,3)→(3,2)→第4行→OUT。"))
        ),
        VaultPuzzleSpec(
            kind: .pipeConnect,
            title: LText("4×4 Nautilus Hull Piping", "4×4 潜艇耐压管路"),
            prompt: LText("Route steam pressure around the upper bulkhead to OUT.", "绕行顶部舱壁将压力导通至右下出口。"),
            clueBody: LText("Dip to (2,1), climb back to row 1, then run straight down column 4.", "下探 (2,1) 后折回第一行，再沿最右列直抵出口。"),
            hintNudge: LText("(1,1)→(2,1)→(2,2)→(1,2)→(1,3)→(1,4)→(2,4)→(3,4)→(4,4).", "(1,1)→(2,1)→(2,2)→(1,2)→(1,3)→(1,4)→(2,4)→(3,4)→(4,4)。"),
            hintSolution: LText("Dip (2,1)→(2,2)→up to row 1→right to col 4→down to OUT.", "下至(2,1)→(2,2)→回第一行→最右列直下至出口。"),
            pipe: VaultPipeSpec(gridSize: 4, shapes: [1, 1, 0, 1, 1, 1, 1, 0, 0, 1, 2, 0, 1, 2, 0, 1], initRots: [0, 0, 2, 0, 3, 0, 1, 1, 3, 2, 1, 1, 3, 2, 1, 2], hintText: LText("Loop via (2,1)→(2,2)→(1,2)→(1,4)→(4,4).", "经 (2,1)→(2,2)→(1,2)→(1,4)→(4,4) 导通。"))
        ),
        VaultPuzzleSpec(
            kind: .pipeConnect,
            title: LText("4×4 Labyrinth Conduit", "4×4 迷宫蛇形管阵"),
            prompt: LText("Master the 11-tile 4×4 conduit labyrinth.", "贯通长达 11 格的 4×4 蛇形迷宫管路。"),
            clueBody: LText("Run all the way down col 1 to bottom-left, climb back up col 2, then zig-zag to OUT.", "沿第 1 列直达左下角，沿第 2 列爬升后再折向右下方。"),
            hintNudge: LText("Col 1 down to (4,1), up col 2 to (2,2), then (2,3)→(3,3)→(3,4)→(4,4).", "第1列下至(4,1)，第2列升至(2,2)，再折向右下。"),
            hintSolution: LText("(1,1)→(4,1)→(4,2)→(2,2)→(2,3)→(3,3)→(3,4)→(4,4).", "(1,1)→(4,1)→(4,2)→(2,2)→(2,3)→(3,3)→(3,4)→(4,4)。"),
            pipe: VaultPipeSpec(gridSize: 4, shapes: [1, 0, 1, 2, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1], initRots: [1, 3, 2, 1, 1, 3, 1, 1, 1, 1, 1, 0, 3, 0, 2, 3], hintText: LText("Down col 1, up col 2 to (2,2), stair-step to (4,4).", "左列下行，第2列回升至(2,2)，阶梯通向右下。"))
        ),
        VaultPuzzleSpec(
            kind: .pipeConnect,
            title: LText("5×5 Skyship Mainline", "5×5 飞艇主动力管网"),
            prompt: LText("Route 5×5 golden steam conduits from IN to OUT.", "在 5×5 大型管网中将动力从左上导通至右下。"),
            clueBody: LText("Follow the grand diagonal staircase across all 5 rows.", "沿 5×5 大对角线阶梯逐级导通。"),
            hintNudge: LText("(1,1)→(1,2)→(2,2)→(2,3)→(3,3)→(3,4)→(4,4)→(4,5)→(5,5).", "沿主对角阶梯从 (1,1) 步步右下直至 (5,5)。"),
            hintSolution: LText("Diagonal staircase (1,1)→(1,2)→(2,2)→(2,3)→(3,3)→(3,4)→(4,4)→(4,5)→(5,5).", "对角阶梯贯通 (1,1)→(5,5)。"),
            pipe: VaultPipeSpec(gridSize: 5, shapes: [0, 1, 2, 0, 1, 2, 1, 1, 2, 0, 1, 2, 1, 1, 2, 0, 1, 2, 1, 1, 2, 0, 1, 2, 1], initRots: [2, 0, 3, 2, 1, 0, 1, 0, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 1, 0, 1, 0, 3, 2, 1], hintText: LText("Step down-right along the 5×5 staircase.", "沿 5×5 主对角阶梯直通右下出口。"))
        ),
        VaultPuzzleSpec(
            kind: .pipeConnect,
            title: LText("5×5 Chronosphere Conduit", "5×5 终极天球导能网"),
            prompt: LText("Route the grandmaster 13-tile 5×5 conduit network!", "完成长达 13 格的宗师级 5×5 折返导能网！"),
            clueBody: LText("Weave down the left side through row 4, rise through center (3,3), then descend to OUT.", "左侧折返下行至第 4 行，穿越中心 (3,3) 后通向右下出口。"),
            hintNudge: LText("(1,1)→(2,1)→(2,2)→(3,2)→(3,1)→(4,1)→(4,2)→(4,3)→(3,3)→(3,4)→(4,4)→(5,4)→(5,5).", "经左翼S弯至(4,1)→(4,3)→(3,3)→(3,4)→(5,4)→(5,5)。"),
            hintSolution: LText("S-loop left (1,1)→(2,2)→(3,1)→(4,1)→(4,3)→(3,3)→(3,4)→(5,4)→(5,5).", "左侧折返经 (4,1)→(4,3)→(3,3)→(3,4)→(5,4)→(5,5)。"),
            pipe: VaultPipeSpec(gridSize: 5, shapes: [1, 2, 0, 1, 2, 1, 1, 2, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 2, 0, 1, 2, 1, 0], initRots: [0, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 0, 3, 1, 0, 2, 2, 0, 1, 3, 2, 1, 0, 1, 2], hintText: LText("Weave left S-bend to (4,3), step up to (3,3)→(3,4)→(5,5).", "左侧 S 弯至 (4,3)，上折 (3,3)→(3,4)→(5,5)。"))
        )
    ]

    // 6. GEAR SYNC (Verified reverse-generated 3-gear -> 4-gear coupled brass mechanisms!)
    private static let gearBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .gearSync,
            title: LText("3-Gear Escapement Lock", "三联黄铜擒纵齿轮"),
            prompt: LText("Align ALL 3 golden arrows to UP (12 o'clock). Each gear also turns its next neighbor!", "将全部 3 枚金色箭头转至正上方（12点）。每转动 1 枚齿轮会联动下一枚！"),
            clueBody: LText("Coupling: Gear 1→(1,2) · Gear 2→(2,3) · Gear 3→(3,1)", "联动规则：轮1→(1,2) · 轮2→(2,3) · 轮3→(3,1)"),
            hintNudge: LText("Solved in just 2 taps — try Gear 1 and Gear 3.", "仅需 2 次点击即可对齐——试试 1 号与 3 号齿轮。"),
            hintSolution: LText("Tap Gear 1 once, then Gear 3 once.", "依次点击：轮 1、轮 3。"),
            gear: VaultGearSpec(count: 3, initAngles: [2, 3, 3], couplings: [[0,1],[1,2],[2,0]], solutionClicks: [1, 3])
        ),
        VaultPuzzleSpec(
            kind: .gearSync,
            title: LText("3-Gear Chronometer", "三联精密时计轮"),
            prompt: LText("Align all 3 brass gear arrows straight UP.", "让全部 3 枚黄铜齿轮箭头指向上方。"),
            clueBody: LText("Coupling: Gear 1→(1,2) · Gear 2→(2,3) · Gear 3→(3,1)", "联动规则：轮1→(1,2) · 轮2→(2,3) · 轮3→(3,1)"),
            hintNudge: LText("Requires 3 total turns focusing on Gears 2 and 3.", "共需 3 步，重点转动 2 号与 3 号齿轮。"),
            hintSolution: LText("Tap Gear 2, Gear 2, Gear 3.", "依次点击：轮 2、轮 2、轮 3。"),
            gear: VaultGearSpec(count: 3, initAngles: [3, 2, 1], couplings: [[0,1],[1,2],[2,0]], solutionClicks: [2, 2, 3])
        ),
        VaultPuzzleSpec(
            kind: .gearSync,
            title: LText("3-Gear Mariner Train", "三联航海齿轮阵"),
            prompt: LText("Align all 3 arrows UP (12 o'clock).", "将 3 枚齿轮箭头全部对准正上方。"),
            clueBody: LText("Coupling: Gear 1→(1,2) · Gear 2→(2,3) · Gear 3→(3,1)", "联动规则：轮1→(1,2) · 轮2→(2,3) · 轮3→(3,1)"),
            hintNudge: LText("Solved in 4 taps — Gear 3 needs two clicks.", "4 步可解，3 号齿轮需要转两次。"),
            hintSolution: LText("Tap Gear 1, Gear 2, Gear 3, Gear 3.", "依次点击：轮 1、轮 2、轮 3、轮 3。"),
            gear: VaultGearSpec(count: 3, initAngles: [1, 2, 1], couplings: [[0,1],[1,2],[2,0]], solutionClicks: [1, 2, 3, 3])
        ),
        VaultPuzzleSpec(
            kind: .gearSync,
            title: LText("3-Gear Warden Clutch", "三联典狱长棘轮"),
            prompt: LText("Point all 3 coupled arrows straight UP.", "将全部 3 枚联动齿轮指向上方。"),
            clueBody: LText("Coupling: Gear 1→(1,2) · Gear 2→(2,3) · Gear 3→(3,1)", "联动规则：轮1→(1,2) · 轮2→(2,3) · 轮3→(3,1)"),
            hintNudge: LText("4 taps total: Gear 1 needs two turns.", "共 4 步，1 号齿轮需转两次。"),
            hintSolution: LText("Tap Gear 1, Gear 1, Gear 2, Gear 3.", "依次点击：轮 1、轮 1、轮 2、轮 3。"),
            gear: VaultGearSpec(count: 3, initAngles: [1, 1, 2], couplings: [[0,1],[1,2],[2,0]], solutionClicks: [1, 1, 2, 3])
        ),
        VaultPuzzleSpec(
            kind: .gearSync,
            title: LText("4-Gear Cipher Drive", "四联加密传动轮"),
            prompt: LText("Align ALL 4 coupled gears to UP (12 o'clock).", "将全部 4 枚联动齿轮的箭头对齐正上方！"),
            clueBody: LText("4-Gear Ring: 1→(1,2) · 2→(2,3) · 3→(3,4) · 4→(4,1)", "四轮环形联动：1→(1,2) · 2→(2,3) · 3→(3,4) · 4→(4,1)"),
            hintNudge: LText("Solved in 3 crisp taps (skip Gear 2).", "只需 3 步（无需触碰 2 号齿轮）。"),
            hintSolution: LText("Tap Gear 1, Gear 3, Gear 4.", "依次点击：轮 1、轮 3、轮 4。"),
            gear: VaultGearSpec(count: 4, initAngles: [2, 3, 3, 2], couplings: [[0,1],[1,2],[2,3],[3,0]], solutionClicks: [1, 3, 4])
        ),
        VaultPuzzleSpec(
            kind: .gearSync,
            title: LText("4-Gear Sarcophagus Lock", "四联石棺联动轮"),
            prompt: LText("Align all 4 golden gears straight UP.", "让全部 4 枚黄金齿轮指向正上方。"),
            clueBody: LText("4-Gear Ring: 1→(1,2) · 2→(2,3) · 3→(3,4) · 4→(4,1)", "四轮环形联动：1→(1,2) · 2→(2,3) · 3→(3,4) · 4→(4,1)"),
            hintNudge: LText("4 taps total — leave Gear 1 untouched.", "共 4 步，不要点 1 号齿轮。"),
            hintSolution: LText("Tap Gear 2, Gear 2, Gear 3, Gear 4.", "依次点击：轮 2、轮 2、轮 3、轮 4。"),
            gear: VaultGearSpec(count: 4, initAngles: [3, 2, 1, 2], couplings: [[0,1],[1,2],[2,3],[3,0]], solutionClicks: [2, 2, 3, 4])
        ),
        VaultPuzzleSpec(
            kind: .gearSync,
            title: LText("4-Gear Turbine Train", "四联深潜涡轮阵"),
            prompt: LText("Synchronize all 4 coupled brass gears to UP.", "将全部 4 枚涡轮齿轮对齐至正上方。"),
            clueBody: LText("4-Gear Ring: 1→(1,2) · 2→(2,3) · 3→(3,4) · 4→(4,1)", "四轮环形联动：1→(1,2) · 2→(2,3) · 3→(3,4) · 4→(4,1)"),
            hintNudge: LText("5 taps total — every gear turns once, plus Gear 3 twice.", "共 5 步，每轮各 1 次且 3 号轮多按 1 次。"),
            hintSolution: LText("Tap Gear 1, 2, 3, 3, 4.", "依次点击：轮 1、2、3、3、4。"),
            gear: VaultGearSpec(count: 4, initAngles: [2, 2, 1, 1], couplings: [[0,1],[1,2],[2,3],[3,0]], solutionClicks: [1, 2, 3, 3, 4])
        ),
        VaultPuzzleSpec(
            kind: .gearSync,
            title: LText("4-Gear Obsidian Ring", "四联黑曜石轮锁"),
            prompt: LText("Point all 4 temple gear arrows UP.", "将全部 4 枚神殿齿轮箭头转正向上。"),
            clueBody: LText("4-Gear Ring: 1→(1,2) · 2→(2,3) · 3→(3,4) · 4→(4,1)", "四轮环形联动：1→(1,2) · 2→(2,3) · 3→(3,4) · 4→(4,1)"),
            hintNudge: LText("5 taps total — Gear 3 is untouched; Gears 1 & 4 turn twice.", "共 5 步，3 号轮不碰，1 号与 4 号各转两次。"),
            hintSolution: LText("Tap Gear 1, 1, 2, 4, 4.", "依次点击：轮 1、1、2、4、4。"),
            gear: VaultGearSpec(count: 4, initAngles: [0, 1, 3, 2], couplings: [[0,1],[1,2],[2,3],[3,0]], solutionClicks: [1, 1, 2, 4, 4])
        ),
        VaultPuzzleSpec(
            kind: .gearSync,
            title: LText("Triple-Mesh Skyship Gears", "宗师三向啮合齿轮"),
            prompt: LText("Master asymmetric coupling! Point all 4 gears UP.", "破解非对称三向啮合联动，将 4 枚齿轮全部指向上方！"),
            clueBody: LText("Asymmetric Mesh: 1→(1,2,3) · 2→(2,3) · 3→(3,4) · 4→(4,1,2)", "非对称啮合：1→(1,2,3) · 2→(2,3) · 3→(3,4) · 4→(4,1,2)"),
            hintNudge: LText("Surprisingly symmetrical solution: tap every gear exactly once!", "意想不到的对称解：每枚齿轮恰好各点一次！"),
            hintSolution: LText("Tap Gear 1, 2, 3, 4 once each.", "依次点击：轮 1、2、3、4 各一次。"),
            gear: VaultGearSpec(count: 4, initAngles: [2, 1, 1, 2], couplings: [[0,1,2],[1,2],[2,3],[3,0,1]], solutionClicks: [1, 2, 3, 4])
        ),
        VaultPuzzleSpec(
            kind: .gearSync,
            title: LText("Chronosphere Master Gears", "永恒时计宗师齿轮阵"),
            prompt: LText("Align the final asymmetric 4-gear planetary drive!", "校准终极非对称四联行星齿轮组！"),
            clueBody: LText("Planetary Mesh: 1→(1,2,3) · 2→(2,3,4) · 3→(3,4) · 4→(4,1,2)", "行星啮合：1→(1,2,3) · 2→(2,3,4) · 3→(3,4) · 4→(4,1,2)"),
            hintNudge: LText("5 taps total — Gear 1 twice, plus 2, 3, 4 once each.", "共 5 步：轮 1 两次，其余 2、3、4 各一次。"),
            hintSolution: LText("Tap Gear 1, 1, 2, 3, 4.", "依次点击：轮 1、1、2、3、4。"),
            gear: VaultGearSpec(count: 4, initAngles: [1, 0, 0, 1], couplings: [[0,1,2],[1,2,3],[2,3],[3,0,1]], solutionClicks: [1, 1, 2, 3, 4])
        )
    ]

    // 7. MAZE GRID (Verified BFS ASCII boards: 4x4 -> 5x5+Relic -> 6x6+Relic!)
    private static let mazeBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .mazeGrid,
            title: LText("4×4 Vault Tumbler Maze", "4×4 锁芯潜行迷阵"),
            prompt: LText("Guide the brass pin to the keyhole exit using arrows.", "用方向键引导黄铜探针穿越障碍抵达终点锁孔。"),
            clueBody: LText("Avoid dark iron blocks and reach the golden target.", "避开铸铁阻块，直抵金色锁孔。"),
            hintNudge: LText("Head straight down the left edge first.", "先沿最左侧直下，再沿底行右行。"),
            hintSolution: LText("Route: ↓ ↓ ↓ → → →", "路线：↓ ↓ ↓ → → →"),
            maze: VaultMazeSpec(gridSize: 4, start: 0, goal: 15, relicIndex: nil, walls: [3, 5, 7, 9], solutionDirs: "DDDRRR")
        ),
        VaultPuzzleSpec(
            kind: .mazeGrid,
            title: LText("4×4 Guild Corridor Grid", "4×4 暗道锁芯迷阵"),
            prompt: LText("Steer the brass pin cleanly to the target.", "操控黄铜探针穿过曲折通道抵达目标。"),
            clueBody: LText("Only one corridor opens to the lower-right lock.", "仅有一条暗道通向右下锁芯。"),
            hintNudge: LText("Drop 2 steps down, slide right 2 steps, then down-right.", "先下 2 格，右移 2 格，再下右抵达。"),
            hintSolution: LText("Route: ↓ ↓ → → ↓ →", "路线：↓ ↓ → → ↓ →"),
            maze: VaultMazeSpec(gridSize: 4, start: 0, goal: 15, relicIndex: nil, walls: [1, 5, 7, 11, 12, 13], solutionDirs: "DDRRDR")
        ),
        VaultPuzzleSpec(
            kind: .mazeGrid,
            title: LText("5×5 Relic Keycard Maze", "5×5 秘钥潜行迷阵"),
            prompt: LText("Collect the golden ★ Key Relic first, THEN reach the vault exit!", "先拾取金色 ★ 秘钥芯片，再抵达右下出口！"),
            clueBody: LText("Exit door stays sealed until the ★ Relic is collected.", "未拾取 ★ 秘钥前终点锁孔处于封锁状态。"),
            hintNudge: LText("Weave up to top-right ★ first, then loop back to bottom row.", "先绕行至右上角拾取 ★，再折返底行通往出口。"),
            hintSolution: LText("Go ↓ ↓ → → ↑ → ↑ → (grab ★), backtrack to row 5 → → → →.", "先 ↓ ↓ → → ↑ → ↑ → 拿到 ★，再沿左侧下至底行全右。"),
            maze: VaultMazeSpec(gridSize: 5, start: 0, goal: 24, relicIndex: 4, walls: [2, 6, 9, 13, 16, 17, 18], solutionDirs: "DDRRURURLDLDLLDDRRRR")
        ),
        VaultPuzzleSpec(
            kind: .mazeGrid,
            title: LText("5×5 Cellblock Security Grid", "5×5 典狱红外潜行阵"),
            prompt: LText("Grab the ★ Keycard on the left flank before exiting!", "先绕至左翼拾取 ★ 门禁卡，再冲向出口！"),
            clueBody: LText("Sweep right across row 1, drop to row 3, collect ★ at left, then sweep row 5.", "横穿第 1 行下探第 3 行向左拿到 ★，再沿底行出逃。"),
            hintNudge: LText("Start → → → ↓ ↓ ← ← ← to grab ★.", "先 → → → ↓ ↓ ← ← ← 拿到 ★。"),
            hintSolution: LText("Route: → → → ↓ ↓ ← ← ← ↓ ↓ → → → →", "路线：→ → → ↓ ↓ ← ← ← ↓ ↓ → → → →"),
            maze: VaultMazeSpec(gridSize: 5, start: 0, goal: 24, relicIndex: 10, walls: [4, 5, 6, 7, 9, 14, 16, 17, 18], solutionDirs: "RRRDDLLLDDRRRR")
        ),
        VaultPuzzleSpec(
            kind: .mazeGrid,
            title: LText("5×5 Bunker Laser Vault", "5×5 掩体激光迷宫"),
            prompt: LText("Claim the ★ Cipher Key on the right wall, then reach OUT!", "先穿过中区拿到右侧 ★ 密电钥，再经中央缺口通往出口！"),
            clueBody: LText("Only column 3 pierces row 4's reinforced wall.", "第 4 行防爆墙仅有第 3 列留有通道。"),
            hintNudge: LText("Reach ★ at row 3 col 5 via the top bridge, then backtrack to col 3.", "从上方通道绕到右侧拿到 ★，再退回第 3 列向下。"),
            hintSolution: LText("↓↓→→↑↑→→↓↓ (★) ↑↑←←↓↓↓↓→→.", "↓↓→→↑↑→→↓↓ 拿 ★，再 ↑↑←←↓↓↓↓→→。"),
            maze: VaultMazeSpec(gridSize: 5, start: 0, goal: 24, relicIndex: 14, walls: [1, 6, 8, 13, 15, 16, 18, 19], solutionDirs: "DDRRUURRDDUULLDDDDRR")
        ),
        VaultPuzzleSpec(
            kind: .mazeGrid,
            title: LText("5×5 Tomb Chamber Maze", "5×5 墓室秘道迷阵"),
            prompt: LText("Secure the top-right ★ Scarab, then descend the right shaft!", "拿到右上角 ★ 圣甲虫后，沿最右竖井直抵出口！"),
            clueBody: LText("A clean 12-step path connects Start → ★ → Exit.", "存在一条 12 步精炼路径连接起点、★ 与出口。"),
            hintNudge: LText("Go → → ↓ ↓ → → ↑ ↑ to claim ★, then straight down!", "按 → → ↓ ↓ → → ↑ ↑ 取得 ★，再直下 4 步！"),
            hintSolution: LText("Route: → → ↓ ↓ → → ↑ ↑ ↓ ↓ ↓ ↓", "路线：→ → ↓ ↓ → → ↑ ↑ ↓ ↓ ↓ ↓"),
            maze: VaultMazeSpec(gridSize: 5, start: 0, goal: 24, relicIndex: 4, walls: [3, 6, 8, 11, 16, 17, 18, 23], solutionDirs: "RRDDRRUUDDDD")
        ),
        VaultPuzzleSpec(
            kind: .mazeGrid,
            title: LText("6×6 Nautilus Bulkhead Maze", "6×6 潜艇舱壁潜行阵"),
            prompt: LText("Navigate the 6×6 hull, grab ★ at right, then exit!", "在 6×6 舱壁迷阵中先取右侧 ★ 令牌，再抵达出口！"),
            clueBody: LText("Thread the central shaft, loop up the right side for ★, then drop to exit.", "穿过中轴竖井，绕向右翼取 ★ 后直下出口。"),
            hintNudge: LText("Start ↓ ↓ → → → ↓ ↓ ↓ → → ↑ ↑ (★).", "先 ↓ ↓ → → → ↓ ↓ ↓ → → ↑ ↑ 取得 ★。"),
            hintSolution: LText("Route: ↓↓→→→↓↓↓→→↑↑↑↓↓↓", "路线：↓↓→→→↓↓↓→→↑↑↑↓↓↓"),
            maze: VaultMazeSpec(gridSize: 6, start: 0, goal: 35, relicIndex: 17, walls: [2, 7, 9, 10, 16, 18, 19, 20, 22, 24, 28, 32], solutionDirs: "DDRRRDDDRRUUUDDD")
        ),
        VaultPuzzleSpec(
            kind: .mazeGrid,
            title: LText("6×6 Obsidian Catacomb", "6×6 黑曜地宫迷阵"),
            prompt: LText("Traverse the 6×6 catacomb, claim ★, then escape!", "穿越 6×6 黑曜地宫，取得 ★ 后逃离出口！"),
            clueBody: LText("Drop down the far-left corridor first.", "先沿最左通道直下 4 格再切入中腹。"),
            hintNudge: LText("Start ↓↓↓↓ →→ ↓ →→ ↑→↑↑ (★), then ↓↓↓.", "先 ↓↓↓↓ →→ ↓ →→ ↑→↑↑ 拿 ★，再 ↓↓↓。"),
            hintSolution: LText("Route: ↓↓↓↓→→↓→→↑→↑↑↓↓↓", "路线：↓↓↓↓→→↓→→↑→↑↑↓↓↓"),
            maze: VaultMazeSpec(gridSize: 6, start: 0, goal: 35, relicIndex: 17, walls: [4, 7, 8, 10, 13, 16, 19, 21, 22, 27, 30, 31], solutionDirs: "DDDDRRDRRURUUDDD")
        ),
        VaultPuzzleSpec(
            kind: .mazeGrid,
            title: LText("6×6 Skyship Relay Grid", "6×6 飞艇高压潜行阵"),
            prompt: LText("Grab ★ inside the right chamber, then drop to the exit!", "潜入右舱夺取 ★ 核心，再降落至右下出口！"),
            clueBody: LText("Watch the narrow breach at row 5 column 5.", "唯一通向底行出口的缺口位于第 5 行第 5 列。"),
            hintNudge: LText("↓↓→→↓↓→→↑↑→ (★) ←↓↓↓→.", "按 ↓↓→→↓↓→→↑↑→ 拿 ★，再 ←↓↓↓→。"),
            hintSolution: LText("Route: ↓↓→→↓↓→→↑↑→←↓↓↓→", "路线：↓↓→→↓↓→→↑↑→←↓↓↓→"),
            maze: VaultMazeSpec(gridSize: 6, start: 0, goal: 35, relicIndex: 17, walls: [1, 7, 9, 10, 11, 15, 18, 19, 21, 23, 29, 30, 31, 32, 33], solutionDirs: "DDRRDDRRUURLDDDR")
        ),
        VaultPuzzleSpec(
            kind: .mazeGrid,
            title: LText("6×6 Grandmaster Labyrinth", "6×6 宗师终极迷阵"),
            prompt: LText("Claim the top-right ★ Starlight Key and descend to OUT!", "夺取右上角 ★ 星光核心并直抵终极出口！"),
            clueBody: LText("Master 6×6 path: weave to top-right ★, backtrack 1 cell, then plunge straight down!", "绕至右上角拿到 ★ 后左退一格，直下到底再右移出关！"),
            hintNudge: LText("Start →→↓↓→→↑↑→ (★) ←↓↓↓↓↓→.", "先 →→↓↓→→↑↑→ 拿到 ★，再 ←↓↓↓↓↓→。"),
            hintSolution: LText("Route: →→↓↓→→↑↑→←↓↓↓↓↓→", "路线：→→↓↓→→↑↑→←↓↓↓↓↓→"),
            maze: VaultMazeSpec(gridSize: 6, start: 0, goal: 35, relicIndex: 5, walls: [3, 7, 9, 11, 13, 17, 19, 20, 21, 23, 29, 31, 32, 33], solutionDirs: "RRDDRRUURLDDDDDR")
        )
    ]

    // 8. LIGHTS OUT & LOGIC BREAKERS (Ch1-2: 4-relay logic constraints; Ch3-10: 4/5-switch coupled Lights-Out!)
    private static let lightsBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .lightsOut,
            title: LText("4-Relay Logic Panel", "四联逻辑继电器"),
            prompt: LText("Flip the 4 brass breakers to satisfy ALL 3 logic clues.", "拨动 4 枚黄铜继电器，使全部 3 条逻辑条件成立。"),
            clueBody: LText("Circuit Logic Rules:\n• Exactly TWO breakers are ON.\n• Breaker I and Breaker IV have the SAME state.\n• Breaker II is OFF, and Breaker III is OFF.", "电路逻辑规则：\n• 恰好有 2 个继电器处于开启。\n• 1 号与 4 号状态相同。\n• 2 号关闭，且 3 号关闭。"),
            hintNudge: LText("If II & III are OFF and exactly 2 are ON, turn ON I and IV!", "2、3 关闭且恰好开 2 个，故开启 1 号与 4 号。"),
            hintSolution: LText("Set: I = ON, II = OFF, III = OFF, IV = ON.", "设为：I 开、II 关、III 关、IV 开。"),
            lights: VaultLightsSpec(count: 4, coupled: false, initStates: [false, false, false, false], couplings: [], targetStates: [true, false, false, true], labels: [LText("I", "I"), LText("II", "II"), LText("III", "III"), LText("IV", "IV")], solutionText: LText("I & IV ON", "I 与 IV 开启"))
        ),
        VaultPuzzleSpec(
            kind: .lightsOut,
            title: LText("Guild Breaker Deduction", "行会继电推理板"),
            prompt: LText("Set the 4 relays using the deductive rules.", "根据推理规则设定 4 枚继电器开关。"),
            clueBody: LText("Logic Rules:\n• Exactly THREE relays are ON.\n• Relay I and Relay III are BOTH ON.\n• Relay IV is OFF.", "推理规则：\n• 恰好 3 枚继电器开启。\n• I 号与 III 号同时开启。\n• IV 号关闭。"),
            hintNudge: LText("Since IV is OFF and 3 must be ON, I, II, III are ON.", "IV 关且需 3 枚开启，故 I、II、III 全开。"),
            hintSolution: LText("Set: I = ON, II = ON, III = ON, IV = OFF.", "设为：I 开、II 开、III 开、IV 关。"),
            lights: VaultLightsSpec(count: 4, coupled: false, initStates: [false, false, false, false], couplings: [], targetStates: [true, true, true, false], labels: [LText("I", "I"), LText("II", "II"), LText("III", "III"), LText("IV", "IV")], solutionText: LText("I, II, III ON", "I、II、III 开启"))
        ),
        VaultPuzzleSpec(
            kind: .lightsOut,
            title: LText("4-Switch Coupled Relays", "四联耦合点灯板"),
            prompt: LText("Light ALL 4 amber relays! Each switch also flips its adjacent neighbor(s).", "点亮全部 4 盏琥珀继电灯！每按 1 个开关会同时翻转相邻灯！"),
            clueBody: LText("Coupled Chain: I↔(I,II) · II↔(I,II,III) · III↔(II,III,IV) · IV↔(III,IV)", "链式联动：I↔(I,II) · II↔(I,II,III) · III↔(II,III,IV) · IV↔(III,IV)"),
            hintNudge: LText("Only 2 switches are needed!", "仅需按下 2 个开关即可全亮！"),
            hintSolution: LText("Toggle Switch I and Switch III.", "依次按下开关 I 与开关 III。"),
            lights: VaultLightsSpec(count: 4, coupled: true, initStates: [false, true, false, false], couplings: [[0,1],[0,1,2],[1,2,3],[2,3]], targetStates: [true, true, true, true], labels: [LText("I", "I"), LText("II", "II"), LText("III", "III"), LText("IV", "IV")], solutionText: LText("Toggle I, III", "按 I、III"))
        ),
        VaultPuzzleSpec(
            kind: .lightsOut,
            title: LText("4-Switch Cellblock Grid", "四联牢房联动闸"),
            prompt: LText("Energize ALL 4 coupled relays to green/gold.", "点亮全部 4 枚联动继电器。"),
            clueBody: LText("Each toggle flips itself and immediate neighbors.", "每次切换会同时翻转自身与左右邻灯。"),
            hintNudge: LText("2 toggles solve it — look at the even switches.", "只需 2 次操作——试试偶数号开关。"),
            hintSolution: LText("Toggle Switch II and Switch IV.", "依次按下开关 II 与开关 IV。"),
            lights: VaultLightsSpec(count: 4, coupled: true, initStates: [false, false, true, false], couplings: [[0,1],[0,1,2],[1,2,3],[2,3]], targetStates: [true, true, true, true], labels: [LText("I", "I"), LText("II", "II"), LText("III", "III"), LText("IV", "IV")], solutionText: LText("Toggle II, IV", "按 II、IV"))
        ),
        VaultPuzzleSpec(
            kind: .lightsOut,
            title: LText("4-Switch Bunker Relays", "四联掩体耦合闸"),
            prompt: LText("Turn ALL 4 coupled relays ON.", "使全部 4 枚耦合继电器同时点亮。"),
            clueBody: LText("Only Relay IV starts dark — find the 3-toggle sequence to light all 4!", "只有 IV 号灯熄灭——找出 3 步联动组合点亮全部！"),
            hintNudge: LText("Toggle every switch EXCEPT Switch III.", "按下除 III 号以外的其余 3 个开关。"),
            hintSolution: LText("Toggle Switch I, II, and IV.", "依次按下开关 I、II、IV。"),
            lights: VaultLightsSpec(count: 4, coupled: true, initStates: [true, true, true, false], couplings: [[0,1],[0,1,2],[1,2,3],[2,3]], targetStates: [true, true, true, true], labels: [LText("I", "I"), LText("II", "II"), LText("III", "III"), LText("IV", "IV")], solutionText: LText("Toggle I, II, IV", "按 I、II、IV"))
        ),
        VaultPuzzleSpec(
            kind: .lightsOut,
            title: LText("5-Switch Temple Relays", "五联神殿联动灯"),
            prompt: LText("Light ALL 5 coupled lamps! Each toggle flips itself + adjacent lamps.", "点亮全部 5 盏联动灯！每次点击翻转自身及左右邻灯。"),
            clueBody: LText("5-Lamp Chain: toggling any switch flips itself and neighbors.", "五灯链式联动，令全部 5 盏同时点亮。"),
            hintNudge: LText("Try the 3 odd-numbered switches.", "试试 3 个奇数编号的开关。"),
            hintSolution: LText("Toggle Switch I, III, and V.", "依次按下开关 I、III、V。"),
            lights: VaultLightsSpec(count: 5, coupled: true, initStates: [false, true, false, true, false], couplings: [[0,1],[0,1,2],[1,2,3],[2,3,4],[3,4]], targetStates: [true, true, true, true, true], labels: [LText("I", "I"), LText("II", "II"), LText("III", "III"), LText("IV", "IV"), LText("V", "V")], solutionText: LText("Toggle I, III, V", "按 I、III、V"))
        ),
        VaultPuzzleSpec(
            kind: .lightsOut,
            title: LText("5-Switch Hull Circuit", "五联潜艇继电排"),
            prompt: LText("Power ALL 5 coupled switches ON.", "点亮全部 5 枚船体联动继电器。"),
            clueBody: LText("Flips self and left/right neighbors.", "每键翻转自身与相邻开关。"),
            hintNudge: LText("3 toggles needed — start with II and III.", "需要 3 步——先按 II 与 III。"),
            hintSolution: LText("Toggle Switch II, III, and V.", "依次按下开关 II、III、V。"),
            lights: VaultLightsSpec(count: 5, coupled: true, initStates: [false, true, true, true, false], couplings: [[0,1],[0,1,2],[1,2,3],[2,3,4],[3,4]], targetStates: [true, true, true, true, true], labels: [LText("I", "I"), LText("II", "II"), LText("III", "III"), LText("IV", "IV"), LText("V", "V")], solutionText: LText("Toggle II, III, V", "按 II、III、V"))
        ),
        VaultPuzzleSpec(
            kind: .lightsOut,
            title: LText("5-Switch Obsidian Relays", "五联黑曜联动板"),
            prompt: LText("Energize ALL 5 coupled relays.", "让 5 枚黑曜联动继电器全部通电。"),
            clueBody: LText("Symmetric starting state, asymmetric 3-toggle fix!", "对称初始态，需 3 步非对称解法！"),
            hintNudge: LText("Toggle I, III, and IV.", "按下 I、III、IV 三枚开关。"),
            hintSolution: LText("Toggle Switch I, III, and IV.", "依次按下开关 I、III、IV。"),
            lights: VaultLightsSpec(count: 5, coupled: true, initStates: [false, true, true, true, false], couplings: [[0,1],[0,1,2],[1,2,3],[2,3,4],[3,4]], targetStates: [true, true, true, true, true], labels: [LText("I", "I"), LText("II", "II"), LText("III", "III"), LText("IV", "IV"), LText("V", "V")], solutionText: LText("Toggle I, III, IV", "按 I、III、IV"))
        ),
        VaultPuzzleSpec(
            kind: .lightsOut,
            title: LText("5-Switch Cyclic Ring", "宗师五联环形点灯"),
            prompt: LText("CYCLIC RING! Switch I wraps to V, and V wraps to I. Light all 5!", "环形闭环联动！I 号与 V 号首尾相连。点亮全部 5 盏！"),
            clueBody: LText("Circular coupling: every switch flips itself + both ring neighbors.", "环形耦合：每个开关翻转自身与环上左右两灯。"),
            hintNudge: LText("3 toggles solve the ring — try I, II, and IV.", "3 步可解环形阵——试试 I、II、IV。"),
            hintSolution: LText("Toggle Switch I, II, and IV.", "依次按下开关 I、II、IV。"),
            lights: VaultLightsSpec(count: 5, coupled: true, initStates: [true, true, true, false, true], couplings: [[4,0,1],[0,1,2],[1,2,3],[2,3,4],[3,4,0]], targetStates: [true, true, true, true, true], labels: [LText("I", "I"), LText("II", "II"), LText("III", "III"), LText("IV", "IV"), LText("V", "V")], solutionText: LText("Toggle I, II, IV", "按 I、II、IV"))
        ),
        VaultPuzzleSpec(
            kind: .lightsOut,
            title: LText("Grandmaster Star Ring", "永恒星环耦合继电"),
            prompt: LText("CYCLIC 5-LAMP RING! Ignite all 5 starlight relays.", "环形 5 灯耦合！点燃全部 5 枚星光继电器。"),
            clueBody: LText("I and V are linked across the ring seam.", "I 号与 V 号首尾相接，共需 4 步破解。"),
            hintNudge: LText("Toggle every switch EXCEPT Switch IV.", "按下除 IV 号以外的其余 4 个开关！"),
            hintSolution: LText("Toggle Switch I, II, III, and V.", "依次按下开关 I、II、III、V。"),
            lights: VaultLightsSpec(count: 5, coupled: true, initStates: [false, false, true, true, true], couplings: [[4,0,1],[0,1,2],[1,2,3],[2,3,4],[3,4,0]], targetStates: [true, true, true, true, true], labels: [LText("I", "I"), LText("II", "II"), LText("III", "III"), LText("IV", "IV"), LText("V", "V")], solutionText: LText("Toggle I, II, III, V", "按 I、II、III、V"))
        )
    ]

    // 9. RUNE SEQUENCE (4->5->6 alchemical glyphs; Forward -> Reverse -> Odd-Then-Even!)
    private static let runeBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .runeSequence,
            title: LText("4-Seal Alchemical Lock", "四印炼金符文锁"),
            prompt: LText("Press the 4 brass glyphs in the exact order shown.", "按手札所示顺序依次按压 4 枚炼金符文。"),
            clueBody: LText("Alchemist's sequence:\n☽  →  ☀  →  ♄  →  ★", "炼金手札刻序：\n☽  →  ☀  →  ♄  →  ★"),
            hintNudge: LText("Follow left to right: Moon, Sun, Saturn, Star.", "从左到右：月、日、土星、星辰。"),
            hintSolution: LText("Tap ☽ → ☀ → ♄ → ★.", "依次点击 ☽ → ☀ → ♄ → ★。"),
            runeSymbols: ["☽", "☀", "★", "♄"],
            runeAnswer: [0, 1, 3, 2]
        ),
        VaultPuzzleSpec(
            kind: .runeSequence,
            title: LText("Elemental Seal (Reverse)", "逆序元素符文锁"),
            prompt: LText("Tap the 4 glyphs in REVERSE order of the scroll!", "按卷轴铭文的【逆序】点击 4 枚符文！"),
            clueBody: LText("Scroll reads:  🜂  ·  🜄  ·  🜁  ·  🜃\nWarning: Enter BACKWARDS (Right → Left)!", "卷轴铭文：🜂 · 🜄 · 🜁 · 🜃\n警示：必须【从右向左倒序】输入！"),
            hintNudge: LText("Start from the rightmost glyph 🜃 and walk left.", "从最右侧的 🜃 开始向左倒序点击。"),
            hintSolution: LText("Tap 🜃 → 🜁 → 🜄 → 🜂.", "依次点击 🜃 → 🜁 → 🜄 → 🜂。"),
            runeSymbols: ["🜂", "🜄", "🜁", "🜃"],
            runeAnswer: [3, 2, 1, 0]
        ),
        VaultPuzzleSpec(
            kind: .runeSequence,
            title: LText("5-Rune Zodiac Order", "五印星象符文锁"),
            prompt: LText("Press the 5 glyphs in the deduced order.", "按星象顺序依次按下 5 枚符文。"),
            clueBody: LText("Chronicle engraving:\n① ✦  ② ☽  ③ ❖  ④ ☀  ⑤ ✦", "典籍铭刻顺序：\n① ✦  ② ☽  ③ ❖  ④ ☀  ⑤ ✦"),
            hintNudge: LText("Notice ✦ appears at both start and end.", "注意 ✦ 在开头与结尾各按一次。"),
            hintSolution: LText("Tap ✦ → ☽ → ❖ → ☀ → ✦.", "依次点击 ✦ → ☽ → ❖ → ☀ → ✦。"),
            runeSymbols: ["✦", "☽", "☀", "❖"],
            runeAnswer: [0, 1, 3, 2, 0]
        ),
        VaultPuzzleSpec(
            kind: .runeSequence,
            title: LText("Reverse 5-Seal Cipher", "五印逆行符文锁"),
            prompt: LText("Read the 5-glyph ribbon BACKWARDS!", "将 5 枚符文丝带【倒序】输入！"),
            clueBody: LText("Ribbon: ♠ · ♦ · ♣ · ♥ · ♦\nRule: Mirror / Reverse right-to-left.", "丝带刻纹：♠ · ♦ · ♣ · ♥ · ♦\n规则：从右向左倒序按压。"),
            hintNudge: LText("Start with ♦, then ♥, ♣, ♦, ♠.", "顺序反转：♦ → ♥ → ♣ → ♦ → ♠。"),
            hintSolution: LText("Tap ♦ → ♥ → ♣ → ♦ → ♠.", "依次点击 ♦ → ♥ → ♣ → ♦ → ♠。"),
            runeSymbols: ["♠", "♥", "♣", "♦"],
            runeAnswer: [3, 1, 2, 3, 0]
        ),
        VaultPuzzleSpec(
            kind: .runeSequence,
            title: LText("Odd-Then-Even Runes", "奇偶分序五符锁"),
            prompt: LText("Press positions 1, 3, 5 first, then positions 2, 4!", "先按第 1、3、5 位符文，再按第 2、4 位！"),
            clueBody: LText("Cipher Strip:\n[1] ☽  [2] ★  [3] ☀  [4] ♄  [5] ❖\nRule: Odd slots (1,3,5) → Even slots (2,4).", "密文刻带：\n[1] ☽  [2] ★  [3] ☀  [4] ♄  [5] ❖\n规则：先奇数位（1,3,5），后偶数位（2,4）。"),
            hintNudge: LText("Odds: ☽, ☀, ❖. Evens: ★, ♄.", "奇数位：☽ ☀ ❖；偶数位：★ ♄。"),
            hintSolution: LText("Tap ☽ → ☀ → ❖ → ★ → ♄.", "依次点击 ☽ → ☀ → ❖ → ★ → ♄。"),
            runeSymbols: ["☽", "☀", "★", "♄", "❖"],
            runeAnswer: [0, 1, 4, 2, 3]
        ),
        VaultPuzzleSpec(
            kind: .runeSequence,
            title: LText("Pharaoh's 5-Glyph Seal", "法老五符递减序"),
            prompt: LText("Press symbols from HIGHEST count to LOWEST count!", "按各符号出现次数【从多到少】依次按下！"),
            clueBody: LText("Wall cartouche counts:\n☥ × 5  ·  ☽ × 2  ·  ☀ × 4  ·  ★ × 1  ·  ❖ × 3\nPress from MOST (5) down to LEAST (1).", "石壁图腾数量：\n☥×5 · ☽×2 · ☀×4 · ★×1 · ❖×3\n按数量从多到少（5→1）按压！"),
            hintNudge: LText("5(☥) → 4(☀) → 3(❖) → 2(☽) → 1(★).", "5(☥) → 4(☀) → 3(❖) → 2(☽) → 1(★)。"),
            hintSolution: LText("Tap ☥ → ☀ → ❖ → ☽ → ★.", "依次点击 ☥ → ☀ → ❖ → ☽ → ★。"),
            runeSymbols: ["☥", "☽", "☀", "★", "❖"],
            runeAnswer: [0, 2, 4, 1, 3]
        ),
        VaultPuzzleSpec(
            kind: .runeSequence,
            title: LText("6-Rune Alternating Seal", "六印奇偶交替符锁"),
            prompt: LText("Enter EVEN slots (2,4,6) first, then ODD slots (1,3,5)!", "先输入偶数位（2,4,6），再输入奇数位（1,3,5）！"),
            clueBody: LText("[1] ⚓ [2] ✦ [3] ☽ [4] ☀ [5] ❖ [6] ⚓\nRule: Even (2,4,6) → Odd (1,3,5).", "[1] ⚓ [2] ✦ [3] ☽ [4] ☀ [5] ❖ [6] ⚓\n规则：先偶数位 (2,4,6)，后奇数位 (1,3,5)。"),
            hintNudge: LText("Evens: ✦, ☀, ⚓. Odds: ⚓, ☽, ❖.", "偶数位：✦ ☀ ⚓；奇数位：⚓ ☽ ❖。"),
            hintSolution: LText("Tap ✦ → ☀ → ⚓ → ⚓ → ☽ → ❖.", "依次点击 ✦ → ☀ → ⚓ → ⚓ → ☽ → ❖。"),
            runeSymbols: ["⚓", "✦", "☽", "☀", "❖"],
            runeAnswer: [1, 3, 0, 0, 2, 4]
        ),
        VaultPuzzleSpec(
            kind: .runeSequence,
            title: LText("6-Rune Mirror Fold", "六印折叠回文符锁"),
            prompt: LText("Pair outside-in: 1, 6, 2, 5, 3, 4!", "由外向内对称交替按压：第 1、6、2、5、3、4 位！"),
            clueBody: LText("[1] ❖ [2] ☽ [3] ★ [4] ☀ [5] ♄ [6] ✦\nOrder: 1 → 6 → 2 → 5 → 3 → 4.", "[1] ❖ [2] ☽ [3] ★ [4] ☀ [5] ♄ [6] ✦\n顺序：1 → 6 → 2 → 5 → 3 → 4。"),
            hintNudge: LText("1(❖), 6(✦), 2(☽), 5(♄), 3(★), 4(☀).", "1(❖)、6(✦)、2(☽)、5(♄)、3(★)、4(☀)。"),
            hintSolution: LText("Tap ❖ → ✦ → ☽ → ♄ → ★ → ☀.", "依次点击 ❖ → ✦ → ☽ → ♄ → ★ → ☀。"),
            runeSymbols: ["❖", "☽", "★", "☀", "♄", "✦"],
            runeAnswer: [0, 5, 1, 4, 2, 3]
        ),
        VaultPuzzleSpec(
            kind: .runeSequence,
            title: LText("6-Rune Reverse-Pairs", "六印双字倒置符锁"),
            prompt: LText("Swap every adjacent pair: (2,1), (4,3), (6,5)!", "每相邻两位互换顺序：按 2,1,4,3,6,5 点击！"),
            clueBody: LText("Log: [1] ☀ [2] ☽ | [3] ★ [4] ❖ | [5] ♄ [6] ✦\nSwap each pair!", "日志：[1]☀ [2]☽ | [3]★ [4]❖ | [5]♄ [6]✦\n每组两两互换！"),
            hintNudge: LText("Pairs swapped: (☽,☀), (❖,★), (✦,♄).", "互换后：☽ ☀、❖ ★、✦ ♄。"),
            hintSolution: LText("Tap ☽ → ☀ → ❖ → ★ → ✦ → ♄.", "依次点击 ☽ → ☀ → ❖ → ★ → ✦ → ♄。"),
            runeSymbols: ["☀", "☽", "★", "❖", "♄", "✦"],
            runeAnswer: [1, 0, 3, 2, 5, 4]
        ),
        VaultPuzzleSpec(
            kind: .runeSequence,
            title: LText("Grandmaster 6-Seal Orbit", "宗师六星逆轨符锁"),
            prompt: LText("Read BACKWARDS, skipping none: 6→5→4→3→2→1, but swap first & last!", "将 6 枚符文倒序后，再互换首尾两枚！"),
            clueBody: LText("Original: [1] ✦ [2] ☽ [3] ☀ [4] ♄ [5] ★ [6] ❖\nStep 1: Reverse (❖★♄☀☽✦)\nStep 2: Swap 1st & 6th!", "原序：[1]✦ [2]☽ [3]☀ [4]♄ [5]★ [6]❖\n第一步倒序：❖★♄☀☽✦\n第二步互换首尾！"),
            hintNudge: LText("Swapping ❖ and ✦ gives: ✦ → ★ → ♄ → ☀ → ☽ → ❖.", "互换首尾后：✦ → ★ → ♄ → ☀ → ☽ → ❖。"),
            hintSolution: LText("Tap ✦ → ★ → ♄ → ☀ → ☽ → ❖.", "依次点击 ✦ → ★ → ♄ → ☀ → ☽ → ❖。"),
            runeSymbols: ["✦", "☽", "☀", "♄", "★", "❖"],
            runeAnswer: [0, 4, 3, 2, 1, 5]
        )
    ]

    // 10. BALANCE SUM (Verified 4->5->6 precision brass weights + exact-count constraints!)
    private static let balanceBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .balanceSum,
            title: LText("Apothecary Brass Scale", "药剂室黄铜天平"),
            prompt: LText("Place brass weights on the pan to reach EXACTLY 19g.", "选择黄铜砝码使天平总重精准达到 19g。"),
            clueBody: LText("Target counterweight: 19g.", "目标配重：19g。"),
            hintNudge: LText("Combine the smallest and largest weights.", "组合最小与最大两枚砝码。"),
            hintSolution: LText("Select 4g + 15g = 19g.", "选中 4g + 15g = 19g。"),
            weights: [4, 7, 11, 15], weightTarget: 19, weightRequiredCount: nil, weightUnit: "g"
        ),
        VaultPuzzleSpec(
            kind: .balanceSum,
            title: LText("Guild Bullion Scale", "行会金条天平"),
            prompt: LText("Balance the brass pan at EXACTLY 27 oz.", "配平黄铜秤盘至精准 27 oz。"),
            clueBody: LText("Target bullion mass: 27 oz.", "目标金条重量：27 oz。"),
            hintNudge: LText("Two weights sum cleanly to 27.", "两枚砝码之和恰好为 27。"),
            hintSolution: LText("Select 8 oz + 19 oz = 27 oz.", "选中 8 + 19 = 27 oz。"),
            weights: [5, 8, 13, 19], weightTarget: 27, weightRequiredCount: nil, weightUnit: "oz"
        ),
        VaultPuzzleSpec(
            kind: .balanceSum,
            title: LText("Expedition Counterweight", "远征配重天平"),
            prompt: LText("Load weights summing to EXACTLY 37g.", "组合砝码使总重精准等于 37g。"),
            clueBody: LText("5 calibrated brass weights available. Target: 37g.", "共有 5 枚校准砝码，目标 37g。"),
            hintNudge: LText("Try pairing 14g and 23g.", "试试 14g 与 23g。"),
            hintSolution: LText("Select 14g + 23g = 37g (or 6+14+17).", "选中 14g + 23g = 37g（或 6+14+17）。"),
            weights: [6, 9, 14, 17, 23], weightTarget: 37, weightRequiredCount: nil, weightUnit: "g"
        ),
        VaultPuzzleSpec(
            kind: .balanceSum,
            title: LText("Exact-3 Precision Scale", "三砝码精密天平"),
            prompt: LText("Use EXACTLY 3 weights to hit 45g!", "必须恰好使用【3 枚】砝码配平至 45g！"),
            clueBody: LText("Constraint: Total = 45g AND Count = 3 weights.", "双重限制：总重 45g 且恰好选用 3 枚砝码。"),
            hintNudge: LText("Skip 29g — look at 7, 16, and 22.", "避开 29g，试试 7、16、22。"),
            hintSolution: LText("Select 7g + 16g + 22g = 45g (3 weights).", "选中 7 + 16 + 22 = 45g（共 3 枚）。"),
            weights: [7, 11, 16, 22, 29], weightTarget: 45, weightRequiredCount: 3, weightUnit: "g"
        ),
        VaultPuzzleSpec(
            kind: .balanceSum,
            title: LText("Bunker Pressure Weights", "掩体三联配平秤"),
            prompt: LText("Use EXACTLY 3 weights to equalize 52 PSI!", "恰好选用【3 枚】配重块调至 52 PSI！"),
            clueBody: LText("Constraint: Sum = 52 PSI with exactly 3 weights.", "必须恰好 3 枚之和为 52 PSI。"),
            hintNudge: LText("Include 31 PSI, then find two summing to 21.", "先选 31，再找两枚之和为 21。"),
            hintSolution: LText("Select 8 + 13 + 31 = 52 PSI.", "选中 8 + 13 + 31 = 52 PSI。"),
            weights: [8, 13, 17, 24, 31], weightTarget: 52, weightRequiredCount: 3, weightUnit: "PSI"
        ),
        VaultPuzzleSpec(
            kind: .balanceSum,
            title: LText("Anubis Heart Scale", "阿努比斯精准天平"),
            prompt: LText("Place EXACTLY 3 weights totaling 63g!", "恰好放置【3 枚】砝码使总重达到 63g！"),
            clueBody: LText("Constraint: Sum = 63g using exactly 3 weights.", "双重约束：恰好 3 枚且合计 63g。"),
            hintNudge: LText("35g plus two weights totaling 28g.", "35g 加上两枚合计 28g 的砝码。"),
            hintSolution: LText("Select 9g + 19g + 35g = 63g.", "选中 9 + 19 + 35 = 63g。"),
            weights: [9, 14, 19, 27, 35], weightTarget: 63, weightRequiredCount: 3, weightUnit: "g"
        ),
        VaultPuzzleSpec(
            kind: .balanceSum,
            title: LText("6-Weight Ballast Scale", "六砝码深潜压载秤"),
            prompt: LText("Choose EXACTLY 3 of 6 weights to hit 78 kg!", "从 6 枚压载块中恰好选【3 枚】配平至 78 kg！"),
            clueBody: LText("Constraint: Exactly 3 weights totaling 78 kg.", "恰好选用 3 枚，总重 78 kg。"),
            hintNudge: LText("Include 37 kg, then find two summing to 41 kg.", "先选 37 kg，再找两枚之和为 41 kg。"),
            hintSolution: LText("Select 18 + 23 + 37 = 78 kg (or 12 + 29 + 37).", "选中 18 + 23 + 37 = 78 kg（或 12 + 29 + 37）。"),
            weights: [5, 12, 18, 23, 29, 37], weightTarget: 78, weightRequiredCount: 3, weightUnit: "kg"
        ),
        VaultPuzzleSpec(
            kind: .balanceSum,
            title: LText("Obsidian Relic Scale", "黑曜圣物精密秤"),
            prompt: LText("Select EXACTLY 3 of 6 weights totaling 79g!", "从 6 枚砝码中恰好选【3 枚】等于 79g！"),
            clueBody: LText("Unique 3-weight solution among 6 weights!", "6 枚砝码中存在唯一的三砝码解！"),
            hintNudge: LText("Include 41g, then two weights summing to 38g.", "选 41g，再找两枚之和为 38g。"),
            hintSolution: LText("Select 13g + 25g + 41g = 79g.", "选中 13 + 25 + 41 = 79g。"),
            weights: [6, 13, 19, 25, 34, 41], weightTarget: 79, weightRequiredCount: 3, weightUnit: "g"
        ),
        VaultPuzzleSpec(
            kind: .balanceSum,
            title: LText("Skyship Trim Counterbalance", "飞艇三联配平阀"),
            prompt: LText("Choose EXACTLY 3 of 6 weights totaling 90 oz!", "恰好选【3 枚】配重块精准调至 90 oz！"),
            clueBody: LText("Target 90 oz using exactly 3 calibrated brass weights.", "恰好 3 枚之和等于 90 oz。"),
            hintNudge: LText("Include 47 oz, then pick two summing to 43 oz.", "含 47 oz，再找两枚之和为 43 oz。"),
            hintSolution: LText("Select 15 + 28 + 47 = 90 oz (or 7 + 36 + 47).", "选中 15 + 28 + 47 = 90 oz（或 7 + 36 + 47）。"),
            weights: [7, 15, 22, 28, 36, 47], weightTarget: 90, weightRequiredCount: 3, weightUnit: "oz"
        ),
        VaultPuzzleSpec(
            kind: .balanceSum,
            title: LText("Grandmaster Bullion Balance", "宗师黄金天平"),
            prompt: LText("Find the UNIQUE 3-weight triad summing to 106g!", "找出唯一的【3 枚】砝码组合使其精准等于 106g！"),
            clueBody: LText("Master Vault Scale: Exact 3 weights = 106g.", "宗师级配平：恰好 3 枚合计 106g。"),
            hintNudge: LText("53g is half of 106g — find two remaining weights that also total 53g!", "53g 正好是 106g 的一半——再找两枚之和为 53g！"),
            hintSolution: LText("Select 11g + 42g + 53g = 106g.", "选中 11 + 42 + 53 = 106g。"),
            weights: [11, 17, 23, 31, 42, 53], weightTarget: 106, weightRequiredCount: 3, weightUnit: "g"
        )
    ]

    // 11. ORGAN NOTES (5-pipe Victorian brass organ: 4->5->6 notes + Reverse Echo!)
    private static let organBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .organNotes,
            title: LText("4-Note Chamber Organ", "四音室内管风琴"),
            prompt: LText("Play the 4-pipe harmony on the brass organ.", "在五管黄铜风琴上奏出指定四音旋律。"),
            clueBody: LText("Sheet score: Pipe III → I → V → II", "乐谱音序：管 III → I → V → II"),
            hintNudge: LText("Pipes 3, 1, 5, 2.", "按顺序弹奏 3、1、5、2 号音管。"),
            hintSolution: LText("Play III → I → V → II.", "依次按 III → I → V → II。"),
            organAnswer: [2, 0, 4, 1]
        ),
        VaultPuzzleSpec(
            kind: .organNotes,
            title: LText("Opera Chord (4 Notes)", "歌剧四音和弦"),
            prompt: LText("Sound the 4 pipes indicated by the libretto.", "按歌剧乐谱奏响 4 枚风琴管。"),
            clueBody: LText("Libretto cue: V → II → IV → I", "乐谱提示：V → II → IV → I"),
            hintNudge: LText("Start on the highest pipe V.", "从最高的 V 号音管起音。"),
            hintSolution: LText("Play V → II → IV → I.", "依次按 V → II → IV → I。"),
            organAnswer: [4, 1, 3, 0]
        ),
        VaultPuzzleSpec(
            kind: .organNotes,
            title: LText("Reverse Echo Organ (4)", "逆行回声管风琴"),
            prompt: LText("Play the engraved melody BACKWARDS!", "将乐谱上的 4 音旋律【倒序】奏出！"),
            clueBody: LText("Score: II → V → I → IV\nWarning: Play in REVERSE (Right → Left)!", "谱面：II → V → I → IV\n警示：必须【从右向左倒奏】！"),
            hintNudge: LText("Reversed: IV → I → V → II.", "倒序为：IV → I → V → II。"),
            hintSolution: LText("Play IV → I → V → II.", "依次按 IV → I → V → II。"),
            organAnswer: [3, 0, 4, 1]
        ),
        VaultPuzzleSpec(
            kind: .organNotes,
            title: LText("5-Note Noir Nocturne", "五音雨夜夜曲琴"),
            prompt: LText("Play the 5-note harmonic sequence.", "奏响 5 音夜曲风琴序列。"),
            clueBody: LText("Nocturne phrase: I → IV → II → V → III", "夜曲乐句：I → IV → II → V → III"),
            hintNudge: LText("Alternating leaps: 1, 4, 2, 5, 3.", "跳跃音阶：1、4、2、5、3。"),
            hintSolution: LText("Play I → IV → II → V → III.", "依次按 I → IV → II → V → III。"),
            organAnswer: [0, 3, 1, 4, 2]
        ),
        VaultPuzzleSpec(
            kind: .organNotes,
            title: LText("5-Note Reverse Fugue", "五音逆行赋格风琴"),
            prompt: LText("Invert the 5-note bunker signal (play BACKWARDS)!", "将 5 音掩体乐句【倒序】演奏！"),
            clueBody: LText("Signal: III → V → II → I → IV\nRule: Play Right → Left!", "信号乐谱：III → V → II → I → IV\n规则：从右向左倒序弹奏！"),
            hintNudge: LText("Reversed: IV → I → II → V → III.", "倒序为：IV → I → II → V → III。"),
            hintSolution: LText("Play IV → I → II → V → III.", "依次按 IV → I → II → V → III。"),
            organAnswer: [3, 0, 1, 4, 2]
        ),
        VaultPuzzleSpec(
            kind: .organNotes,
            title: LText("5-Note Mirror Pitch", "五音音高镜像风琴"),
            prompt: LText("Mirror EVERY pipe: I↔V, II↔IV, III stays III!", "将每枚音管镜像翻转（I↔V，II↔IV，III不变）后奏出！"),
            clueBody: LText("Original score: I → II → III → V → II\nMirror Rule: 6 − Pipe (I→V, II→IV, III→III).", "原谱：I → II → III → V → II\n镜像规则：6 − 管号（I↔V, II↔IV, III不变）。"),
            hintNudge: LText("I→V, II→IV, III→III, V→I, II→IV.", "镜像转换：V → IV → III → I → IV。"),
            hintSolution: LText("Play V → IV → III → I → IV.", "依次按 V → IV → III → I → IV。"),
            organAnswer: [4, 3, 2, 0, 3]
        ),
        VaultPuzzleSpec(
            kind: .organNotes,
            title: LText("6-Note Sonar Chime", "六音声纳共鸣风琴"),
            prompt: LText("Play the 6-pipe resonance motif.", "奏响 6 音深海共鸣旋律。"),
            clueBody: LText("Motif: II → IV → I → V → III → II", "共鸣乐句：II → IV → I → V → III → II"),
            hintNudge: LText("Starts and ends on Pipe II.", "以 II 号管起音并收尾。"),
            hintSolution: LText("Play II → IV → I → V → III → II.", "依次按 II → IV → I → V → III → II。"),
            organAnswer: [1, 3, 0, 4, 2, 1]
        ),
        VaultPuzzleSpec(
            kind: .organNotes,
            title: LText("6-Note Reverse Echo", "六音神殿逆行回声"),
            prompt: LText("Play the 6-note temple hymn BACKWARDS!", "将 6 音圣殿圣歌【倒序】奏响！"),
            clueBody: LText("Hymn: V → I → III → IV → II → V\nRule: Play Right → Left!", "圣歌：V → I → III → IV → II → V\n规则：从右向左倒奏！"),
            hintNudge: LText("Reversed: V → II → IV → III → I → V.", "倒序：V → II → IV → III → I → V。"),
            hintSolution: LText("Play V → II → IV → III → I → V.", "依次按 V → II → IV → III → I → V。"),
            organAnswer: [4, 1, 3, 2, 0, 4]
        ),
        VaultPuzzleSpec(
            kind: .organNotes,
            title: LText("6-Note Shift (+1) Organ", "六音升调移位风琴"),
            prompt: LText("Shift EVERY pipe UP by +1 (V wraps to I)!", "将乐谱每枚音管升 1 格（V 回绕为 I）后奏出！"),
            clueBody: LText("Score: I → IV → V → II → III → V\nTranspose: +1 pipe (I→II, ..., V→I).", "原谱：I → IV → V → II → III → V\n升调规则：每管 +1（V→I）。"),
            hintNudge: LText("I→II, IV→V, V→I, II→III, III→IV, V→I.", "移调后：II → V → I → III → IV → I。"),
            hintSolution: LText("Play II → V → I → III → IV → I.", "依次按 II → V → I → III → IV → I。"),
            organAnswer: [1, 4, 0, 2, 3, 0]
        ),
        VaultPuzzleSpec(
            kind: .organNotes,
            title: LText("Grandmaster 6-Pipe Canon", "宗师六音倒影卡农"),
            prompt: LText("Play the 6-note score BACKWARDS AND MIRRORED (I↔V, II↔IV)!", "将 6 音乐谱【先倒序，再镜像 I↔V, II↔IV】后奏出！"),
            clueBody: LText("Score: I → III → V → II → IV → I\nStep 1 Reverse: I, IV, II, V, III, I\nStep 2 Mirror (6−n): V, II, IV, I, III, V!", "原谱：I → III → V → II → IV → I\n倒序再镜像（I↔V, II↔IV, III不变）！"),
            hintNudge: LText("Final transposed canon: V → II → IV → I → III → V.", "最终音序：V → II → IV → I → III → V。"),
            hintSolution: LText("Play V → II → IV → I → III → V.", "依次按 V → II → IV → I → III → V。"),
            organAnswer: [4, 1, 3, 0, 2, 4]
        )
    ]

    // 12. DEDUCTION PICK (10 Adult Math / Logic / Science / Number-Theory Filters)
    private static let deductionBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .deductionPick,
            title: LText("Prime Number Filter", "素数甄别锁"),
            prompt: LText("Select ALL 3 PRIME numbers among the 6 brass plates.", "从 6 枚黄铜铭牌中选出全部 3 个【素数】。"),
            clueBody: LText("A prime has no divisors other than 1 and itself.", "素数仅能被 1 和自身整除。"),
            hintNudge: LText("Watch out: 21 = 3×7, 27 = 3×9, 39 = 3×13.", "注意排除：21=3×7，27=3×9，39=3×13。"),
            hintSolution: LText("Select 19, 29, and 37.", "选中 19、29、37。"),
            pickOptions: [LText("19", "19"), LText("21", "21"), LText("27", "27"), LText("29", "29"), LText("37", "37"), LText("39", "39")],
            pickAnswer: [0, 3, 4]
        ),
        VaultPuzzleSpec(
            kind: .deductionPick,
            title: LText("Divisibility by 9 Filter", "九倍整除甄别锁"),
            prompt: LText("Select ALL 3 numbers divisible by 9.", "选出全部 3 个能被【9 整除】的数字。"),
            clueBody: LText("Rule of 9: a number is divisible by 9 iff its digit sum is a multiple of 9.", "整除规律：各位数字之和为 9 的倍数即可被 9 整除。"),
            hintNudge: LText("Check digit sums: 1+6+2=9, 2+4+3=9, 5+1+3=9.", "各位和为 9 的是 162、243、513。"),
            hintSolution: LText("Select 162, 243, and 513.", "选中 162、243、513。"),
            pickOptions: [LText("162", "162"), LText("214", "214"), LText("243", "243"), LText("319", "319"), LText("513", "513"), LText("622", "622")],
            pickAnswer: [0, 2, 4]
        ),
        VaultPuzzleSpec(
            kind: .deductionPick,
            title: LText("Perfect Squares Filter", "完全平方数甄别锁"),
            prompt: LText("Select ALL 3 PERFECT SQUARES (n²).", "选出全部 3 个【完全平方数】。"),
            clueBody: LText("Check squares between 10² and 20².", "在 10² 到 20² 之间甄别完全平方数。"),
            hintNudge: LText("13²=169, 15²=225, 17²=289.", "13²=169，15²=225，17²=289。"),
            hintSolution: LText("Select 169, 225, and 289.", "选中 169、225、289。"),
            pickOptions: [LText("148", "148"), LText("169", "169"), LText("192", "192"), LText("225", "225"), LText("264", "264"), LText("289", "289")],
            pickAnswer: [1, 3, 5]
        ),
        VaultPuzzleSpec(
            kind: .deductionPick,
            title: LText("Roman Numerals > 50", "罗马数字阈值甄别"),
            prompt: LText("Select ALL 3 Roman numerals GREATER than 50.", "选出全部 3 个【大于 50】的罗马数字。"),
            clueBody: LText("Reminder: X=10, L=50, C=100.", "提示：X=10，L=50，C=100。"),
            hintNudge: LText("XLIV=44, XLIX=49, XXXIX=39; LXII=62, LXXV=75, XC=90.", "大于 50 的为 LXII(62)、LXXV(75)、XC(90)。"),
            hintSolution: LText("Select LXII, LXXV, and XC.", "选中 LXII、LXXV、XC。"),
            pickOptions: [LText("XLIV", "XLIV"), LText("LXII", "LXII"), LText("XLIX", "XLIX"), LText("LXXV", "LXXV"), LText("XXXIX", "XXXIX"), LText("XC", "XC")],
            pickAnswer: [1, 3, 5]
        ),
        VaultPuzzleSpec(
            kind: .deductionPick,
            title: LText("Noble Gases Selector", "稀有气体元素盘"),
            prompt: LText("Select ALL 3 NOBLE GASES on the alchemical plaque.", "选出炼金牌上的全部 3 种【稀有气体元素】。"),
            clueBody: LText("Group 18 inert gases of the periodic table.", "元素周期表第 18 族惰性气体。"),
            hintNudge: LText("Neon (Ne), Argon (Ar), Xenon (Xe).", "氖（Ne）、氩（Ar）、氙（Xe）。"),
            hintSolution: LText("Select Ne, Ar, and Xe.", "选中 Ne、Ar、Xe。"),
            pickOptions: [LText("Ne · Neon", "Ne · 氖"), LText("Cl · Chlorine", "Cl · 氯"), LText("Ar · Argon", "Ar · 氩"), LText("Hg · Mercury", "Hg · 汞"), LText("Xe · Xenon", "Xe · 氙"), LText("Br · Bromine", "Br · 溴")],
            pickAnswer: [0, 2, 4]
        ),
        VaultPuzzleSpec(
            kind: .deductionPick,
            title: LText("Fibonacci Members Filter", "斐波那契数甄别盘"),
            prompt: LText("Select ALL 3 numbers belonging to the Fibonacci sequence.", "选出全部 3 个属于【斐波那契数列】的数。"),
            clueBody: LText("1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144...", "数列：…21, 34, 55, 89, 144…"),
            hintNudge: LText("34, 89, and 144 are Fibonacci terms.", "34、89、144 属于斐波那契数列。"),
            hintSolution: LText("Select 34, 89, and 144.", "选中 34、89、144。"),
            pickOptions: [LText("34", "34"), LText("48", "48"), LText("76", "76"), LText("89", "89"), LText("120", "120"), LText("144", "144")],
            pickAnswer: [0, 3, 5]
        ),
        VaultPuzzleSpec(
            kind: .deductionPick,
            title: LText("Dual-Condition Modulo Filter", "双条件同余甄别盘"),
            prompt: LText("Select ALL 3 numbers where (n mod 4 = 1) AND (n is ODD & > 30).", "选出全部 3 个满足【除以 4 余 1】且【大于 30】的数！"),
            clueBody: LText("Test each candidate: divide by 4, remainder must be 1, and value > 30.", "同时满足：数值 > 30 且除以 4 余数为 1。"),
            hintNudge: LText("37=4×9+1, 45=4×11+1, 53=4×13+1.", "37、45、53 均大于 30 且模 4 余 1。"),
            hintSolution: LText("Select 37, 45, and 53.", "选中 37、45、53。"),
            pickOptions: [LText("29", "29"), LText("37", "37"), LText("43", "43"), LText("45", "45"), LText("51", "51"), LText("53", "53")],
            pickAnswer: [1, 3, 5]
        ),
        VaultPuzzleSpec(
            kind: .deductionPick,
            title: LText("Powers of Two Filter", "二次幂数甄别盘"),
            prompt: LText("Select ALL 4 EXACT POWERS OF 2 (2ⁿ).", "选出全部【4 个】精准的 2 的整数次幂（2ⁿ）！"),
            clueBody: LText("Check 2⁵, 2⁶, 2⁷, 2⁸, 2⁹, 2¹⁰.", "核对 32, 64, 128, 256, 512, 1024。"),
            hintNudge: LText("64, 128, 256, and 512 are exact powers of 2.", "64、128、256、512 均为 2 的幂次。"),
            hintSolution: LText("Select 64, 128, 256, and 512.", "选中 64、128、256、512。"),
            pickOptions: [LText("64", "64"), LText("96", "96"), LText("128", "128"), LText("256", "256"), LText("384", "384"), LText("512", "512")],
            pickAnswer: [0, 2, 3, 5]
        ),
        VaultPuzzleSpec(
            kind: .deductionPick,
            title: LText("Multi-Rule Logic Filter", "复合数论四选盘"),
            prompt: LText("Select ALL 4 numbers divisible by 3 OR 5, but NOT by 2!", "选出全部【4 个】能被 3 或 5 整除、但【不能被 2 整除】的数！"),
            clueBody: LText("Must be ODD, and a multiple of 3 or 5.", "必须为奇数，且是 3 或 5 的倍数。"),
            hintNudge: LText("Exclude 30 (even) and 47 (prime).", "排除偶数 30 和素数 47，其余 4 个全选！"),
            hintSolution: LText("Select 15, 21, 35, and 55.", "选中 15、21、35、55。"),
            pickOptions: [LText("15", "15"), LText("21", "21"), LText("30", "30"), LText("35", "35"), LText("47", "47"), LText("55", "55")],
            pickAnswer: [0, 1, 3, 5]
        ),
        VaultPuzzleSpec(
            kind: .deductionPick,
            title: LText("Grandmaster Prime Triad", "宗师大素数甄别盘"),
            prompt: LText("Select ALL 3 PRIMES hidden among tricky composites!", "在易混淆合数中揪出全部 3 个真正的【大素数】！"),
            clueBody: LText("Watch for sneaky factors like 7, 11, and 13 (e.g. 91 = 7×13!).", "小心 7、11、13 的隐蔽乘积（如 91 = 7×13）！"),
            hintNudge: LText("91=7×13, 119=7×17, 143=11×13! The primes are 89, 101, 137.", "91=7×13，119=7×17，143=11×13！真素数为 89、101、137。"),
            hintSolution: LText("Select 89, 101, and 137.", "选中 89、101、137。"),
            pickOptions: [LText("89", "89"), LText("91", "91"), LText("101", "101"), LText("119", "119"), LText("137", "137"), LText("143", "143")],
            pickAnswer: [0, 2, 4]
        )
    ]

    // 13. MIRROR MATRIX (3-row Mirror -> 4-row Upside-Down Flip -> 4-row Cycle Shift!)
    private static let mirrorBank: [VaultPuzzleSpec] = [
        VaultPuzzleSpec(
            kind: .mirrorMatrix,
            title: LText("3-Row Mirror Stained Glass", "三行彩窗水平镜像"),
            prompt: LText("Complete the RIGHT pane as an exact horizontal MIRROR of the left.", "按左右轴对称镜像补全右侧彩窗图案。"),
            clueBody: LText("Each row on the right mirrors the glowing symbol on the left.", "右侧每行与左侧高光符文呈左右镜像对称。"),
            hintNudge: LText("Row 1: ☽, Row 2: ☀, Row 3: ★.", "第1行 ☽，第2行 ☀，第3行 ★。"),
            hintSolution: LText("Set right cells to ☽, ☀, ★.", "右侧依次设为 ☽、☀、★。"),
            matrixLeftRows: [["☽","·","·"], ["·","☀","·"], ["·","·","★"]],
            matrixAnswer: [0, 1, 2],
            matrixTransformTag: LText("↔ HORIZONTAL MIRROR", "↔ 左右镜像")
        ),
        VaultPuzzleSpec(
            kind: .mirrorMatrix,
            title: LText("3-Row Guild Crest Mirror", "三行行会徽章镜像"),
            prompt: LText("Match each row's mirrored crest on the right.", "补全右侧与左侧一一镜像对应的徽章。"),
            clueBody: LText("Cycle each right slot until it matches its row's symbol.", "点击右侧槽位循环切换，使其与同排符文对称。"),
            hintNudge: LText("Row 1: ★, Row 2: ☽, Row 3: ❖.", "第1行 ★，第2行 ☽，第3行 ❖。"),
            hintSolution: LText("Set right cells to ★, ☽, ❖.", "右侧依次设为 ★、☽、❖。"),
            matrixLeftRows: [["·","★","·"], ["☽","·","·"], ["·","·","❖"]],
            matrixAnswer: [2, 0, 3],
            matrixTransformTag: LText("↔ HORIZONTAL MIRROR", "↔ 左右镜像")
        ),
        VaultPuzzleSpec(
            kind: .mirrorMatrix,
            title: LText("3-Row Upside-Down Glass", "三行上下颠倒彩窗"),
            prompt: LText("FLIP VERTICALLY! Row 1 mirrors Row 3, and Row 3 mirrors Row 1!", "上下翻转镜像！右侧第 1 行对应左侧第 3 行，依次倒置！"),
            clueBody: LText("Vertical Inversion: Top↔Bottom!", "垂直倒影：第 1 行与第 3 行互换！"),
            hintNudge: LText("Read left column bottom-to-top: ❖, ☽, ☀.", "将左侧从下往上读：❖、☽、☀。"),
            hintSolution: LText("Set right cells top-to-bottom: ❖, ☽, ☀.", "右侧由上至下设为：❖、☽、☀。"),
            matrixLeftRows: [["☀","·","·"], ["·","☽","·"], ["·","·","❖"]],
            matrixAnswer: [3, 0, 1],
            matrixTransformTag: LText("↕ VERTICAL FLIP", "↕ 上下颠倒")
        ),
        VaultPuzzleSpec(
            kind: .mirrorMatrix,
            title: LText("4-Row Vertical Inversion", "四行垂直倒影彩窗"),
            prompt: LText("FLIP UPSIDE-DOWN! Fill all 4 right slots from bottom to top of the left.", "上下彻底倒置！将左侧 4 行从底向上填入右侧！"),
            clueBody: LText("Row 1←Left 4, Row 2←Left 3, Row 3←Left 2, Row 4←Left 1.", "右1←左4，右2←左3，右3←左2，右4←左1。"),
            hintNudge: LText("Bottom-to-top of left: ★, ☽, ❖, ☀.", "左侧自下而上依次为：★、☽、❖、☀。"),
            hintSolution: LText("Set right cells: ★, ☽, ❖, ☀.", "右侧依次设为：★、☽、❖、☀。"),
            matrixLeftRows: [["☀","·","·"], ["·","❖","·"], ["·","·","☽"], ["★","·","·"]],
            matrixAnswer: [2, 0, 3, 1],
            matrixTransformTag: LText("↕ 4-ROW FLIP", "↕ 四行倒置")
        ),
        VaultPuzzleSpec(
            kind: .mirrorMatrix,
            title: LText("4-Row Bunker Flip Matrix", "四行掩体倒影矩阵"),
            prompt: LText("Invert the 4-row optical signal vertically!", "将 4 行光学符号矩阵垂直翻转输入！"),
            clueBody: LText("Bottom-to-top inversion across 4 rows.", "四行上下倒序映射。"),
            hintNudge: LText("Read left bottom-up: ☽, ★, ☀, ❖.", "左侧自底向上：☽、★、☀、❖。"),
            hintSolution: LText("Set right cells: ☽, ★, ☀, ❖.", "右侧依次设为：☽、★、☀、❖。"),
            matrixLeftRows: [["·","❖","·"], ["☀","·","·"], ["·","·","★"], ["·","☽","·"]],
            matrixAnswer: [0, 2, 1, 3],
            matrixTransformTag: LText("↕ 4-ROW FLIP", "↕ 四行倒置")
        ),
        VaultPuzzleSpec(
            kind: .mirrorMatrix,
            title: LText("4-Row Cycle-Down Shift", "四行顺位下移矩阵"),
            prompt: LText("SHIFT DOWN BY 1 ROW! Bottom row wraps to top!", "全部向下顺移 1 行（底行回绕至顶行）！"),
            clueBody: LText("Rule: Right[1]=Left[4], Right[2]=Left[1], Right[3]=Left[2], Right[4]=Left[3].", "下移 1 行：右1=左4，右2=左1，右3=左2，右4=左3。"),
            hintNudge: LText("Wrap bottom ★ to top, then shift ☽, ☀, ❖ down.", "底行 ★ 移到顶行，其余顺延下移。"),
            hintSolution: LText("Set right cells: ★, ☽, ☀, ❖.", "右侧依次设为：★、☽、☀、❖。"),
            matrixLeftRows: [["☽","·","·"], ["·","☀","·"], ["·","·","❖"], ["★","·","·"]],
            matrixAnswer: [2, 0, 1, 3],
            matrixTransformTag: LText("↓ CYCLE SHIFT +1", "↓ 顺位下移 1 行")
        ),
        VaultPuzzleSpec(
            kind: .mirrorMatrix,
            title: LText("4-Row Cycle-Up Shift", "四行顺位上移矩阵"),
            prompt: LText("SHIFT UP BY 1 ROW! Top row wraps to bottom!", "全部向上顺移 1 行（顶行回绕至底行）！"),
            clueBody: LText("Rule: Right[1]=Left[2], Right[2]=Left[3], Right[3]=Left[4], Right[4]=Left[1].", "上移 1 行：右1=左2，右2=左3，右3=左4，右4=左1。"),
            hintNudge: LText("Left top ❖ moves to bottom: ☀, ★, ☽, ❖.", "顶行 ❖ 移到底行：☀、★、☽、❖。"),
            hintSolution: LText("Set right cells: ☀, ★, ☽, ❖.", "右侧依次设为：☀、★、☽、❖。"),
            matrixLeftRows: [["·","❖","·"], ["☀","·","·"], ["·","·","★"], ["☽","·","·"]],
            matrixAnswer: [1, 2, 0, 3],
            matrixTransformTag: LText("↑ CYCLE SHIFT −1", "↑ 顺位上移 1 行")
        ),
        VaultPuzzleSpec(
            kind: .mirrorMatrix,
            title: LText("4-Row Pair-Swap Matrix", "四行成对互换矩阵"),
            prompt: LText("SWAP PAIRS: swap (Row 1 ↔ Row 2) AND (Row 3 ↔ Row 4)!", "成对互换：第 1、2 行互换，第 3、4 行互换！"),
            clueBody: LText("Rule: Right order is Left[2], Left[1], Left[4], Left[3].", "规则：右侧顺序为 左2、左1、左4、左3。"),
            hintNudge: LText("(☽,☀)→(☀,☽) and (★,❖)→(❖,★).", "前两行互换得 ☀,☽；后两行互换得 ❖,★。"),
            hintSolution: LText("Set right cells: ☀, ☽, ❖, ★.", "右侧依次设为：☀、☽、❖、★。"),
            matrixLeftRows: [["☽","·","·"], ["·","☀","·"], ["·","·","★"], ["❖","·","·"]],
            matrixAnswer: [1, 0, 3, 2],
            matrixTransformTag: LText("⇅ PAIR SWAP", "⇅ 成对互换")
        ),
        VaultPuzzleSpec(
            kind: .mirrorMatrix,
            title: LText("4-Row Half-Swap Matrix", "四行半区对调矩阵"),
            prompt: LText("SWAP HALVES: move bottom half (3,4) to top, and top half (1,2) to bottom!", "上下半区对调：将后两行 (3,4) 移至上方，前两行 (1,2) 移至下方！"),
            clueBody: LText("Rule: Right order is Left[3], Left[4], Left[1], Left[2].", "规则：右侧顺序为 左3、左4、左1、左2。"),
            hintNudge: LText("Left 3,4 are ❖,☽; Left 1,2 are ★,☀.", "左3、4为 ❖,☽；左1、2为 ★,☀。"),
            hintSolution: LText("Set right cells: ❖, ☽, ★, ☀.", "右侧依次设为：❖、☽、★、☀。"),
            matrixLeftRows: [["★","·","·"], ["·","☀","·"], ["·","·","❖"], ["·","☽","·"]],
            matrixAnswer: [3, 0, 2, 1],
            matrixTransformTag: LText("⇵ HALF SWAP", "⇵ 上下半区对调")
        ),
        VaultPuzzleSpec(
            kind: .mirrorMatrix,
            title: LText("Grandmaster Flip + Shift", "宗师倒置再移位阵"),
            prompt: LText("First FLIP upside-down (4,3,2,1), then SHIFT DOWN by 1 (1,4,3,2)!", "先上下倒置（4,3,2,1），再向下顺移 1 行（即 1,4,3,2）！"),
            clueBody: LText("Combined Transform: Right = Left[1], Left[4], Left[3], Left[2].", "复合变换：先倒序再下移 1 格 = 左1、左4、左3、左2。"),
            hintNudge: LText("Left[1]=☀, Left[4]=☽, Left[3]=★, Left[2]=❖.", "左1=☀、左4=☽、左3=★、左2=❖。"),
            hintSolution: LText("Set right cells: ☀, ☽, ★, ❖.", "右侧依次设为：☀、☽、★、❖。"),
            matrixLeftRows: [["☀","·","·"], ["·","❖","·"], ["·","·","★"], ["☽","·","·"]],
            matrixAnswer: [1, 0, 2, 3],
            matrixTransformTag: LText("↕+↓ FLIP & SHIFT", "↕+↓ 倒置再下移")
        )
    ]

    static let matrixSymbols: [String] = ["☽", "☀", "★", "❖"]
}
