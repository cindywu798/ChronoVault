import SwiftUI
#if canImport(PencilKit)
import PencilKit
#endif

enum NotebookInk: String, CaseIterable, Identifiable {
    case sepia
    case indigo
    case crimson

    var id: String { rawValue }

    var swiftUIColor: Color {
        switch self {
        case .sepia: return Color(red: 0.25, green: 0.14, blue: 0.06)
        case .indigo: return Color(red: 0.11, green: 0.19, blue: 0.42)
        case .crimson: return Color(red: 0.62, green: 0.13, blue: 0.14)
        }
    }

    #if canImport(UIKit)
    var uiColor: UIColor {
        switch self {
        case .sepia: return UIColor(red: 0.25, green: 0.14, blue: 0.06, alpha: 1.0)
        case .indigo: return UIColor(red: 0.11, green: 0.19, blue: 0.42, alpha: 1.0)
        case .crimson: return UIColor(red: 0.62, green: 0.13, blue: 0.14, alpha: 1.0)
        }
    }
    #endif
}

#if canImport(PencilKit) && canImport(UIKit)
struct ParchmentPKCanvas: UIViewRepresentable {
    @Binding var drawing: PKDrawing
    var selectedInk: NotebookInk
    var isEraser: Bool
    var strokeWidth: CGFloat

    func makeUIView(context: Context) -> PKCanvasView {
        let canvas = PKCanvasView()
        canvas.backgroundColor = .clear
        canvas.isOpaque = false
        canvas.drawingPolicy = .anyInput // Supports both Apple Pencil and finger sketching
        canvas.drawing = drawing
        canvas.delegate = context.coordinator
        applyTool(to: canvas)
        return canvas
    }

    func updateUIView(_ uiView: PKCanvasView, context: Context) {
        if uiView.drawing.dataRepresentation() != drawing.dataRepresentation() {
            uiView.drawing = drawing
        }
        applyTool(to: uiView)
    }

    private func applyTool(to canvas: PKCanvasView) {
        if isEraser {
            canvas.tool = PKEraserTool(.vector)
        } else {
            canvas.tool = PKInkingTool(.pen, color: selectedInk.uiColor, width: strokeWidth)
        }
    }

    func makeCoordinator() -> Coordinator {
        Coordinator(drawing: $drawing)
    }

    final class Coordinator: NSObject, PKCanvasViewDelegate {
        @Binding var drawing: PKDrawing

        init(drawing: Binding<PKDrawing>) {
            self._drawing = drawing
        }

        func canvasViewDrawingDidChange(_ canvasView: PKCanvasView) {
            DispatchQueue.main.async {
                self.drawing = canvasView.drawing
            }
        }
    }
}
#endif

/// Slide-over Victorian Parchment Field Notebook tailored for Apple Pencil & finger notes on iPad.
struct PencilNotebookDrawerView: View {
    @EnvironmentObject var store: EscapeStore
    #if canImport(PencilKit)
    @Binding var drawing: PKDrawing
    #endif

    @State private var selectedInk: NotebookInk = .sepia
    @State private var isEraser: Bool = false
    @State private var thickNib: Bool = false

