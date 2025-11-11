# Study Mate - Architecture & Design Patterns

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      React Native App                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Screens    │  │  Components  │  │   Hooks      │       │
│  │              │  │              │  │              │       │
│  │ • Home       │  │ • Loading    │  │ useAppDispatch│      │
│  │ • AddEdit    │  │ • Error      │  │ useAppSelector│      │
│  │ • Planner    │  │ • Summary    │  │              │       │
│  │ • Analytics  │  │ • SessionItem│  │              │       │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘       │
│         │                 │                 │               │
│  ┌──────┴─────────────────┴─────────────────┴───────┐       │
│  │         Redux Store (State Management)          │       │
│  ├────────────────────────────────────────────────┤       │
│  │  ┌─────────────────┐  ┌──────────────────┐   │       │
│  │  │ sessionsSlice   │  │ Selectors        │   │       │
│  │  │                 │  │ (memoized)       │   │       │
│  │  │ Actions:        │  │                  │   │       │
│  │  │ • fetchSessions │  │ • selectSessions │   │       │
│  │  │ • addSession    │  │ • selectWeekly   │   │       │
│  │  │ • updateSession │  │ • selectAnalytics│   │       │
│  │  │ • deleteSession │  │ • selectAI...    │   │       │
│  │  │ • toggleReminder│  │                  │   │       │
│  │  └─────────────────┘  └──────────────────┘   │       │
│  └────────────┬──────────────────────┬───────────┘       │
│               │                      │                   │
│  ┌────────────┴──┐    ┌──────────────┴────────┐          │
│  │ Redux Persist │    │   Services             │          │
│  │               │    │ ┌────────────────────┐│          │
│  │ Saves to      │    │ │ • api.ts           ││          │
│  │ AsyncStorage  │    │ │   - fetchCourses  ││          │
│  │               │    │ │   - fetchSessions ││          │
│  │               │    │ │   - sample data   ││          │
│  │               │    │ ├────────────────────┤│          │
│  │               │    │ │ • notificationService│         │
│  │               │    │ │   - scheduleNotif  ││          │
│  │               │    │ │   - cancelNotif    ││          │
│  │               │    │ │   - requestPerms   ││          │
│  │               │    │ └────────────────────┘│          │
│  └───────────────┘    └────────────────────────┘          │
│                                                               │
│  ┌────────────────────────────────────────────┐             │
│  │       Navigation (React Navigation)         │             │
│  │  Stack Navigator  +  Bottom Tab Navigator   │             │
│  └────────────────────────────────────────────┘             │
│                                                               │
└─────────────────────────────────────────────────────────────┘
         │
         ├─→ AsyncStorage (Persistence Layer)
         ├─→ Expo Notifications (Notification System)
         └─→ Expo API (Device Integration)
```

## Data Flow Architecture

### User Action Flow

```
User Action (e.g., Add Session)
         │
         ↓
    Component
   (AddEditSessionScreen)
         │
         ↓
Redux Action Creator
  (dispatch(addSession()))
         │
         ↓
Redux Reducer
 (sessionsSlice)
         │
         ↓
Update Redux State
         │
    ┌────┴────┐
    │          │
    ↓          ↓
Selectors   Redux-Persist
(compute)   (save to
 derived     AsyncStorage)
  state
    │          │
    └────┬─────┘
         │
         ↓
  Re-render Screen
  with new data
```

### Notification Flow

```
User Toggles Reminder
         │
         ↓
PlannerScreen Component
         │
         ↓
Dispatch toggleReminder
         │
         ↓
Schedule Notification
(notificationService.ts)
         │
         ↓
Save Reminder Config
  to AsyncStorage
         │
         ↓
Expo Notifications
  (Device level)
         │
    ┌────┴─────────┐
    │              │
Scheduled Time    User cancels
    │                    │
    ↓                    ↓
Notification         Cancel
 delivered        Notification
```

## Design Patterns Used

### 1. MVVM (Model-View-ViewModel)

**Separation of Concerns:**

```
Model Layer          ViewModel Layer       View Layer
(Data)               (Logic)              (UI)

types.ts             store/               screens/
↓                    slices/              ↓
Session              sessionsSlice.ts     HomeScreen.tsx
Course               ↓                    ↓
Reminder             Actions &            Components
                     Reducers             ↓
                     ↓                    Renders state
                     store/
                     selectors/ ← Memoized selectors
                     ↓
                     Computed data
