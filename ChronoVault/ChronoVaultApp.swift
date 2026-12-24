import SwiftUI

@main
struct ChronoVaultApp: App {
    @StateObject private var store = EscapeStore()

    var body: some Scene {
        WindowGroup {
            ContentView()
                .environmentObject(store)
                .preferredColorScheme(.dark)
                .onAppear {
                    #if DEBUG
                    configureScreenshotLaunchIfRequested()
                    #endif
                }
        }
    }

    #if DEBUG
    private func configureScreenshotLaunchIfRequested() {
        let args = ProcessInfo.processInfo.arguments
        guard let idx = args.firstIndex(of: "-screenshotScreen"), idx + 1 < args.count else {
            return
        }
        let scene = args[idx + 1]
        store.configureDemoScreenshotScene(scene)
    }
    #endif
}
