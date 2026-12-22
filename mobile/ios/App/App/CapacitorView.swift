import SwiftUI
import Capacitor

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        FootnoteViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

class FootnoteViewController: CAPBridgeViewController {
    override func router() -> Router { FolderRouter() }
}

// Serves s/<id>/ and feed/ from their own index.html, as GitHub Pages does.
struct FolderRouter: Router {
    var basePath: String = ""
    func route(for path: String) -> String {
        guard URL(fileURLWithPath: path).pathExtension.isEmpty else { return basePath + path }
        let page = basePath + (path.hasSuffix("/") ? path : path + "/") + "index.html"
        return FileManager.default.fileExists(atPath: page) ? page : basePath + "/index.html"
    }
}
