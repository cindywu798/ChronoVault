import Foundation
#if canImport(UIKit)
import UIKit
#endif

final class HapticsManager {
    static let shared = HapticsManager()

    var isEnabled: Bool {
        get {
            if UserDefaults.standard.object(forKey: "ChronoVault.hapticsEnabled") == nil { return true }
            return UserDefaults.standard.bool(forKey: "ChronoVault.hapticsEnabled")
        }
        set {
            UserDefaults.standard.set(newValue, forKey: "ChronoVault.hapticsEnabled")
        }
    }

    private init() {}

    func brassTap() {
        #if canImport(UIKit)
        guard isEnabled else { return }
        let gen = UIImpactFeedbackGenerator(style: .light)
        gen.prepare()
        gen.impactOccurred(intensity: 0.72)
        #endif
    }

    func tumblerTick() {
        #if canImport(UIKit)
        guard isEnabled else { return }
        let gen = UISelectionFeedbackGenerator()
        gen.prepare()
        gen.selectionChanged()
        #endif
    }

    func heavyMechanism() {
        #if canImport(UIKit)
        guard isEnabled else { return }
        let gen = UIImpactFeedbackGenerator(style: .heavy)
        gen.prepare()
        gen.impactOccurred(intensity: 0.9)
        #endif
    }

    func unlockSuccess() {
        #if canImport(UIKit)
        guard isEnabled else { return }
        let gen = UINotificationFeedbackGenerator()
        gen.prepare()
        gen.notificationOccurred(.success)
        #endif
    }

    func lockedError() {
        #if canImport(UIKit)
        guard isEnabled else { return }
        let gen = UINotificationFeedbackGenerator()
        gen.prepare()
        gen.notificationOccurred(.warning)
        #endif
    }
}
