# StapuBox — OTP Registration Flow

A 3-screen React Native (Expo) app for mobile number login via OTP, built for the StapuBox mini-assignment.

## Screens

1. **Send OTP** — Indian mobile number input (+91, 10 digits) with validation
2. **Verify OTP** — 4-digit OTP entry, auto-focus, auto-submit, resend cooldown (60s)
3. **Success** — Confirmation after successful verification

## Features

- StapuBox trial API integration (`sendOtp`, `resendOtp`, `verifyOtp`)
- Mobile & OTP validation with inline error highlighting
- Auto-submit when all 4 OTP digits are entered
- Resend OTP with 60-second cooldown timer
- Android SMS Retriever auto-read via `react-native-otp-verify` (graceful fallback to manual entry)
- Sports-themed dark UI with green accent

## Prerequisites

- Node.js 20+
- npm
- Android Studio (for local APK) **or** Expo EAS account (cloud APK build)
- StapuBox trial API token (`trial_XXXX...`)

## Setup

```bash
git clone <your-repo-url>
cd startupbox
npm install
cp .env.example .env
```

Edit `.env` and set your token:

```env
EXPO_PUBLIC_API_BASE_URL=https://stapubox.com/trial
EXPO_PUBLIC_API_TOKEN=trial_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

## Run (development)

```bash
# Start Metro
npm start

# Run on Android device/emulator (requires dev build for SMS auto-read)
npm run android
```

> **Note:** SMS auto-read requires a **development/production build**, not Expo Go. Run `npm run prebuild:android` first.

## Build Android APK

### Option A — Local build (recommended if Android SDK is installed)

```bash
npm run prebuild:android
npm run build:apk:local
```

APK output:

```
android/app/build/outputs/apk/release/app-release.apk
```

Copy to project root:

```bash
cp android/app/build/outputs/apk/release/app-release.apk ./StapuBox-OTP.apk
```

### Option B — EAS cloud build

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

Download the APK from the EAS dashboard when the build completes.

### Option C — GitHub Actions (no local Android setup)

1. Push this repo to GitHub
2. Add repository secret: `STAPUBOX_API_TOKEN` = your trial token
3. Run the **Android APK** workflow (Actions tab → Android APK → Run workflow)
4. Download `StapuBox-OTP-apk` artifact when the job finishes

## Demo video

Record a short walkthrough showing:

1. Enter mobile → Send OTP
2. Receive SMS → OTP auto-fills (or manual entry)
3. Successful verification → Success screen
4. Resend OTP cooldown behavior

Suggested filename: `demo.mp4` in repo root or linked in submission.

## API

| Action     | Method | Endpoint                                      |
|------------|--------|-----------------------------------------------|
| Send OTP   | POST   | `/sendOtp` — body: `{ "mobile": "9711231143" }` |
| Resend OTP | POST   | `/resendOtp?mobile=9711231143`                |
| Verify OTP | POST   | `/verifyOtp?mobile=9711231143&otp=0438`         |

All requests require header: `X-Api-Token: <your_token>`

## Architecture decisions

- **Expo + TypeScript** — fast setup, EAS/local APK support, typed API layer
- **React Navigation (native stack)** — lightweight 3-screen flow
- **`react-native-otp-verify`** — Android SMS Retriever API without READ_SMS permission
- **Centralized API client** — consistent error handling via `ApiError`
- **Env-based config** — token never hardcoded; uses `EXPO_PUBLIC_*` vars

## Known issues

- SMS auto-read works only on **physical Android devices** with a release/dev build (not Expo Go)
- iOS SMS autofill is limited; manual OTP entry is the fallback
- Invalid/missing API token shows server error message on Send OTP
- EAS `projectId` in `app.json` must be replaced with a real EAS project ID for cloud builds
- Local APK build requires JDK 17+ and Android SDK (not bundled with this repo)

## Project structure

```
src/
  api/          # HTTP client + OTP endpoints
  components/   # Shared UI + inputs
  config/       # Environment config
  hooks/        # SMS listener, resend cooldown
  navigation/   # Stack navigator
  screens/      # SendOtp, VerifyOtp, Success
  theme/        # Colors
  utils/        # Validation helpers
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start Expo dev server |
| `npm run android` | Run on Android |
| `npm run prebuild:android` | Generate native Android project |
| `npm run build:apk:local` | Build release APK locally |
| `npm run typecheck` | TypeScript check |

## License

MIT — assignment submission.
