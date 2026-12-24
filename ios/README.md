# Flap Pantoja — iOS test app

This Xcode project embeds the full game in a local WKWebView. It keeps the existing character design, the cartoon firearm accessory and fictional arcade shooting mechanic, ammo pickups, slap action, ear-powered Flappy Bird movement, Jambu special and bosses.

## Test in Simulator
1. Open `FlapPantoja.xcodeproj` on macOS with Xcode.
2. Select the `FlapPantoja` scheme and an iPhone simulator.
3. Press Run.

## Install on a physical iPhone
Open **Signing & Capabilities**, select your Apple Developer Team and let Xcode manage signing. Then select a connected iPhone and Run. To export an installable test IPA, choose Product → Archive → Distribute App. A device IPA requires signing for the developer team and device; signing credentials are not stored in this repository.
