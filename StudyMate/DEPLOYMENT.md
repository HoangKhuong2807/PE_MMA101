# Study Mate - Deployment Guide

## Building for Production

### Building Android APK/AAB

#### Method 1: Using Expo EAS Build (Recommended)

```bash
# 1. Install EAS CLI
npm install -g eas-cli

# 2. Login to Expo account
eas login

# 3. Configure project (first time only)
eas build:configure --platform android

# 4. Build APK
eas build --platform android --type apk

# 5. Download APK
# Link provided after build completes
```

#### Method 2: Local Build (Advanced)

```bash
# Requires Android SDK, NDK, and Java Development Kit
# Download from: https://developer.android.com/studio

# Build APK locally
./gradlew assembleRelease

# APK location:
# android/app/build/outputs/apk/release/app-release.apk
```

### Building iOS App

#### Prerequisites
- macOS only
- Xcode 13+
- Apple Developer account

#### Using EAS Build (Recommended)

```bash
# 1. Configure project
eas build:configure --platform ios

# 2. Build for TestFlight/App Store
eas build --platform ios --type app-store

# 3. Upload to App Store Connect
# Automatic with EAS, or:
transporter upload -f path/to/build.ipa
```

#### Local Build

```bash
# 1. Generate native iOS project
expo prebuild --clean

# 2. Open Xcode
open ios/StudyMate.xcworkspace

# 3. Select target device/simulator
# 4. Product → Archive
# 5. Upload to App Store
```

### Code Signing

#### Android Signing

```bash
# Generate keystore (first time)
keytool -genkey -v -keystore study-mate-key.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias study-mate-key

# Use keystore in gradle.properties
MYAPP_RELEASE_STORE_FILE=study-mate-key.keystore
MYAPP_RELEASE_KEY_ALIAS=study-mate-key
MYAPP_RELEASE_STORE_PASSWORD=*****
MYAPP_RELEASE_KEY_PASSWORD=*****
```

#### iOS Code Signing

Done automatically via Xcode or EAS:
1. Select Team ID
2. Select Provisioning Profile
3. Confirm Certificate

## Deploying to App Stores

### Google Play Store

#### Setup

1. **Create Google Play Developer Account**
   - Visit https://play.google.com/console
   - Pay $25 one-time fee
   - Complete profile setup

2. **Create Application**
   - New App
   - Fill in app name, description, category

3. **Prepare Screenshots**
   - 2-8 screenshots per language
   - Dimensions: 1080 x 1920 px (phone)

4. **Add Store Listing**
   - Title (max 50 chars)
   - Short description (max 80 chars)
   - Full description (max 4000 chars)
   - Category and tags
   - Content rating

#### Upload APK

```bash
# Build APK with EAS
eas build --platform android --type apk

# Manual upload:
# 1. Go to Google Play Console
# 2. Your app → Releases → Production
# 3. Upload APK/AAB
# 4. Add release notes
# 5. Submit for review
```

**Review Time**: 1-24 hours

### Apple App Store

#### Setup

1. **Create Apple Developer Account**
   - Visit https://developer.apple.com
   - Pay $99/year
   - Accept agreements

2. **Register App ID**
   ```bash
   # Automatic with EAS or manual:
   # App Store Connect → Identifiers → Register App ID
   ```

3. **Prepare Screenshots**
   - 2-10 screenshots per language
   - Multiple dimensions required
   - Use tools like https://appscreens.io

4. **Add App Details**
   - Name, subtitle
   - Keywords
   - Description
   - Privacy policy URL
   - Support URL
   - Age rating

#### Upload Build

```bash
# Build with EAS
eas build --platform ios --type app-store

# EAS automatically uploads to App Store Connect
# Or manual:
# 1. App Store Connect → Your App
# 2. TestFlight (for testing) or Production (for release)
# 3. Upload build
```

**Review Time**: 1-3 days (usually)

## App Store Optimization (ASO)

### Keyword Research
- Use tools: App Annie, Sensor Tower, Mobile Action
- Target: 20-30 relevant keywords
- Include: core feature words, problem-solution terms

### Icon Design
- 1024 x 1024 px minimum
- Stand out from competitors
- Test on home screen

### Description Tips
- Lead with main benefit
- Use line breaks for readability
- Include call-to-action
- Highlight key features

