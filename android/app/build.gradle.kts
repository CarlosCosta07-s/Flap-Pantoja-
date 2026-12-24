plugins {
    id("com.android.application")
}

android {
    namespace = "br.com.carloscosta.flappantoja"
    compileSdk = 37

    defaultConfig {
        applicationId = "br.com.carloscosta.flappantoja"
        minSdk = 23
        targetSdk = 36
        versionCode = 1
        versionName = "0.1.0-test"
    }

    buildTypes {
        debug {
            applicationIdSuffix = ".debug"
            versionNameSuffix = "-test"
        }
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
