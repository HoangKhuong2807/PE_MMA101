# Quick Start Guide - Study Mate

## ⚡ 2-Minute Setup

### 1. Install Dependencies
```bash
cd StudyMate
npm install
```

### 2. Start the App
```bash
npm start
```

### 3. Choose Platform
- **iOS Simulator** (macOS): Press `i`
- **Android Emulator**: Press `a`
- **Web Browser**: Press `w`
- **Physical Device**: Scan QR code with Expo Go app

---

## 🎮 First Steps

### On First Launch
1. ✅ App loads with sample data
2. ✅ Dashboard shows this week's stats
3. ✅ You'll see 4 sample sessions

### Test the Features

#### 1. View Sessions
- Go to Home tab
- See weekly summary and session list
- Pull down to refresh

#### 2. Add a Session
- Tap "+ Add Study Session"
- Select course (e.g., React Native)
- Enter duration: `45`
- Pick today's date
- Add notes (optional)
- Tap "Save Session"

#### 3. Check Analytics
- Go to Analytics tab
- View daily study chart
- See completion by course

#### 4. Set Reminder
- Go to Planner tab
- Toggle reminder ON for any session
- Notification will be scheduled
- Check console logs on simulator for mock notification

---

## 📁 Project Structure

```
StudyMate/
├── src/              # Source code
│   ├── screens/      # 4 main screens
│   ├── components/   # Reusable UI parts
│   ├── store/        # Redux state
│   ├── services/     # API, notifications
│   └── utils/        # Helper functions
├── App.tsx           # Root component
├── app.json          # Expo config
├── README.md         # Full documentation
└── SETUP_INSTRUCTIONS.md  # Detailed setup
```

---

## 🔧 Basic Commands

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web

# Clear cache and restart
npm start -- --clear

# Check TypeScript
npx tsc --noEmit
```

---

## 🎯 Key Files to Know

| File | Purpose |
|------|---------|
| `App.tsx` | Root component with Redux |
| `src/screens/*` | 4 main screens (Home, AddEdit, Planner, Analytics) |
| `src/store/index.ts` | Redux store configuration |
| `src/store/slices/sessionsSlice.ts` | State & actions |
| `src/store/selectors/sessionsSelectors.ts` | Data calculations |
| `src/services/api.ts` | API integration |
| `README.md` | Complete feature guide |
| `ARCHITECTURE.md` | System design |

---

## 💡 Common Tasks

### Add a New Session
```
HomeScreen → "Add Study Session" button
  → Select Course
  → Enter Duration (minutes)
  → Pick Date
  → Add Notes (optional)
  → Save
```

### Schedule a Reminder
```
PlannerScreen → Upcoming Sessions
  → Toggle reminder ON
  → Notification scheduled
  → Toggle OFF to cancel
```

### View Statistics
```
AnalyticsScreen
  → See line chart (daily time)
  → See bar chart (completion by course)
  → View progress bars per course
```

---

## 🚨 Troubleshooting

### "npm: command not found"
Install Node.js from https://nodejs.org/

### Module errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port already in use
```bash
npm start -- --port 19001
```

### Blank white screen
Wait 30-60 seconds while bundler compiles

### Simulator won't open
```bash
# iOS: Make sure Xcode is installed
xcode-select --install

# Android: Open Android Studio and start emulator
```

---

## 📚 Documentation

| Document | What's Inside |
|----------|---------------|
| README.md | Features, setup, troubleshooting |
| SETUP_INSTRUCTIONS.md | Detailed installation steps |
| AI_RECOMMENDATION.md | How AI suggestions work |
| ARCHITECTURE.md | System design & patterns |
| DEPLOYMENT.md | Build for app stores |
| CODING_STANDARDS.md | Code style guide |

---

## 🎨 Sample Data

App comes with:
- **5 Courses**: React Native, TypeScript, Redux, Firebase, Web Development
- **4 Sessions**: Mix of past, current, and future
- **Completion States**: Some completed, some pending
- **Time Periods**: Various dates this week and next week

No API key needed - uses fallback data!

---

## 🔌 API Integration

The app uses:
- **MockAPI**: `https://687319aac75558e273535336.mockapi.io/api/courses`
- **Fallback**: Built-in sample data if API fails
- **No Auth**: Demo/testing environment

---

## ✨ Features

### 📊 Dashboard
- Weekly summary stats
- Study session list
- AI recommendations
- Pull-to-refresh

### ➕ Add/Edit Session
- Course selection
- Duration input
- Date picker
- Notes area
- Completion toggle
- Reminder toggle

### 📅 Planner
- Upcoming sessions
- Reminder scheduling
- Notification management
- Study tips

### 📈 Analytics
- Daily study chart
- Completion by course
- Progress bars
- Statistics overview

---

## 🎯 Next Steps

1. **Explore the Code**
   - Read App.tsx to understand structure
   - Check src/screens for UI
   - Look at src/store for state

2. **Modify & Customize**
   - Change colors in styles
   - Add new features
   - Customize data

3. **Deploy**
   - Read DEPLOYMENT.md
   - Build for iOS/Android
   - Submit to app stores

4. **Learn More**
   - Read README.md thoroughly
   - Check ARCHITECTURE.md for design
   - See CODING_STANDARDS.md for patterns

---

## 🆘 Need Help?

- **Installation**: See SETUP_INSTRUCTIONS.md
- **Features**: See README.md
- **Code**: See ARCHITECTURE.md and CODING_STANDARDS.md
- **Deployment**: See DEPLOYMENT.md
- **AI Logic**: See AI_RECOMMENDATION.md

---

## 🚀 You're Ready!

Everything is installed and ready to use.

```bash
npm start
# Then press: i (iOS), a (Android), w (Web), or scan QR code
```

**Happy coding! 📚**

---

**Version**: 1.0  
**Last Updated**: November 11, 2025  
**Status**: Ready to Use ✅
