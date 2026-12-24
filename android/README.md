# Flap Pantoja — Android Test APK

Projeto Android Studio que abre a versão completa do jogo em WebView local. Preserva personagens, cenários e arma cartunesca, coleta de munição, disparos fictícios de arcade, tapas, voo pelas orelhas, poder de jambu e chefes.

## Requisitos
- Android Studio recente
- JDK 17
- Android SDK Platform 35

## Build
Abra a pasta `android` no Android Studio e execute o app. Para gerar APK: **Build → Build APK(s)**. Em um ambiente com SDK configurado, execute `./gradlew assembleDebug`. O arquivo de saída fica em `app/build/outputs/apk/debug/app-debug.apk`.

A variante debug usa assinatura de desenvolvimento gerada localmente e serve para teste, não para publicação na Play Store.
