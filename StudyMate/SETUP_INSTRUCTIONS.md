# Study Mate - Complete Setup Instructions

## Quick Start (5 minutes)

### 1. Install Dependencies
```bash
cd StudyMate
npm install
```

### 2. Start Development Server
```bash
npm start
```

### 3. Choose Your Platform
- **iOS**: Press `i` (macOS only)
- **Android**: Press `a`
- **Web**: Press `w`
- **Expo Go**: Scan QR code with Expo Go app

## Detailed Setup Guide

### Prerequisites

#### System Requirements
- **macOS/Linux/Windows**: Any OS supporting Node.js
- **Node.js**: v14.0 or higher
- **npm**: v6.0 or higher (or yarn)

#### Optional but Recommended
- **Xcode**: For iOS simulator (macOS only)
- **Android Studio**: For Android emulator
- **Expo Go**: Mobile app for real device testing

### Step-by-Step Installation

#### 1. Install Node.js
Visit https://nodejs.org/ and download the LTS version.

Verify installation:
```bash
node --version
npm --version
```

#### 2. Install Expo CLI (Global)
```bash
npm install -g expo-cli
```

Verify:
```bash
expo --version
```

#### 3. Navigate to Project
```bash
cd /path/to/StudyMate
```

#### 4. Install Project Dependencies
```bash
npm install
```

This will install:
- React Native & Expo
- Redux Toolkit & Redux Persist
- React Navigation (Stacks & Tabs)
- AsyncStorage
- react-native-chart-kit
- All other required packages

**Installation Time**: 3-5 minutes (depending on internet speed)

#### 5. Verify Installation
```bash
# Check that expo is available
expo --version

# Check node_modules were installed
ls -la node_modules | grep expo
```

### Running the App

#### Option A: iOS Simulator (macOS)

1. **Start Expo**
   ```bash
   npm start
   ```

2. **Open iOS Simulator**
   ```bash
   open -a Simulator
   ```

3. **Build and Run**
   - In Expo terminal, press `i`
   - App will build and launch in simulator

#### Option B: Android Emulator

1. **Open Android Studio**
   - Launch AVD Manager
   - Start a virtual device

2. **Start Expo**
   ```bash
   npm start
   ```

3. **Build and Run**
   - In Expo terminal, press `a`
   - App will detect emulator and install

#### Option C: Physical Device (iOS)

1. **Install Expo Go**
   - Download from App Store
   - Open and sign in (create free account if needed)

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Scan QR Code**
   - In Expo terminal, a QR code is shown
   - Point iPhone camera at QR code
   - Tap notification that appears
   - App opens in Expo Go

#### Option D: Physical Device (Android)

1. **Install Expo Go**
   - Download from Google Play Store

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Scan QR Code**
   - Open Expo Go app
   - Tap scan button
   - Scan QR code from terminal
   - App launches in Expo Go

#### Option E: Web Browser

```bash
npm start
# Then press 'w' in terminal
```

Opens at http://localhost:19006 (some features not available on web)

## First Time Usage

### Initial Data Loading

When you first open the app:
1. ✅ Sample data loads automatically
2. ✅ Redux store initializes from AsyncStorage (empty on first run)
3. ✅ Notifications service initializes
4. ✅ API tries to fetch real courses (has fallback)

### Testing the Features

#### 1. View Dashboard
- Home screen shows weekly summary
- You should see sample sessions
- AI recommendations appear (if criteria met)

#### 2. Add a Session
- Tap "+ Add Study Session" button
- Select course from dropdown
- Enter duration (e.g., 45 minutes)
- Pick a date
- Add notes (optional)
- Toggle completion status
- Tap "Save Session"

#### 3. Check Analytics
- Go to "Analytics" tab
- View charts and statistics
- Completion by course shows as bar chart

#### 4. Schedule Reminder
- Go to "Planner" tab
- Toggle reminder ON for any upcoming session
- Notification scheduled for daily

### Testing Notifications

#### On Simulator
- Check console output for mock notification logs
- Example: `[MOCK NOTIFICATION] Study Reminder: React Native`

#### On Real Device
- Make sure notifications are enabled in app settings
- Actual push notifications appear in notification center
- Note: First time requires manual permission approval

## Troubleshooting

### "npm: command not found"
**Solution**: Node.js not installed
```bash
# Install from https://nodejs.org/
# Restart terminal after installation
```

