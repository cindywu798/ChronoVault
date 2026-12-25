import Foundation
import SwiftUI

// MARK: - Chapters & Directions

enum ChapterID: String, CaseIterable, Codable, Identifiable {
    case study
    case conservatory
    case observatory

    var id: String { rawValue }

    var romanNumeral: String {
        switch self {
        case .study: return "I"
        case .conservatory: return "II"
        case .observatory: return "III"
        }
    }

    var title: LText {
        switch self {
        case .study:
            return LText("The Horologist's Study", "钟表师书房")
        case .conservatory:
            return LText("The Botanical Conservatory", "温室博物阁")
        case .observatory:
            return LText("The Celestial Observatory", "星象天球室")
        }
    }

    var subtitle: LText {
        switch self {
        case .study:
            return LText("1894 · Brass, Mahogany & Tickwork", "1894 · 黄铜、胡桃木与机芯")
        case .conservatory:
            return LText("Sunbeams, Glass & Steam Valvery", "日光棱镜、玻璃穹顶与蒸汽阀")
        case .observatory:
            return LText("Starlight, Astrolabes & The Chronosphere", "星图、星盘与永恒时计仪")
        }
    }

    var introStory: LText {
        switch self {
        case .study:
            return LText(
                "Master horologist Arthur Vance vanished behind the heavy oak doors of his study. Inspect all four walls, decode his clockwork curio locks, and forge the Master Brass Key.",
                "大钟表师亚瑟·范斯消失在这间反锁的胡桃木书房中。环视四面墙体，破译精密黄铜机关，拼合出逃离所需的总钥匙。"
            )
        case .conservatory:
            return LText(
                "Beyond the study lies Vance's glass-domed conservatory. Balance the apothecary scale, guide the sunbeam across crystal mirrors, and equalize steam pressure to unseal the iron gate.",
                "穿过书房便是范斯的玻璃温室。平衡药剂天平、折射日光棱镜并精确校准蒸汽压力，开启铁艺穹顶大门。"
            )
        case .observatory:
            return LText(
                "At the estate's highest spire awaits the Chronosphere. Peer through the brass refractor, harmonize the star organ, align the astrolabe, and energize the grand orrery.",
                "庄园最高处的穹顶藏着永恒时计仪。透过黄铜望远镜观测星象、奏响星辰管风琴、对齐同心星盘并接通天球仪能量。"
            )
        }
    }

    var escapeEpilogue: LText {
        switch self {
        case .study:
            return LText(
                "The oak deadbolts withdraw with a resonant brass chime. Warm evening light spills across the threshold toward the glass conservatory.",
                "厚重的铁闩伴随清脆的黄铜鸣响缓缓收回，暮色暖光倾泻而入，通往玻璃温室的大门已经敞开。"
            )
        case .conservatory:
            return LText(
                "Hissing steam releases the wrought-iron gate. Spiral brass stairs climb upward into the starlit observatory dome.",
                "温暖蒸汽松开了铁艺大门的液压锁扣，螺旋黄铜阶梯向上延伸，直抵星光闪烁的天球观测台。"
            )
        case .observatory:
            return LText(
                "The starlight vault irises open, revealing Arthur Vance's Eternal Chronosphere turning silently in golden aurora—a testament to curiosity and craft.",
                "星光秘库如花瓣般徐徐绽放，亚瑟·范斯的永恒时计仪在金色极光中静静运转——所有谜团终获圆满。"
            )
        }
    }

    var nextChapter: ChapterID? {
        switch self {
        case .study: return .conservatory
        case .conservatory: return .observatory
        case .observatory: return nil
        }
    }

    var accentHex: String {
        switch self {
        case .study: return "D4A24C"
        case .conservatory: return "5FB487"
        case .observatory: return "7AA2F7"
        }
    }
}

enum WallDirection: Int, CaseIterable, Codable, Identifiable {
    case north = 0
    case east = 1
    case south = 2
    case west = 3

