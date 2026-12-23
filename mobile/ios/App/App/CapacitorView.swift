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
    override func capacitorDidLoad() { bridge?.registerPluginInstance(KeychainPlugin()) }
}

// Gives the web code a random device id that lives in the Keychain, so it survives reinstalls.
@objc(KeychainPlugin)
class KeychainPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "KeychainPlugin"
    let jsName = "Keychain"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "deviceId", returnType: CAPPluginReturnPromise)]

    @objc func deviceId(_ call: CAPPluginCall) {
        let query: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: "footnote", kSecAttrAccount as String: "device-id"]
        var out: AnyObject?
        if SecItemCopyMatching((query.merging([kSecReturnData as String: true]) { $1 }) as CFDictionary, &out) == errSecSuccess,
           let data = out as? Data, let id = String(data: data, encoding: .utf8) {
            return call.resolve(["id": id])
        }
        let id = UUID().uuidString.lowercased()
        let add = query.merging([kSecValueData as String: Data(id.utf8), kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlock]) { $1 }
        let status = SecItemAdd(add as CFDictionary, nil)
        status == errSecSuccess ? call.resolve(["id": id]) : call.reject("Keychain error \(status)")
    }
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
