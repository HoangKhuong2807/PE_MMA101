# Study Mate - Coding Standards & Guidelines

## Code Style

### TypeScript

```typescript
// ✅ DO: Use explicit types
const sessions: Session[] = [];
const fetchData = async (): Promise<Session[]> => {
  return [];
};

// ❌ DON'T: Avoid `any` type
const sessions: any[] = [];
```

### Component Structure

```typescript
/**
 * Component Description
 * What this component does and why
 */

import React, { useState } from 'react';
import { View, Text } from 'react-native';

interface Props {
  title: string;
  onPress?: () => void;
}

export const ComponentName: React.FC<Props> = ({ title, onPress }) => {
  // State
  const [state, setState] = useState(false);

  // Effects
  useEffect(() => {
    // cleanup
  }, []);

  // Handlers
  const handleAction = () => {
    // action
  };

  // Render
  return (
    <View>
      <Text>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  // styles
});
```

### Naming Conventions

```typescript
// Components: PascalCase
const HomeScreen: React.FC = () => {};
const SessionItem: React.FC<Props> = () => {};

// Functions: camelCase
const getWeekRange = () => {};
const calculateTotal = () => {};

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'https://...';
const MAX_SESSIONS = 100;

// Booleans: is/has prefix
const isLoading = true;
const hasError = false;

// Redux actions: lowercase with slashes
const ACTION_TYPE = 'sessions/addSession';
```

### Comments

```typescript
// ✅ DO: Clear, concise comments
/**
 * Get the week range for the current date
 * @param date - Date to calculate from (defaults to today)
 * @returns Object with startDate and endDate
 */
export function getWeekRange(date: Date = new Date()): DateRange {
  // Calculate Monday
  const dayOfWeek = date.getDay();
  // ...
}

// ❌ DON'T: Obvious comments
const sessions = [];  // array of sessions
```

### Imports

```typescript
// ✅ DO: Organize imports
// 1. External libraries
import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';

// 2. Local imports
import { LoadingComponent } from '../components';
import { selectSessions } from '../store/selectors';

// 3. Types
import type { Session } from '../types';

// ❌ DON'T: Scattered imports
import type { Session } from '../types';
import { View } from 'react-native';
import { selectSessions } from '../store/selectors';
import React from 'react';
```

## Redux Guidelines

### Slice Pattern

```typescript
// ✅ DO: Use Redux Toolkit slices
export const sessionsSlice = createSlice({
  name: 'sessions',
  initialState,
  reducers: {
    addSession: (state, action: PayloadAction<Session>) => {
      state.sessions.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchSessions.fulfilled, (state, action) => {
      state.sessions = action.payload;
    });
  },
});

// ❌ DON'T: Manual action creators
const ADD_SESSION = 'ADD_SESSION';
const addSessionAction = (payload) => ({ type: ADD_SESSION, payload });
```

### Selectors

```typescript
// ✅ DO: Use memoized selectors
export const selectThisWeekSessions = createSelector(
  [selectSessions],
  (sessions) => sessions.filter(...)
);

// ❌ DON'T: Create selectors without memoization
export const getThisWeekSessions = (state) => {
  return state.sessions.filter(...); // Recalculates every time
};
```

### Actions

```typescript
// ✅ DO: Dispatch actions with clear intent
dispatch(addSession(newSession));
dispatch(fetchSessions());

// ❌ DON'T: Complex payload passing
dispatch({
  type: 'sessions/update',
  payload: {
    id: '123',
    changes: {
      duration: 45,
      completed: true,
      // ... 10 more fields
    }
  }
});
```

## Component Guidelines

### Props Interface

```typescript
// ✅ DO: Define clear props interface
interface SessionItemProps {
  session: Session;
  onPress: (session: Session) => void;
  isHighlighted?: boolean;
}

// ❌ DON'T: Generic or any types
interface Props {
  data: any;
  onPress: (data: any) => void;
}
```

### Composition

```typescript
// ✅ DO: Compose smaller components
<View>
  <SummaryCard
    totalHours={weeklyHours.hours}
    completionPercentage={completionPercentage}
  />
  <SessionList sessions={sessions} />
</View>

// ❌ DON'T: Large monolithic components
<View>
  {/* 500 lines of JSX */}
</View>
```

### Conditional Rendering

