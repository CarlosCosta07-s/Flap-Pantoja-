import UIKit
import WebKit

final class GameViewController: UIViewController, WKNavigationDelegate {
    private var gameView: WKWebView!

    override var prefersStatusBarHidden: Bool { true }
    override var shouldAutorotate: Bool { false }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .portrait }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 18/255, green: 12/255, blue: 8/255, alpha: 1)

        let configuration = WKWebViewConfiguration()
        configuration.allowsInlineMediaPlayback = true
        configuration.preferences.javaScriptCanOpenWindowsAutomatically = false

        gameView = WKWebView(frame: .zero, configuration: configuration)
        gameView.translatesAutoresizingMaskIntoConstraints = false
        gameView.isOpaque = false
        gameView.backgroundColor = view.backgroundColor
        gameView.scrollView.backgroundColor = view.backgroundColor
        gameView.scrollView.isScrollEnabled = false
        gameView.scrollView.bounces = false
        gameView.scrollView.contentInsetAdjustmentBehavior = .never
        gameView.navigationDelegate = self

        if #available(iOS 16.4, *) {
            gameView.isInspectable = true
        }

        view.addSubview(gameView)
        NSLayoutConstraint.activate([
            gameView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            gameView.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            gameView.topAnchor.constraint(equalTo: view.topAnchor),
            gameView.bottomAnchor.constraint(equalTo: view.bottomAnchor)
        ])

        guard
            let webRoot = Bundle.main.resourceURL?.appendingPathComponent("Web", isDirectory: true),
            let indexURL = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "Web")
        else {
            assertionFailure("Web assets missing from app bundle.")
            return
        }

        gameView.loadFileURL(indexURL, allowingReadAccessTo: webRoot)
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        setNeedsStatusBarAppearanceUpdate()
    }
}