```

### 2. Redux Toolkit Pattern

**Slice Pattern:**
```typescript
// One file per feature
sessionSlice.ts
├── reducers (sync updates)
├── extraReducers (async thunks)
└── exported actions
```

**Selector Pattern:**
```typescript
// Memoized selectors in selectors/ folder
selectSessions
  ↓ (filters)
selectThisWeekSessions
  ↓ (transforms)
selectWeeklyTotalHours
```

### 3. Container/Presentational Component Pattern

```
Smart Components (Screens)        Dumb Components
├── Connected to Redux            ├── Receive data via props
├── Handle business logic          ├── Pure functions
├── Dispatch actions               ├── Easy to test
└── Example:                       └── Example:
    HomeScreen.tsx                    LoadingComponent.tsx
                                      SessionItem.tsx
```

### 4. Hook-based State Management

```typescript
// Custom hooks for reusable logic
useAppDispatch()  // Typed dispatch
useAppSelector()  // Typed selector

// Replaces connect() from old Redux
```

### 5. Memoization Pattern

```typescript
// Selectors use createSelector for memoization
export const selectThisWeekSessions = createSelector(
  [selectSessions],  // Input selector
  (sessions) => {    // Output selector
    // Only recomputes if selectSessions changes
    return sessions.filter(...)
  }
);
```

## State Management Details

### Redux Store Structure

```typescript
{
  sessions: {
    sessions: [      // Array of Session objects
      {
        id: string
        courseId: string
        courseName: string
        duration: number
        date: ISO8601
        notes: string
        completed: boolean
        planned?: boolean
        reminderEnabled?: boolean
        reminderTime?: string
      },
      ...
    ],
    courses: [       // Array of Course objects
      {
        id: string
        name: string
        icon?: string
      },
      ...
    ],
    reminders: {},   // Map of sessionId -> ReminderNotification
    loading: boolean,
    error: null | string,
    lastFetch: timestamp | null
  }
}
```

### Selector Hierarchy

```
Root Selectors
├── selectSessions (all sessions)
├── selectCourses (all courses)
├── selectLoading
└── selectError

Derived Selectors
├── selectThisWeekSessions
├── selectWeeklyTotalMinutes
├── selectMostActiveCourse
├── selectCompletionPercentage
├── selectMinutesPerDayThisWeek
└── selectCompletionByCourse

High-Level Selectors
├── selectWeeklyTotalHours (formatted)
├── selectAverageDailyTime
├── selectUpcomingPlannedSessions
└── selectAIRecommendations
```

## Persistence Architecture

### AsyncStorage Strategy

```
Redux State
     │
     ├─→ Redux-Persist Middleware
     │
     ├─→ Serialize to JSON
     │
     └─→ AsyncStorage (Local DB)
         ├── @RootReducer_sessions
         └── reminderSettings (custom)
```

### Caching Strategy

```
App Start
   │
   ├─→ Load from AsyncStorage (instant)
   │   └─→ Show cached data
   │
   ├─→ Parallel: Fetch from API
   │   └─→ Update Redux state
   │
   └─→ Save to AsyncStorage
       (throttled: max every 1s)
```

## Async Operations

### Thunk Pattern

```typescript
export const fetchSessions = createAsyncThunk(
  'sessions/fetchSessions',  // Action type prefix
  async (_, { rejectWithValue }) => {
    try {
      // async operation
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Handled in extraReducers
.addCase(fetchSessions.pending, (state) => {
  state.loading = true;
})
.addCase(fetchSessions.fulfilled, (state, action) => {
  state.loading = false;
  state.sessions = action.payload;
})
.addCase(fetchSessions.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
})
```

## Component Hierarchy

```
App (Root)
 │
 ├─ Provider (Redux)
 │   │
 │   └─ PersistGate (Loading)
 │       │
 │       └─ RootNavigator
 │           │
 │           └─ Tab.Navigator
 │               │
 │               ├─ HomeStackNavigator
 │               │   ├─ HomeScreen
 │               │   └─ AddEditSessionScreen
 │               │
 │               ├─ PlannerStackNavigator
 │               │   └─ PlannerScreen
 │               │
 │               └─ AnalyticsStackNavigator
 │                   └─ AnalyticsScreen
 │
 └─ Components (Shared)
     ├─ LoadingComponent
     ├─ ErrorComponent
     ├─ SummaryCard
     ├─ SessionItem
     └─ AIRecommendationCard
```

## Styling Architecture

### Design System

```
Colors:
├─ Primary: #6200ee (Purple)
├─ Success: #4caf50 (Green)
├─ Error: #d32f2f (Red)
├─ Warning: #ff9800 (Orange)
└─ Neutral: #999/#ccc (Grays)

Typography:
├─ Heading: 28px, weight 700
├─ Subheading: 18px, weight 700
├─ Body: 14-16px, weight 400-600
└─ Caption: 12-13px, weight 400

Spacing:
├─ xs: 4px
├─ sm: 8px
├─ md: 12-16px
├─ lg: 20-24px
└─ xl: 32px+

Borders:
├─ Radius: 8px (standard)
├─ Width: 1px (default)
└─ Color: #ddd (light borders)
```

### StyleSheet Usage

```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  // ... more styles
});