```typescript
// ✅ DO: Use ternary or logical operators clearly
{loading ? (
  <LoadingComponent />
) : error ? (
  <ErrorComponent message={error} />
) : (
  <SessionList sessions={sessions} />
)}

// ✅ DO: Extract to component
{renderContent()}

// ❌ DON'T: Nested ternaries
{loading ? <A /> : error ? <B /> : <C />}
```

## Styling

### StyleSheet

```typescript
// ✅ DO: Use StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
});

// ❌ DON'T: Inline styles (except for dynamic values)
<View style={{ flex: 1, backgroundColor: '#fff' }} />
```

### Responsive Design

```typescript
// ✅ DO: Use Dimensions for responsive design
const screenWidth = Dimensions.get('window').width;

const chartWidth = screenWidth - 32; // Minus padding

// ✅ DO: Use flex for responsive layouts
<View style={{ flex: 1 }}>
  <View style={{ flex: 1 }} />
  <View style={{ flex: 2 }} />
</View>
```

## Error Handling

### Try-Catch

```typescript
// ✅ DO: Handle specific errors
async function loadData() {
  try {
    const data = await fetchAPI();
    dispatch(setData(data));
  } catch (error) {
    if (error instanceof NetworkError) {
      dispatch(setError('Network unavailable'));
    } else {
      dispatch(setError('Unknown error'));
    }
  }
}

// ❌ DON'T: Ignore errors
async function loadData() {
  const data = await fetchAPI();
  dispatch(setData(data));
}
```

### Error Validation

```typescript
// ✅ DO: Validate input
function updateSession(session: Session) {
  if (!session.id) throw new Error('Session ID required');
  if (session.duration <= 0) throw new Error('Duration must be positive');
  dispatch(updateSession(session));
}

// ❌ DON'T: Trust user input
function updateSession(session) {
  dispatch(updateSession(session)); // May have invalid data
}
```

## Performance

### Memoization

```typescript
// ✅ DO: Memoize expensive computations
export const selectWeeklyTotal = createSelector(
  [selectThisWeekSessions],
  (sessions) => {
    return sessions.reduce((sum, s) => sum + s.duration, 0);
  }
);

// ❌ DON'T: Recalculate in every render
const weeklyTotal = useAppSelector((state) => {
  return state.sessions.sessions
    .filter(s => isInCurrentWeek(s.date))
    .reduce((sum, s) => sum + s.duration, 0);
});
```

### Component Memoization

```typescript
// ✅ DO: Memoize heavy components (if necessary)
const SessionList = React.memo(({ sessions, onPress }: Props) => {
  return (
    <FlatList
      data={sessions}
      renderItem={({ item }) => <SessionItem item={item} onPress={onPress} />}
    />
  );
});

// ❌ DON'T: Over-memoize simple components
const Text = React.memo(({ children }: Props) => {
  return <Text>{children}</Text>; // Unnecessary memo
});
```

### FlatList Optimization

```typescript
// ✅ DO: Provide keyExtractor
<FlatList
  data={sessions}
  renderItem={renderItem}
  keyExtractor={(item) => item.id}  // Unique, stable key
  removeClippedSubviews={true}
/>

// ❌ DON'T: Use array index as key
keyExtractor={(item, index) => index.toString()}
```

## Testing

### Unit Tests

```typescript
// ✅ DO: Test pure functions
describe('getWeekRange', () => {
  it('should return Monday to Sunday', () => {
    const today = new Date('2024-01-15');
    const { startDate, endDate } = getWeekRange(today);
    expect(startDate.getDay()).toBe(1);
    expect(endDate.getDay()).toBe(0);
  });
});

// ❌ DON'T: Test complex async logic without mocking
describe('fetchSessions', () => {
  it('should fetch from API', async () => {
    // Makes real API call - not a unit test!
    const sessions = await fetchSessionsAPI();
  });
});
```

### Redux Tests

```typescript
// ✅ DO: Test reducers and selectors
describe('sessionsSlice', () => {
  it('should add session', () => {
    const state = sessionsReducer(initialState, addSession(mockSession));
    expect(state.sessions).toContain(mockSession);
  });
});

// ✅ DO: Test selectors
describe('selectThisWeekSessions', () => {
  it('should filter this week only', () => {
    const state = {
      sessions: { sessions: mockSessions, ... }
    };
    const result = selectThisWeekSessions(state);
    expect(result).toHaveLength(2);
  });
});
```

