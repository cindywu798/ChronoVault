import SwiftUI

struct ContentView: View {
    @EnvironmentObject var store: EscapeStore

    var body: some View {
        Group {
            switch store.route {
            case .title:
                TitleScreenView()
            case .chapters:
                ChapterSelectView()
            case .playing:
                GameScreenView()
            case .vaultsMap:
                HundredVaultsMapView()
            case .vaultsPlaying:
                HundredVaultsPlayView()
            }
        }
        .animation(.easeInOut(duration: 0.25), value: store.route)
    }
}
