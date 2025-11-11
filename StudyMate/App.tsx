/**
 * Main App Component
 * Root component that sets up Redux provider, persistence, and navigation
 */

import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { StatusBar } from 'expo-status-bar';
import { LoadingComponent } from './src/components';
import { store, persistor } from './src/store';
import { initializeNotifications } from './src/services/notificationService';
import { RootNavigator } from './src/navigation/Navigation';

/**
 * Main App component wrapped with Redux and PersistGate
 */
export default function App() {
  useEffect(() => {
    // Initialize notifications on app start
    initializeNotifications();
  }, []);

  return (
    <Provider
      store={store}
      children={
        <PersistGate loading={<LoadingComponent />} persistor={persistor}>
          <StatusBar style="light" backgroundColor="#6200ee" />
          <RootNavigator />
        </PersistGate>
      }
    />
  );
}
