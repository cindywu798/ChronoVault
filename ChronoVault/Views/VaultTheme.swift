import SwiftUI

enum VaultTheme {
    // Rich Victorian Brass & Mahogany Palette
    static let walnutDeep     = Color(red: 0.08, green: 0.055, blue: 0.04)
    static let walnutMid      = Color(red: 0.14, green: 0.095, blue: 0.065)
    static let walnutLight    = Color(red: 0.22, green: 0.145, blue: 0.095)
    static let velvetSlot     = Color(red: 0.07, green: 0.095, blue: 0.085)
    static let emeraldDark    = Color(red: 0.06, green: 0.16, blue: 0.13)
    static let indigoNight    = Color(red: 0.055, green: 0.075, blue: 0.16)

    static let brassBright    = Color(red: 0.94, green: 0.78, blue: 0.44)
    static let brassMid       = Color(red: 0.78, green: 0.58, blue: 0.26)
    static let brassDark      = Color(red: 0.44, green: 0.30, blue: 0.12)
    static let amberGlow      = Color(red: 1.00, green: 0.75, blue: 0.32)

    static let parchment      = Color(red: 0.95, green: 0.90, blue: 0.79)
    static let parchmentEdge  = Color(red: 0.84, green: 0.75, blue: 0.58)
    static let inkSepia       = Color(red: 0.21, green: 0.13, blue: 0.07)
    static let creamText      = Color(red: 0.96, green: 0.92, blue: 0.84)
    static let mutedBrassText = Color(red: 0.78, green: 0.70, blue: 0.56)

    static let solvedEmerald  = Color(red: 0.35, green: 0.82, blue: 0.56)
    static let crimsonSeal    = Color(red: 0.76, green: 0.24, blue: 0.22)

    static var brassGradient: LinearGradient {
        LinearGradient(
            colors: [brassBright, brassMid, brassDark, brassMid],
            startPoint: .topLeading,
            endPoint: .bottomTrailing
        )
    }

    static var brassPlateGradient: LinearGradient {
        LinearGradient(
            colors: [
                Color(red: 0.24, green: 0.16, blue: 0.10),
                Color(red: 0.13, green: 0.085, blue: 0.055)
            ],
            startPoint: .top,
            endPoint: .bottom
        )
    }

    static func color(hex: String) -> Color {
        var clean = hex.trimmingCharacters(in: .whitespacesAndNewlines)
        if clean.hasPrefix("#") { clean.removeFirst() }
        var val: UInt64 = 0
        Scanner(string: clean).scanHexInt64(&val)
        let r = Double((val >> 16) & 0xFF) / 255.0
        let g = Double((val >> 8) & 0xFF) / 255.0
        let b = Double(val & 0xFF) / 255.0
        return Color(red: r, green: g, blue: b)
    }
}

struct BrassCardModifier: ViewModifier {
    var cornerRadius: CGFloat = 16
    var borderWidth: CGFloat = 1.5

    func body(content: Content) -> some View {
        content
            .background(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .fill(VaultTheme.brassPlateGradient)
            )
            .overlay(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .strokeBorder(VaultTheme.brassGradient, lineWidth: borderWidth)
            )
            .shadow(color: Color.black.opacity(0.45), radius: 12, x: 0, y: 6)
    }
}

extension View {
    func brassCard(cornerRadius: CGFloat = 16, borderWidth: CGFloat = 1.5) -> some View {
        modifier(BrassCardModifier(cornerRadius: cornerRadius, borderWidth: borderWidth))
    }
}

struct BrassActionButtonStyle: ButtonStyle {
    var prominent: Bool = true

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.system(size: 15, weight: .semibold, design: .serif))
            .foregroundColor(prominent ? VaultTheme.walnutDeep : VaultTheme.creamText)
            .padding(.horizontal, 18)
            .padding(.vertical, 10)
            .background(
                RoundedRectangle(cornerRadius: 11, style: .continuous)
                    .fill(
                        prominent
                        ? LinearGradient(colors: [VaultTheme.brassBright, VaultTheme.brassMid], startPoint: .top, endPoint: .bottom)
                        : LinearGradient(colors: [VaultTheme.walnutLight, VaultTheme.walnutMid], startPoint: .top, endPoint: .bottom)
                    )
            )
            .overlay(
                RoundedRectangle(cornerRadius: 11, style: .continuous)
                    .strokeBorder(VaultTheme.brassBright.opacity(prominent ? 0.85 : 0.45), lineWidth: 1.2)
            )
            .scaleEffect(configuration.isPressed ? 0.96 : 1.0)
            .animation(.easeOut(duration: 0.14), value: configuration.isPressed)
    }
}

/// Tactile emblem view for collected Victorian artifacts in satchel & inspection modals.
struct ArtifactIconView: View {
    let item: ItemID
    var size: CGFloat = 34

    var body: some View {
        ZStack {
            Circle()
                .fill(
                    RadialGradient(
                        colors: [
                            VaultTheme.color(hex: item.tintHex).opacity(0.32),
                            Color.black.opacity(0.35)
                        ],
                        center: .center,
                        startRadius: 2,
                        endRadius: size * 0.72
                    )
                )
            Image(systemName: item.symbolName)
                .font(.system(size: size * 0.56, weight: .semibold))
                .foregroundStyle(
                    LinearGradient(
                        colors: [Color.white.opacity(0.95), VaultTheme.color(hex: item.tintHex)],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    )
                )
                .shadow(color: VaultTheme.color(hex: item.tintHex).opacity(0.45), radius: 4, x: 0, y: 1)

            // Crisp miniature badge for weights / key halves
            if item == .weight3g {
                weightTag("3g")
            } else if item == .weight8g {
                weightTag("8g")
            } else if item == .medallionLeft {
                weightTag("L")
            } else if item == .medallionRight {
                weightTag("R")
            }
        }
        .frame(width: size, height: size)
    }

    private func weightTag(_ text: String) -> some View {
        Text(text)
            .font(.system(size: max(8, size * 0.25), weight: .bold, design: .monospaced))
            .foregroundColor(VaultTheme.walnutDeep)
            .padding(.horizontal, 4)
            .padding(.vertical, 1)
            .background(Capsule().fill(VaultTheme.brassBright))
            .offset(x: size * 0.28, y: size * 0.30)
    }
}