    var id: Int { rawValue }

    var shortCode: LText {
        switch self {
        case .north: return LText("N", "北")
        case .east: return LText("E", "东")
        case .south: return LText("S", "南")
        case .west: return LText("W", "西")
        }
    }

    func wallName(for chapter: ChapterID) -> LText {
        switch (chapter, self) {
        case (.study, .north): return LText("North · Clock & Exit Door", "北墙 · 座钟与大门")
        case (.study, .east): return LText("East · Naturalist Workbench", "东墙 · 博物工作台")
        case (.study, .south): return LText("South · Library & Gramophone", "南墙 · 藏书壁与留声机")
        case (.study, .west): return LText("West · Gear Wall & Safe", "西墙 · 齿轮墙与密码箱")

        case (.conservatory, .north): return LText("North · Iron Gate & Transom", "北墙 · 铁艺门与彩窗")
        case (.conservatory, .east): return LText("East · Apothecary Balance", "东墙 · 药剂天平柜")
        case (.conservatory, .south): return LText("South · Prism Table & Terrarium", "南墙 · 棱镜台与生态箱")
        case (.conservatory, .west): return LText("West · Brass Steam Boiler", "西墙 · 蒸汽压力炉")

        case (.observatory, .north): return LText("North · Starlight Vault & Chart", "北墙 · 星光秘库与星图")
        case (.observatory, .east): return LText("East · Telescope & Cipher Desk", "东墙 · 望远镜与星盘桌")
        case (.observatory, .south): return LText("South · Astro-Organ & Cabinet", "南墙 · 星辰风琴与器械柜")
        case (.observatory, .west): return LText("West · Conduit Matrix & Orrery", "西墙 · 导能矩阵与天球仪")
        }
    }

    var leftWall: WallDirection {
        WallDirection(rawValue: (rawValue + 3) % 4) ?? .north
    }

    var rightWall: WallDirection {
        WallDirection(rawValue: (rawValue + 1) % 4) ?? .north
    }
}

// MARK: - Artifacts / Inventory Items

enum ItemID: String, CaseIterable, Codable, Identifiable {
    // Chapter I: Study
    case loupe
    case crank
    case brassGear
    case pendulumWeight
    case keyBow
    case keyBlade
    case masterKey

    // Chapter II: Conservatory
    case weight3g
    case weight8g
    case prismLens
    case valveWrench
    case medallionLeft
    case medallionRight
    case sunMedallion

    // Chapter III: Observatory
    case lensKey
    case dynamoFuse
    case saturnRing
    case astrolabeRing
    case astrolabeCore
    case astrolabeKey

    var id: String { rawValue }

    var name: LText {
        switch self {
        case .loupe: return LText("Brass Loupe", "黄铜放大镜")
        case .crank: return LText("Winding Crank", "黄铜摇柄")
        case .brassGear: return LText("Medium Brass Gear", "中型黄铜齿轮")
        case .pendulumWeight: return LText("Pendulum Weight", "座钟铅锤")
        case .keyBow: return LText("Key Bow (Top)", "钥匙柄（上半段）")
        case .keyBlade: return LText("Key Blade (Tip)", "钥匙齿（下半段）")
        case .masterKey: return LText("Master Brass Key", "钟表师总钥匙")

        case .weight3g: return LText("3g Brass Weight", "3克黄铜砝码")
        case .weight8g: return LText("8g Brass Weight", "8克黄铜砝码")
        case .prismLens: return LText("Quartz Prism", "石英折射棱镜")
        case .valveWrench: return LText("Brass Valve Wrench", "黄铜阀门扳手")
        case .medallionLeft: return LText("Sun Disc (Left)", "太阳徽章（左半）")
        case .medallionRight: return LText("Sun Disc (Right)", "太阳徽章（右半）")
        case .sunMedallion: return LText("Golden Sun Medallion", "完整太阳金徽")

        case .lensKey: return LText("Eyepiece Key", "目镜解锁匙")
        case .dynamoFuse: return LText("Dynamo Fuse", "直流导能管")
        case .saturnRing: return LText("Brass Saturn Ring", "黄铜土星环")
        case .astrolabeRing: return LText("Astrolabe Outer Ring", "星盘外环")
        case .astrolabeCore: return LText("Astrolabe Core Gem", "星盘核心宝石")
        case .astrolabeKey: return LText("Radiant Astrolabe Key", "星象星盘密钥")
        }
    }