    var body: some View {
        VStack(spacing: 0) {
            // Brass header bar
            HStack(spacing: 10) {
                Image(systemName: "pencil.and.outline")
                    .foregroundColor(VaultTheme.brassBright)
                Text(store.t("Field Notebook", "手写线索草稿本"))
                    .font(.system(size: 16, weight: .bold, design: .serif))
                    .foregroundColor(VaultTheme.creamText)
                Spacer()
                Button {
                    store.showNotebook = false
                    HapticsManager.shared.brassTap()
                } label: {
                    Image(systemName: "xmark.circle.fill")
                        .font(.system(size: 20))
                        .foregroundColor(VaultTheme.mutedBrassText)
                }
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 12)
            .background(VaultTheme.walnutMid)

            // Fountain ink & nib toolbar
            HStack(spacing: 10) {
                ForEach(NotebookInk.allCases) { ink in
                    Button {
                        selectedInk = ink
                        isEraser = false
                        HapticsManager.shared.brassTap()
                    } label: {
                        Circle()
                            .fill(ink.swiftUIColor)
                            .frame(width: 24, height: 24)
                            .overlay(
                                Circle().strokeBorder(
                                    !isEraser && selectedInk == ink ? VaultTheme.brassBright : Color.white.opacity(0.25),
                                    lineWidth: !isEraser && selectedInk == ink ? 2.5 : 1
                                )
                            )
                    }
                }

                Divider().frame(height: 18).overlay(VaultTheme.brassDark)

                Button {
                    thickNib.toggle()
                    isEraser = false
                    HapticsManager.shared.brassTap()
                } label: {
                    Label(thickNib ? "M" : "F", systemImage: "scribble.variable")
                        .font(.system(size: 12, weight: .bold, design: .monospaced))
                        .foregroundColor(!isEraser ? VaultTheme.brassBright : VaultTheme.mutedBrassText)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 5)
                        .background(Capsule().fill(VaultTheme.walnutDeep))
                }

                Button {
                    isEraser.toggle()
                    HapticsManager.shared.brassTap()
                } label: {
                    Image(systemName: "eraser.fill")
                        .font(.system(size: 14))
                        .foregroundColor(isEraser ? VaultTheme.walnutDeep : VaultTheme.creamText)
                        .padding(7)
                        .background(Circle().fill(isEraser ? VaultTheme.brassBright : VaultTheme.walnutDeep))
                }

                Spacer()

                Button {
                    #if canImport(PencilKit)
                    drawing = PKDrawing()
                    #endif
                    HapticsManager.shared.brassTap()
                    SoundManager.shared.playBrassClick()
                } label: {
                    Image(systemName: "trash")
                        .font(.system(size: 14))
                        .foregroundColor(VaultTheme.crimsonSeal)
                        .padding(7)
                        .background(Circle().fill(VaultTheme.walnutDeep))
                }
            }
            .padding(.horizontal, 12)
            .padding(.vertical, 8)
            .background(VaultTheme.walnutLight.opacity(0.85))

            // Ruled antique parchment drawing sheet
            ZStack(alignment: .topLeading) {
                LinearGradient(
                    colors: [VaultTheme.parchment, VaultTheme.parchmentEdge],
                    startPoint: .topLeading,
                    endPoint: .bottomTrailing
                )

                // Ruled sepia lines & subtle brass corner marks
                Canvas { ctx, size in
                    var grid = Path()
                    let step: CGFloat = 28
                    var y: CGFloat = 34
                    while y < size.height - 10 {
                        grid.move(to: CGPoint(x: 14, y: y))
                        grid.addLine(to: CGPoint(x: size.width - 14, y: y))
                        y += step
                    }
                    ctx.stroke(grid, with: .color(VaultTheme.inkSepia.opacity(0.14)), lineWidth: 0.8)

                    var margin = Path()
                    margin.move(to: CGPoint(x: 34, y: 8))
                    margin.addLine(to: CGPoint(x: 34, y: size.height - 8))
                    ctx.stroke(margin, with: .color(VaultTheme.crimsonSeal.opacity(0.22)), lineWidth: 1.0)
                }

                Text(store.t("Sketch codes, symbols & math with Apple Pencil or finger…", "支持 Apple Pencil 或手指在此记录密码、星象与算式…"))
                    .font(.system(size: 11, design: .serif))
                    .italic()
                    .foregroundColor(VaultTheme.inkSepia.opacity(0.42))
                    .padding(.top, 10)
                    .padding(.leading, 40)
                    .allowsHitTesting(false)

                #if canImport(PencilKit) && canImport(UIKit)
                ParchmentPKCanvas(
                    drawing: $drawing,
                    selectedInk: selectedInk,
                    isEraser: isEraser,
                    strokeWidth: thickNib ? 4.8 : 2.3
                )
                #endif
            }
            .clipShape(RoundedRectangle(cornerRadius: 10, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 10, style: .continuous)
                    .strokeBorder(VaultTheme.brassDark, lineWidth: 1.5)
            )
            .padding(10)
            .background(VaultTheme.walnutDeep)
        }
        .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 18, style: .continuous)
                .strokeBorder(VaultTheme.brassGradient, lineWidth: 2)
        )
        .shadow(color: .black.opacity(0.55), radius: 18, x: -4, y: 6)
    }
}
