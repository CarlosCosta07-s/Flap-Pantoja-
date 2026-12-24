import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?

    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {
        let appWindow = UIWindow(frame: UIScreen.main.bounds)
        appWindow.rootViewController = GameViewController()
        appWindow.backgroundColor = UIColor(red: 18/255, green: 12/255, blue: 8/255, alpha: 1)
        appWindow.makeKeyAndVisible()
        window = appWindow
        return true
    }
}