    var detail: LText {
        switch self {
        case .loupe:
            return LText("10x horologist's magnifying lens. Reveals microscopic etchings on brass.", "10倍钟表师目镜，可看清黄铜上的微雕铭文。")
        case .crank:
            return LText("An S-shaped brass crank handle with a square drive socket.", "带方形卡槽的S形黄铜手摇柄，适配留声机主轴。")
        case .brassGear:
            return LText("Precision-milled 12-tooth brass spur gear engraved with a golden arrow.", "精密铣制的12齿黄铜齿轮，刻有金色指向箭头。")
        case .pendulumWeight:
            return LText("Heavy cylindrical brass clock weight with a top hook.", "沉甸甸的圆柱形黄铜钟锤，顶端配有挂钩。")
        case .keyBow:
            return LText("Ornate clover-shaped bow of a split key. Has a threaded collar—combine with its blade.", "镂空三叶草形钥匙柄，带螺纹接口，可与钥匙齿拼接。")
        case .keyBlade:
            return LText("Precision-cut wards of a master key. Combine with the Key Bow in your satchel.", "精密切割的总钥匙齿段，可在背包中与钥匙柄组合。")
        case .masterKey:
            return LText("Arthur Vance's assembled Master Brass Key. Opens the unbolted oak study door.", "完整拼合的亚瑟·范斯总钥匙，可开启解除铁闩的书房大门。")

        case .weight3g:
            return LText("Calibrated 3-gram apothecary brass weight.", "精准校准的3克药剂室黄铜砝码。")
        case .weight8g:
            return LText("Calibrated 8-gram apothecary brass weight.", "精准校准的8克药剂室黄铜砝码。")
        case .prismLens:
            return LText("Faceted crystal prism mounted in a brass swivel ring for bending sunbeams.", "镶嵌在黄铜旋转座上的切面石英棱镜，可折射日光。")
        case .valveWrench:
            return LText("Heavy cast-brass square wrench for loosening seized steam valves.", "厚重的铸铜方口扳手，可松开卡死的蒸汽阀门。")
        case .medallionLeft:
            return LText("Left crescent of a gilded botanical medallion. Combine with the right half.", "镀金植物徽章的左半块，可与右半块拼合。")
        case .medallionRight:
            return LText("Right crescent of a gilded botanical medallion. Combine with the left half.", "镀金植物徽章的右半块，可与左半块拼合。")
        case .sunMedallion:
            return LText("Complete radiant sun medallion. Fits the conservatory iron gate recess.", "完整的炽阳金徽，严丝合缝地嵌入温室铁艺门锁槽。")

        case .lensKey:
            return LText("Small notched brass key stamped 'Refractor Cap'.", "刻有“折射镜盖”字样的精巧黄铜小钥匙。")
        case .dynamoFuse:
            return LText("Glass-and-copper arc fuse glowing faintly with stored amber charge.", "玻璃与紫铜制成的导能保险管，微弱散发琥珀色电弧。")
        case .saturnRing:
            return LText("Engraved brass orbital ring belonging to a tabletop celestial orrery.", "精致镌刻的黄铜土星光环，属于天球仪缺失的轨道部件。")
        case .astrolabeRing:
            return LText("Graduated brass astrolabe frame missing its central sapphire core. Combine to complete.", "刻满度数的黄铜星盘外环，缺少中央核心宝石，可组合。")
        case .astrolabeCore:
            return LText("Cut star-sapphire lens encased in brass claws. Combine with the Astrolabe Outer Ring.", "黄铜爪镶的星光蓝宝石核心，可与星盘外环拼合。")
        case .astrolabeKey:
            return LText("Complete Radiant Astrolabe Key. Unlocks the powered Starlight Vault.", "完整发光的星象星盘密钥，用于开启已通电的星光秘库。")
        }
    }