## File Organization

### Folder Structure Best Practices

```
src/
├── screens/              # Screen components
│   ├── HomeScreen.tsx
│   ├── AddEditSessionScreen.tsx
│   ├── PlannerScreen.tsx
│   └── AnalyticsScreen.tsx
│
├── components/           # Reusable components
│   ├── LoadingComponent.tsx
│   ├── ErrorComponent.tsx
│   ├── SummaryCard.tsx
│   ├── SessionItem.tsx
│   ├── AIRecommendationCard.tsx
│   └── index.ts          # Export all
│
├── store/                # Redux state
│   ├── index.ts          # Store configuration
│   ├── slices/           # Feature slices
│   │   └── sessionsSlice.ts
│   └── selectors/        # Memoized selectors
│       └── sessionsSelectors.ts
│
├── services/             # API, notifications
│   ├── api.ts
│   └── notificationService.ts
│
├── hooks/                # Custom hooks
│   └── index.ts
│
├── utils/                # Utility functions
│   └── dateUtils.ts
│
├── types.ts              # TypeScript interfaces
└── navigation/           # Navigation setup
    └── Navigation.tsx
```

### File Naming

```
// Components (PascalCase with .tsx)
HomeScreen.tsx
SessionItem.tsx
LoadingComponent.tsx

// Functions (camelCase with .ts)
dateUtils.ts
api.ts

// Tests (same name + .test.ts)
dateUtils.test.ts
sessionsSlice.test.ts

// Index files (always index.ts)
components/index.ts
```

## Documentation

### Inline Comments

```typescript
/**
 * Fetches study sessions from API with fallback to sample data
 * @param refreshToken - Optional token to bypass cache
 * @returns Array of Session objects
 * @throws NetworkError if both API and local cache fail
 */
export async function fetchSessions(refreshToken?: string): Promise<Session[]> {
  // Attempt API call first
  try {
    const response = await fetch(API_ENDPOINT);
    // ...
  } catch (error) {
    // Fall back to sample data
    // ...
  }
}
```

### README/Documentation

```
Every major feature should have:
- What it does
- How to use it
- Example code
- Edge cases/limitations
```

## Deprecated Patterns

### ❌ Old Redux (Don't Use)

```typescript
// Old pattern - avoid
const ACTION_TYPE = 'ADD_SESSION';
const reducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPE:
      return {
        ...state,
        sessions: [...state.sessions, action.payload]
      };
  }
};

// Use Redux Toolkit instead (shown in Guidelines above)
```

### ❌ Class Components (Use Hooks)

```typescript
// Old pattern - avoid
class SessionList extends React.Component {
  render() {
    return <View>{/* ... */}</View>;
  }
}

// Use functional components with hooks
const SessionList: React.FC<Props> = ({ sessions }) => {
  return <View>{/* ... */}</View>;
};
```

## Accessibility (A11y)

```typescript
// ✅ DO: Provide accessible labels
<TouchableOpacity
  accessible={true}
  accessibilityLabel="Add new session"
  accessibilityRole="button"
  onPress={handleAddSession}
>
  <Text>+ Add</Text>
</TouchableOpacity>

// ✅ DO: Use accessible colors (sufficient contrast)
backgroundColor: '#6200ee'  // Good contrast with white text
```

## Security

```typescript
// ✅ DO: Never log sensitive data
console.log('User action:', action.type);  // OK
// console.log('Password:', password);  // NEVER

// ✅ DO: Validate input
if (!isValidEmail(email)) {
  return;
}

// ✅ DO: Use HTTPS for APIs
const API_URL = 'https://api.example.com';
```

## Summary Checklist

Before committing code:
- [ ] TypeScript types are complete
- [ ] No `any` types used
- [ ] Components follow structure pattern
- [ ] Comments explain "why", not "what"
- [ ] Functions have JSDoc comments
- [ ] Redux actions are dispatched correctly
- [ ] Selectors are memoized with createSelector
- [ ] Styling uses StyleSheet
- [ ] Error handling is present
- [ ] No console.log in production code
- [ ] Tests pass (if applicable)
- [ ] Code follows naming conventions
- [ ] README updated if feature changes

---

**Last Updated**: November 11, 2025  
**Version**: 1.0  
**Enforced**: Team-wide through code review