### "expo: command not found"
**Solution**: Expo CLI not installed globally
```bash
npm install -g expo-cli
# Or use: npx expo start
```

### "Cannot find module" errors
**Solution**: Dependencies not installed
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Port 19000 already in use"
**Solution**: Expo server already running
```bash
# Kill the process
lsof -i :19000 | grep -v COMMAND | awk '{print $2}' | xargs kill -9

# Or specify different port
expo start --port 19001
```

### iOS Simulator won't open
**Solution**: Install/update Xcode
```bash
xcode-select --install
# Or download full Xcode from App Store
```

### Android Emulator won't start
**Solution**: Create/update AVD in Android Studio
1. Open Android Studio
2. Tools → AVD Manager
3. Create or update a virtual device
4. Click Play to start

### AsyncStorage errors
**Solution**: Clear app data
```bash
# If using simulator:
xcrun simctl erase all  # iOS
adb shell pm clear com.studymate.app  # Android

# Then restart app
npm start
```

### Blank white screen
**Solution**: Wait for metro bundler
- Takes 30-60 seconds on first run
- Check Expo terminal for compilation status
- Press 'r' in terminal to reload

## Advanced Setup

### Building APK for Android

```bash
# Create Expo account first
expo login

# Build APK
expo export --platform android

# Or use EAS Build (recommended)
eas build --platform android
```

### Publishing to Expo

```bash
expo login
expo publish
```

Then share link: `expo.dev/@username/study-mate`

### Custom Development Configuration

#### Change App Colors
Edit `src/screens/` files and look for color constants:
```typescript
backgroundColor: '#6200ee'  // Purple - primary color
backgroundColor: '#4caf50'  // Green - success
backgroundColor: '#d32f2f'  // Red - error
```

#### Modify API Endpoint
Edit `src/services/api.ts`:
```typescript
const API_BASE_URL = 'https://your-api.com/api';
```

#### Adjust Redux Persist Settings
Edit `src/store/index.ts`:
```typescript
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['sessions'],
  throttle: 1000  // Change persist frequency
};
```

## Performance Tips

1. **Use Physical Device for Testing**
   - Simulator/emulator slower than real device
   - Better for notifications and performance testing

2. **Clear Cache if Issues Occur**
   ```bash
   expo start --clear
   ```

3. **Monitor Memory Usage**
   - Large session lists can impact performance
   - Consider pagination for 100+ sessions

4. **Update Dependencies Regularly**
   ```bash
   npm outdated
   npm update
   ```

## Development Commands

```bash
# Start development server
npm start

# Run with specific device
npm start -- --ios
npm start -- --android
npm start -- --web

# Clear cache
npm start -- --clear

# Run tests (if configured)
npm test

# Lint code (if configured)
npm run lint

# Check TypeScript types
npx tsc --noEmit

# Build for EAS
eas build --platform android
eas build --platform ios
```

## Project Structure Quick Reference

```
StudyMate/
├── App.tsx                 # Root component
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── README.md              # Main documentation
├── AI_RECOMMENDATION.md   # AI algorithm docs
└── src/
    ├── screens/           # App screens (4 main screens)
    ├── components/        # Reusable UI components
    ├── store/            # Redux store & selectors
    ├── services/         # API & notifications
    ├── hooks/            # Custom React hooks
    ├── utils/            # Helper functions
    ├── types.ts          # TypeScript types
    └── navigation/       # Navigation setup
```

## Support & Resources

### Official Documentation
- [React Native](https://reactnative.dev/)
- [Expo](https://docs.expo.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React Navigation](https://reactnavigation.org/)

### Common Issues
- See README.md troubleshooting section
- Check app console for error messages
- Enable verbose logging: `expo start --verbose`

### Getting Help
- Check if dependencies are properly installed
- Try clearing cache: `npm start --clear`
- Restart your development server
- Restart your simulator/emulator

## Next Steps

1. ✅ **Explore the App**
   - Test all screens
   - Add sample sessions
   - Check charts and analytics

2. ✅ **Understand the Code**
   - Read comments in files
   - Review Redux store structure
   - Check selectors for data computation

3. ✅ **Customize**
   - Change colors and styling
   - Add your own features
   - Integrate with real backend

4. ✅ **Deploy**
   - Build for Android/iOS
   - Submit to app stores
   - Set up CI/CD pipeline

Happy coding! 🚀