    var symbolName: String {
        switch self {
        case .loupe: return "magnifyingglass"
        case .crank: return "arrow.triangle.2.circlepath"
        case .brassGear: return "gearshape.fill"
        case .pendulumWeight: return "scalemass.fill"
        case .keyBow: return "key.horizontal"
        case .keyBlade: return "wrench.adjustable"
        case .masterKey: return "key.fill"

        case .weight3g: return "scalemass"
        case .weight8g: return "scalemass.fill"
        case .prismLens: return "diamond.fill"
        case .valveWrench: return "wrench.and.screwdriver.fill"
        case .medallionLeft: return "moon.fill"
        case .medallionRight: return "sun.haze.fill"
        case .sunMedallion: return "sun.max.fill"

        case .lensKey: return "key.viewfinder"
        case .dynamoFuse: return "bolt.batteryblock.fill"
        case .saturnRing: return "globe.americas.fill"
        case .astrolabeRing: return "circle.dashed"
        case .astrolabeCore: return "sparkles"
        case .astrolabeKey: return "star.circle.fill"
        }
    }

    var tintHex: String {
        switch self {
        case .masterKey, .sunMedallion, .astrolabeKey: return "F6C762"
        case .prismLens, .astrolabeCore: return "7BE0FF"
        case .dynamoFuse: return "FFA94D"
        default: return "D9AE66"
        }
    }

    static func craftResult(for a: ItemID, and b: ItemID) -> ItemID? {
        let pair = Set([a, b])
        if pair == Set([.keyBow, .keyBlade]) { return .masterKey }
        if pair == Set([.medallionLeft, .medallionRight]) { return .sunMedallion }
        if pair == Set([.astrolabeRing, .astrolabeCore]) { return .astrolabeKey }
        return nil
    }
}

// MARK: - Close-Up Modal Targets

enum CloseUpID: String, Identifiable {
    // Chapter I
    case studyJournal
    case studySpecimens
    case studyDeskDrawer
    case studyPortrait
    case studySafe
    case studyGrandfatherClock
    case studyGramophone
    case studyBookshelf
    case studyGearWall
    case studyExitDoor

    // Chapter II
    case consFolio
    case consTransom
    case consTerrarium
    case consScale
    case consPrismTable
    case consBirdcage
    case consBoiler
    case consExitGate

    // Chapter III
    case obsLetter
    case obsStarChart
    case obsTelescope
    case obsCabinet
    case obsOrgan
    case obsCipherDisc
    case obsConduitMatrix
    case obsOrrery
    case obsExitVault

    var id: String { rawValue }

