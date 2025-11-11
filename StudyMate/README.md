# Study Mate - React Native Study Planner App

A production-quality React Native (Expo) application for managing study sessions, tracking progress, and getting AI-powered study recommendations.

## Features

✅ **Session Management** - Create, edit, and track study sessions  
✅ **Weekly Analytics** - View detailed study statistics with charts  
✅ **Daily Reminders** - Schedule and manage study reminders with notifications  
✅ **AI Recommendations** - Get smart suggestions based on your study patterns  
✅ **Data Persistence** - Local caching with AsyncStorage and Redux  
✅ **Offline Support** - Works without internet connection  
✅ **Responsive UI** - Beautiful, user-friendly interface  

## Tech Stack

- **Framework**: React Native with Expo (Managed)
- **State Management**: Redux Toolkit + Redux Persist
- **Networking**: Fetch API with fallback sample data
- **Notifications**: Expo Notifications
- **Charts**: react-native-chart-kit
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **Storage**: AsyncStorage (local caching)
- **Language**: TypeScript

## Project Structure

```
StudyMate/
├── src/
│   ├── screens/              # App screens
│   │   ├── HomeScreen.tsx     # Dashboard with summary
│   │   ├── AddEditSessionScreen.tsx  # Session form
│   │   ├── PlannerScreen.tsx  # Upcoming sessions & reminders
│   │   └── AnalyticsScreen.tsx # Study analytics & charts
│   ├── components/            # Reusable UI components
│   │   ├── LoadingComponent.tsx
│   │   ├── ErrorComponent.tsx
│   │   ├── SummaryCard.tsx
│   │   ├── SessionItem.tsx
│   │   ├── AIRecommendationCard.tsx
│   │   └── index.ts
│   ├── store/                 # Redux store
│   │   ├── index.ts
│   │   ├── slices/
│   │   │   └── sessionsSlice.ts
│   │   └── selectors/
│   │       └── sessionsSelectors.ts
│   ├── services/              # API & notifications
│   │   ├── api.ts
│   │   └── notificationService.ts
│   ├── hooks/                 # Custom React hooks
│   │   └── index.ts
│   ├── utils/                 # Utility functions
│   │   └── dateUtils.ts
│   ├── types.ts               # TypeScript type definitions
│   └── navigation/
│       └── Navigation.tsx      # Navigation structure
├── App.tsx                    # Root component
├── app.json                   # Expo configuration
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── .gitignore
└── README.md                  # This file
```

## Installation & Setup

### Prerequisites

- Node.js (v14+)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Steps

1. **Clone/Extract the project**
   ```bash
   cd StudyMate
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

   Or with yarn:
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

4. **Run on device/simulator**
   - **iOS**: Press `i` in the terminal (requires macOS)
   - **Android**: Press `a` in the terminal (requires Android Studio)
   - **Web**: Press `w` in the terminal
   - **Expo Go App**: Scan QR code with Expo Go app

### For Real Device Testing

1. Install **Expo Go** app on your phone from App Store or Google Play
2. Run `expo start` 
3. Scan the QR code with your phone's camera (iOS) or Expo Go app (Android)

## Screens Overview

### 1. **Home (Dashboard)**
- Weekly study summary (hours, completion %, average daily time)
- Most active course badge
- AI study recommendations
- List of this week's study sessions
- Pull-to-refresh to sync data
- Quick "Add Session" button

### 2. **Add/Edit Study Session**
- Course selector dropdown
- Duration input (minutes)
- Date picker
- Notes textarea
- Completion checkbox
- Planned session toggle
- Reminder enable/disable for planned sessions
- Form validation before save

### 3. **Study Planner**
- Upcoming planned sessions
- Toggle reminders ON/OFF per session
- Schedule daily notifications at custom times
- Reminder settings persisted to AsyncStorage
- Tips section for effective study habits

### 4. **Analytics**
- Line chart: Daily study time this week
- Bar chart: Completion % by course
- Stats cards: Weekly total, completion %, top course
- Detailed course progress bars
- Tips for improving study tracking

## Key Features Explained

### Redux State Management

**Sessions Slice** includes:
- `fetchSessions` - Load sessions from API
- `addSession` - Create new session
- `updateSession` - Edit existing session
- `deleteSession` - Remove session
- `toggleReminder` - Enable/disable reminders
- `setReminderTime` - Set reminder notification time

**Selectors** (memoized for performance):
- `selectThisWeekSessions` - Get this week's sessions only
- `selectWeeklyTotalHours` - Calculate total hours
- `selectMostActiveCourse` - Find most studied course
- `selectCompletionPercentage` - Calculate completion rate
- `selectMinutesPerDayThisWeek` - Data for daily chart
- `selectCompletionByCourse` - Completion by each course
- `selectAIRecommendations` - Smart study suggestions
- `selectAverageDailyTime` - Average minutes per day

### Notifications

- **Notifications API**: Uses Expo Notifications for scheduling
- **Permissions**: Automatically requests iOS permissions
- **Fallback**: Mock notification logging on simulators
- **Note**: Real device required for actual push notifications
- **Storage**: Notification IDs saved in AsyncStorage for later cancellation

### Data Persistence

- **Redux Persist**: Automatically saves sessions to AsyncStorage
- **AsyncStorage**: Stores reminder settings and notification mappings
- **Cache Strategy**: Loads cached data instantly, revalidates in background
- **Offline Support**: Full app functionality without internet

### AI Recommendations Algorithm

The AI system analyzes:
1. **Low Completion Rate** - Recommends courses with <50% completion
2. **Long Gaps** - Suggests courses not studied in 3+ days
3. **Priority Scoring** - High priority for urgent items (>7 days gap)

See `AI_RECOMMENDATION.md` for detailed logic.

## API Integration

**Mock API Base URL**: `https://687319aac75558e273535336.mockapi.io/api/courses`

