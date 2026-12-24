import Foundation

enum AppLanguage: String, CaseIterable, Codable, Identifiable {
    case en
    case zh

    var id: String { rawValue }

    var shortLabel: String {
        switch self {
        case .en: return "EN"
        case .zh: return "中文"
        }
    }

    var displayName: String {
        switch self {
        case .en: return "English"
        case .zh: return "简体中文"
        }
    }

    var toggled: AppLanguage {
        self == .en ? .zh : .en
    }
}

struct LText: Hashable, Codable {
    let en: String
    let zh: String

    init(_ en: String, _ zh: String) {
        self.en = en
        self.zh = zh
    }

    func value(for lang: AppLanguage) -> String {
        switch lang {
        case .en: return en
        case .zh: return zh
        }
    }
}
