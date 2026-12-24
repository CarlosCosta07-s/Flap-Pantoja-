import UIKit
import WebKit

final class GameViewController: UIViewController {
    private var gameView: WKWebView!

    override var prefersStatusBarHidden: Bool { true }
    override var shouldAutorotate: Bool { false }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .portrait }
    override var prefersHomeIndicatorAutoHidden: Bool { true }

    override func viewDidLoad() {
        super.viewDidLoad()
        let background = UIColor(red: 18/255, green: 12/255, blue: 8/255, alpha: 1)
        view.backgroundColor = background

        let configuration = WKWebViewConfiguration()
        configuration.allowsInlineMediaPlayback = true
        configuration.preferences.javaScriptCanOpenWindowsAutomatically = false

        gameView = WKWebView(frame: .zero, configuration: configuration)
        gameView.translatesAutoresizingMaskIntoConstraints = false
        gameView.isOpaque = false
        gameView.backgroundColor = background
        gameView.scrollView.backgroundColor = background
        gameView.scrollView.isScrollEnabled = false
        gameView.scrollView.bounces = false
        gameView.scrollView.contentInsetAdjustmentBehavior = .never

        view.addSubview(gameView)
        NSLayoutConstraint.activate([
            gameView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            gameView.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            gameView.topAnchor.constraint(equalTo: view.topAnchor),
            gameView.bottomAnchor.constraint(equalTo: view.bottomAnchor)
        ])

        guard
            let webRoot = Bundle.main.resourceURL?.appendingPathComponent("Web", isDirectory: true),
            let indexURL = webRoot.appendingPathComponent("index.html") as URL?
        else {
            assertionFailure("Web assets missing from app bundle.")
            return
        }
        gameView.loadFileURL(indexURL, allowingReadAccessTo: webRoot)
    }
}