The app includes:
- ✅ Fallback sample data if API fails
- ✅ Automatic retry on error
- ✅ Loading states
- ✅ Error handling with retry button

### Sample Courses (Fallback)
- React Native
- TypeScript
- Redux
- Firebase
- Web Development

## Testing & Screenshots

### Taking Screenshots

1. **iOS Simulator**
   ```bash
   xcrun simctl io booted screenshot ~/screenshot.png
   ```

2. **Android Emulator**
   ```bash
   emulator screenshot ~/screenshot.png
   ```

3. **Expo Go App**
   - Use device's native screenshot feature (Power + Volume Up)

### Testing Reminders

**On Simulator**: Check console logs for mock notifications  
**On Real Device**: Push notifications will appear in notification center

```typescript
// Mock notification example (simulator)
[MOCK NOTIFICATION] Study Reminder: React Native: Time to review React Native!
```

### Test Data

The app comes with sample sessions for testing:
- Past completed sessions
- Current week sessions
- Upcoming planned sessions
- Multiple courses for analytics

## Configuration

### Notification Permissions

For **iOS**, add to `app.json`:
```json
{
  "plugins": [
    [
      "expo-notifications",
      {
        "icon": "./assets/notification-icon.png",
        "color": "#ffffff"
      }
    ]
  ]
}
```

### Android Build

For production Android APK:
```bash
eas build --platform android
```

Requires Expo account. See [Expo EAS docs](https://docs.expo.dev/eas-build/introduction/).

## Available Scripts

```bash
# Start development server
npm start

# Run on iOS simulator (macOS only)
npm run ios

# Run on Android emulator
npm run android

# Run on web
npm run web

# Build for production
eas build --platform android

# Unit tests (if configured)
npm test
```

## Troubleshooting

### "Module not found" errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Notifications not working
- Ensure you're on iOS 10+ or Android 5.0+
- For iOS, check notification permissions in Settings > Study Mate
- Real device required for push notifications (simulators show mock logs)

### AsyncStorage errors
```bash
# Clear AsyncStorage cache
# Restart app - data will be reset to defaults
```

### Chart not rendering
- Check `react-native-chart-kit` is installed
- Ensure screen width > 250px
- Verify data is not empty

## Performance Optimization

- ✅ **Memoized Selectors**: Redux selectors use `createSelector` for optimal performance
- ✅ **Lazy Loading**: Navigation screens load on demand
- ✅ **FlatList Optimization**: Sessions list uses `FlatList` for efficiency
- ✅ **AsyncStorage Throttling**: State persisted every 1 second max

## Security Notes

- ⚠️ **No Authentication**: This is a demo app without user accounts
- ⚠️ **Local Storage Only**: Data stored on device, not synced to backend
- ⚠️ **Mock API**: Real API integration would need proper auth tokens
- ✅ **Future**: Add Firebase Auth, Firestore, and proper backend

## Development Guidelines

### Adding a New Screen

1. Create file in `src/screens/NewScreen.tsx`
2. Add to navigation in `src/navigation/Navigation.tsx`
3. Import and configure route params if needed
4. Use Redux hooks for state management

### Adding Redux Actions

1. Add reducer to `src/store/slices/sessionsSlice.ts`
2. Export action from slice
3. Create selector in `src/store/selectors/sessionsSelectors.ts`
4. Use `useAppDispatch` and `useAppSelector` in components

### Styling Conventions

- Use `StyleSheet.create()` for styles
- Color palette:
  - Primary: `#6200ee` (Purple)
  - Success: `#4caf50` (Green)
  - Error: `#d32f2f` (Red)
  - Neutral: `#999` (Gray)

## Future Enhancements

- [ ] User authentication (Firebase)
- [ ] Cloud sync (Firestore)
- [ ] Study goal setting
- [ ] Streak tracking
- [ ] Social sharing
- [ ] Dark mode
- [ ] Multiple languages
- [ ] Export/PDF reports
- [ ] Study group collaboration

## License

MIT License - Feel free to use this project for learning and development.

## Support

For issues, questions, or feature requests, please refer to the code comments or check:
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [React Navigation Docs](https://reactnavigation.org/)

## Credits

Built as a Production-Quality React Native Practice Exam Solution with modern best practices, comprehensive state management, and professional UI/UX design.
