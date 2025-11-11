/**
 * Navigation Structure
 * Configures React Navigation with Stack and Bottom Tabs
 */

import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import screens directly
import HomeScreen from '../screens/HomeScreen';
import AddEditSessionScreen from '../screens/AddEditSessionScreen';
import PlannerScreen from '../screens/PlannerScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';

// Navigation types
export type RootStackParamList = {
  Home: undefined;
  AddEditSession: { sessionId?: string } | undefined;
  Planner: undefined;
  Analytics: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

/**
 * Home Stack Navigator
 */
function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#6200ee' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '600' },
      }}
      children={
        <>
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Study Mate - Dashboard' }}
          />
          <Stack.Screen
            name="AddEditSession"
            component={AddEditSessionScreen}
            options={({ route }: any) => ({
              title: route.params?.sessionId ? 'Edit Session' : 'Add Session',
            })}
          />
        </>
      }
    />
  );
}

/**
 * Planner Stack Navigator
 */
function PlannerStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#6200ee' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '600' },
      }}
      children={
        <>
          <Stack.Screen
            name="Planner"
            component={PlannerScreen}
            options={{ title: 'Study Planner' }}
          />
        </>
      }
    />
  );
}

/**
 * Analytics Stack Navigator
 */
function AnalyticsStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#6200ee' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '600' },
      }}
      children={
        <>
          <Stack.Screen
            name="Analytics"
            component={AnalyticsScreen}
            options={{ title: 'Study Analytics' }}
          />
        </>
      }
    />
  );
}

/**
 * Root Navigation Container with Bottom Tabs
 */
export function RootNavigator() {
  return (
    <NavigationContainer
      children={
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#6200ee',
            tabBarInactiveTintColor: '#ccc',
            tabBarStyle: {
              paddingBottom: 8,
              paddingTop: 8,
            },
          }}
          children={
            <>
              <Tab.Screen
                name="HomeTab"
                component={HomeStackNavigator}
                options={{
                  tabBarLabel: 'Dashboard',
                  tabBarIcon: ({ color }: any) => <Text style={{ fontSize: 24, color }}>📊</Text>,
                }}
              />
              <Tab.Screen
                name="PlannerTab"
                component={PlannerStackNavigator}
                options={{
                  tabBarLabel: 'Planner',
                  tabBarIcon: ({ color }: any) => <Text style={{ fontSize: 24, color }}>📅</Text>,
                }}
              />
              <Tab.Screen
                name="AnalyticsTab"
                component={AnalyticsStackNavigator}
                options={{
                  tabBarLabel: 'Analytics',
                  tabBarIcon: ({ color }: any) => <Text style={{ fontSize: 24, color }}>📈</Text>,
                }}
              />
            </>
          }
        />
      }
    />
  );
}

// Text imported above
