# Flap Pantoja — iOS test project

The Xcode project wraps the existing HTML5 game in a local WKWebView. The Web folder is copied into the app bundle, so the game does not need a public website or network connection to launch.

## Open and test

1. Open `FlapPantoja.xcodeproj` on a Mac with Xcode.
2. Select the `FlapPantoja` scheme and an iPhone simulator to run an unsigned simulator build.
3. For a physical iPhone, select the app target, open **Signing & Capabilities**, choose a development Team, and let Xcode manage signing.
4. Connect and select the registered test iPhone, then Run.

An installable device IPA is signed output. The repository intentionally contains no signing certificate, private key, Apple account credentials, or provisioning profile. Xcode must sign it for the intended team/device before export.