    var title: LText {
        switch self {
        case .studyJournal: return LText("Vance's Study Journal", "范斯的书房手札")
        case .studySpecimens: return LText("Atlas Moth Specimen Case", "大皇蛾标本玻璃匣")
        case .studyDeskDrawer: return LText("Brass Roller Desk Drawer", "工作台四位黄铜密码抽屉")
        case .studyPortrait: return LText("Portrait of Arthur Vance", "亚瑟·范斯的油画肖像")
        case .studySafe: return LText("Astronomical Brass Safe", "星象三环密码箱")
        case .studyGrandfatherClock: return LText("Mahogany Grandfather Clock", "胡桃木落地座钟")
        case .studyGramophone: return LText("Antique Brass Gramophone", "古董黄铜留声机")
        case .studyBookshelf: return LText("Gilded Chronicle Bookshelf", "烫金典籍书架")
        case .studyGearWall: return LText("Coupled Gear Mechanism", "联动黄铜齿轮机关")
        case .studyExitDoor: return LText("Heavy Oak Study Door", "厚重橡木书房大门")

        case .consFolio: return LText("Pressed Botanist's Folio", "植物学家压花手稿")
        case .consTransom: return LText("Stained-Glass Blossom Transom", "彩绘玻璃花窗横梁")
        case .consTerrarium: return LText("Locked Glass Terrarium", "四瓣密码生态玻璃箱")
        case .consScale: return LText("Apothecary Brass Balance", "药剂室精密天平")
        case .consPrismTable: return LText("Sunbeam Prism Table", "日光棱镜折射台")
        case .consBirdcage: return LText("Hanging Brass Birdcage", "悬吊黄铜鸟笼")
        case .consBoiler: return LText("Victorian Steam Boiler", "维多利亚蒸汽压力炉")
        case .consExitGate: return LText("Wrought-Iron Conservatory Gate", "温室铁艺穹顶大门")

        case .obsLetter: return LText("Vance's Final Letter", "范斯的最后书信")
        case .obsStarChart: return LText("Indigo Enamel Star Chart", "靛蓝珐琅星象图")
        case .obsTelescope: return LText("Brass Refracting Telescope", "黄铜折射望远镜")
        case .obsCabinet: return LText("Coordinate Instrument Cabinet", "星历坐标器械柜")
        case .obsOrgan: return LText("5-Pipe Brass Astro-Organ", "五管黄铜星辰风琴")
        case .obsCipherDisc: return LText("Concentric Astrolabe Disc", "三环同心星盘密码盘")
        case .obsConduitMatrix: return LText("3×3 Celestial Conduit Matrix", "3×3 天穹导能矩阵")
        case .obsOrrery: return LText("Grand Celestial Orrery", "机械天球仪底座")
        case .obsExitVault: return LText("Starlight Vault Hatch", "星光秘库巨门")
        }
    }
}

// MARK: - Journal, Hints, Conduit & Persistence

struct ClueEntry: Identifiable, Codable, Hashable {
    let id: String
    let title: LText
    let body: LText
    let tag: LText
}

enum HintTier: Int, CaseIterable {
    case nudge = 1
    case clue = 2
    case solution = 3

    var label: LText {
        switch self {
        case .nudge: return LText("Tier 1 · Gentle Nudge", "一层 · 轻度方向提示")
        case .clue: return LText("Tier 2 · Deduction Clue", "二层 · 逻辑推理线索")
        case .solution: return LText("Tier 3 · Direct Solution", "三层 · 完整破解步骤")
        }
    }
}

struct ContextualHint {
    let nudge: LText
    let clue: LText
    let solution: LText

    func text(for tier: HintTier) -> LText {
        switch tier {
        case .nudge: return nudge
        case .clue: return clue
        case .solution: return solution
        }
    }
}

enum PipeShape: Int, Codable {
    case straight
    case elbow
    case tee

    /// Bitmask: N=1, E=2, S=4, W=8
    func openings(rotation: Int) -> Int {
        let r = ((rotation % 4) + 4) % 4
        let base: Int
        switch self {
        case .straight: base = 1 | 4         // N, S
        case .elbow:    base = 1 | 2         // N, E
        case .tee:      base = 1 | 2 | 8     // N, E, W
        }
        var result = 0
        for bit in 0..<4 {
            if (base & (1 << bit)) != 0 {
                let shifted = (bit + r) % 4
                result |= (1 << shifted)
            }
        }
        return result
    }
}

struct ConduitTile: Codable, Hashable {
    let shape: PipeShape
    var rotation: Int // 0..3
}

struct ChapterRecord: Codable, Hashable {
    var completed: Bool = false
    var bestSeconds: Int? = nil
    var bestStars: Int = 0
}

enum AppRoute: Equatable {
    case title
    case chapters
    case playing(ChapterID)
    case vaultsMap
    case vaultsPlaying(Int)
}