// Benefits:
// ✅ Optimized for RN (sendPropsDiff)
// ✅ Type-safe
// ✅ Better performance
```

## Error Handling Strategy

### Error Boundaries (Future Enhancement)

```typescript
// Consider implementing Error Boundary component
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    // Log to Sentry
    // Show error UI
  }
}
```

### Async Error Handling

```typescript
// In thunks
.addCase(fetchSessions.rejected, (state, action) => {
  state.error = action.payload; // Error message
})

// In components
{error && <ErrorComponent message={error} onRetry={...} />}
```

## Testing Architecture

### Unit Test Structure

```
__tests__/
├─ utils/
│  └─ dateUtils.test.ts
├─ store/
│  ├─ slices/
│  │  └─ sessionsSlice.test.ts
│  └─ selectors/
│     └─ sessionsSelectors.test.ts
└─ components/
   └─ SummaryCard.test.ts
```

### Test Example

```typescript
describe('getWeekRange', () => {
  it('should return Monday to Sunday', () => {
    // Arrange
    const today = new Date('2024-01-15'); // Monday
    
    // Act
    const { startDate, endDate } = getWeekRange(today);
    
    // Assert
    expect(startDate.getDay()).toBe(1);
    expect(endDate.getDay()).toBe(0);
  });
});
```

## Performance Optimization

### Memoization

```typescript
// Without memoization
selectWeeklyHours = (sessions) => {
  // Recalculates on every selector call
  return sessions.reduce(...);
}

// With memoization (createSelector)
selectWeeklyHours = createSelector(
  [selectSessions],
  (sessions) => {
    // Only recalculates if selectSessions changed
    return sessions.reduce(...);
  }
);
```

### List Optimization

```typescript
// Use FlatList for long lists
<FlatList
  data={sessions}
  renderItem={({ item }) => <SessionItem session={item} />}
  keyExtractor={(item) => item.id}
  scrollEnabled={false}  // When nested in ScrollView
/>
```

## Scalability Considerations

### If Adding Backend

```
Current: LocalStorage only
         ↓
Future:  LocalStorage + Cloud Sync
         ├─ POST /sessions (create)
         ├─ PUT /sessions/:id (update)
         ├─ GET /sessions (fetch)
         └─ DELETE /sessions/:id (delete)

Sync Strategy:
├─ Optimistic updates (update UI immediately)
├─ Queue failed requests
├─ Retry with exponential backoff
└─ Conflict resolution (client/server)
```

### If Adding Users

```
Authentication:
├─ Firebase Auth (easiest)
├─ Custom Auth (complex)
└─ OAuth (recommended)

Session Isolation:
├─ userId in every session record
├─ Filter by current user in selectors
└─ Validate ownership before updates
```

### If Adding Real-time Sync

```
WebSocket/Firebase:
├─ Listen to session changes
├─ Update Redux store
├─ Multi-device sync
└─ Conflict resolution
```

## Code Organization Principles

1. **Single Responsibility**: Each file has one job
2. **DRY**: Don't repeat yourself - use components & hooks
3. **Composition**: Build complex UIs from simple pieces
4. **Immutability**: Redux ensures immutable updates
5. **Type Safety**: TypeScript prevents errors
6. **Testability**: Pure functions are easy to test

## Future Architecture Improvements

- [ ] Error Boundary component
- [ ] Sentry error tracking
- [ ] Firebase integration
- [ ] WebSocket for real-time sync
- [ ] Offline-first architecture
- [ ] Service Workers
- [ ] Component library (Storybook)
- [ ] Micro-frontend structure

---

**Architecture Version**: 1.0  
**Last Updated**: November 11, 2025  
**Follows**: React best practices, Redux Toolkit patterns, Clean Architecture principles