### Ratings & Reviews
- Respond to all reviews
- Fix issues quickly
- Ask satisfied users for reviews
- Monitor rating trends

## Post-Launch Monitoring

### Analytics Setup

```bash
# Option 1: Google Analytics
npm install @react-native-firebase/analytics
# Configure in app.json

# Option 2: Custom logging
// Implement in services/analytics.ts
```

### Crash Reporting

```bash
# Install Sentry
npm install @sentry/react-native

# Initialize in App.tsx
Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production",
});
```

### Version Updates

#### Release New Version

```bash
# 1. Update version in app.json
{
  "expo": {
    "version": "1.0.1"
  }
}

# 2. Build and upload
eas build --platform android
eas build --platform ios

# 3. Update release notes
# 4. Submit to stores
```

#### Over-the-Air Updates (Expo)

```bash
# Publish without rebuilding
expo publish

# Users automatically get update
# (Expo Go only, not for standalone apps)
```

## Rollback Procedure

### If Critical Issue Found

1. **Halt Release** (Before approval)
   - Contact App Store support
   - Cancel submission

2. **Revert Build** (If already live)
   - Publish hotfix build
   - Use previous APK as fallback
   - Communicate with users

3. **Version Numbering**
   ```
   1.0.0 (stable)
   1.0.1 (hotfix)
   1.1.0 (next release)
   ```

## Continuous Deployment Setup

### GitHub Actions Example

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Login to EAS
        run: eas login -u ${{ secrets.EAS_USER }} -p ${{ secrets.EAS_PASSWORD }}
      
      - name: Build Android
        run: eas build --platform android --type apk --non-interactive
      
      - name: Build iOS
        run: eas build --platform ios --type app-store --non-interactive
```

## Versioning Strategy

### Semantic Versioning (MAJOR.MINOR.PATCH)

```
1.0.0
│ │ └── PATCH: Bug fixes, small changes
│ └──── MINOR: New features, backward compatible
└────── MAJOR: Breaking changes

Examples:
1.0.0 → 1.0.1 (bug fix)
1.0.1 → 1.1.0 (new feature)
1.1.0 → 2.0.0 (major redesign)
```

### Update Files

```bash
# Update version in multiple files
# app.json
# package.json  
# Git tag: git tag -a v1.0.0 -m "Release version 1.0.0"
```

## Security Checklist

- [ ] Remove debug logs in production
- [ ] Enable code signing/certificates
- [ ] Use environment variables for secrets
- [ ] Implement error reporting
- [ ] Set up rate limiting for APIs
- [ ] Validate all user inputs
- [ ] Use HTTPS for all API calls
- [ ] Implement proper authentication
- [ ] Set up backup/recovery procedures
- [ ] Review privacy policy compliance

## Performance Optimization for Production

### Bundle Size
```bash
# Analyze bundle
expo build --release --analyze

# Optimize:
# - Remove unused dependencies
# - Use code splitting
# - Lazy load heavy modules
```

### Runtime Performance
- Enable production mode in Redux
- Minimize console logs
- Optimize images
- Use FlatList for long lists
- Implement pagination

## Support & Maintenance

### Update Schedule
- Monthly: Security patches
- Quarterly: New features
- Yearly: Major updates/redesign

### User Communication
- In-app changelogs
- Email notifications for major updates
- Social media announcements
- Blog posts for feature releases

## Troubleshooting Deployment

### Build Fails
```bash
# Clear cache
rm -rf .expo

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
eas build --platform android --type apk
```

### App Store Rejection
**Common Reasons**:
1. Crashes on launch → Test thoroughly
2. Privacy policy issues → Add clear policy
3. Misleading description → Match features
4. Performance issues → Optimize code
5. UI not following guidelines → Check design specs

### Users Report Crashes
```bash
# 1. Check crash logs
# - Sentry dashboard
# - App Store Connect analytics

# 2. Identify affected version
# 3. Fix issue
# 4. Build hotfix
# 5. Submit quickly
```

## Legal & Compliance

- ✅ Privacy Policy (required)
- ✅ Terms of Service
- ✅ GDPR compliance (if applicable)
- ✅ CCPA compliance (California users)
- ✅ Content rating accuracy
- ✅ Copyright notices
- ✅ License attributions

---

**Last Updated**: November 11, 2025  
**For Support**: Check app stores or contact developer
