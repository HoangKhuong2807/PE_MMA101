/**
 * Redux Store Configuration
 * Configures Redux Toolkit store with redux-persist for AsyncStorage caching
 */

import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import sessionsReducer from './slices/sessionsSlice';

// Persist configuration
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['sessions'], // Only persist sessions state
  blacklist: ['loading', 'error'], // Don't persist these
  throttle: 1000, // Throttle persist writes to every 1 second
};

// Create persisted reducer
const persistedSessionsReducer = persistReducer(persistConfig, sessionsReducer);

/**
 * Create Redux store
 */
export const store = configureStore({
  reducer: {
    sessions: persistedSessionsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore redux-persist actions
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        // Ignore date objects in state
        ignoredActionPaths: ['payload'],
        ignoredPaths: ['sessions.lastFetch'],
      },
    }),
});

/**
 * Create persistor for redux-persist
 */
export const persistor = persistStore(store);

// Export types for use in selectors and components
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
