/**
 * Notification Service
 * Handles Expo push notifications for study reminders
 */

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

/**
 * Initialize notifications
 * Configure notification behavior
 */
export async function initializeNotifications(): Promise<void> {
  try {
    // Set notification handler
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
      }),
    });

    // Request permissions on iOS
    if (Platform.OS === 'ios') {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        console.warn('Notification permissions not granted on iOS');
      }
    }

    // For Android, notifications work out of the box
    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }
  } catch (error) {
    console.error('Error initializing notifications:', error);
  }
}

/**
 * Schedule a notification for a specific time
 * @param title - Notification title
 * @param body - Notification body
 * @param date - Date and time to send notification
 * @returns Notification ID for later cancellation
 */
export async function scheduleNotification(
  title: string,
  body: string,
  date: Date
): Promise<string | null> {
  try {
    // Check if date is in the future
    if (date <= new Date()) {
      console.warn('Attempted to schedule notification for past date');
      return null;
    }

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: 'default',
        badge: 1,
      },
      // For a one-off date trigger, pass the date directly
      trigger: date,
    });

    console.log('Notification scheduled:', notificationId);
    return notificationId;
  } catch (error) {
    console.error('Error scheduling notification:', error);
    return null;
  }
}

/**
 * Schedule a daily notification at specific time
 * @param title - Notification title
 * @param body - Notification body
 * @param time - Time in HH:mm format
 * @returns Notification ID
 */
export async function scheduleDailyNotification(
  title: string,
  body: string,
  time: string
): Promise<string | null> {
  try {
    const [hours, minutes] = time.split(':').map(Number);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(hours, minutes, 0, 0);

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: 'default',
        badge: 1,
      },
      // Daily trigger: specify hour, minute and set repeats to true
      trigger: {
        hour: hours,
        minute: minutes,
        repeats: true,
      },
    });

    console.log('Daily notification scheduled:', notificationId);
    return notificationId;
  } catch (error) {
    console.error('Error scheduling daily notification:', error);
    return null;
  }
}

/**
 * Cancel a scheduled notification
 * @param notificationId - ID of notification to cancel
 */
export async function cancelNotification(notificationId: string): Promise<void> {
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
    console.log('Notification cancelled:', notificationId);
  } catch (error) {
    console.error('Error cancelling notification:', error);
  }
}

/**
 * Cancel all scheduled notifications
 */
export async function cancelAllNotifications(): Promise<void> {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    console.log('All notifications cancelled');
  } catch (error) {
    console.error('Error cancelling all notifications:', error);
  }
}

/**
 * Get all scheduled notifications
 * @returns Array of scheduled notifications
 */
export async function getScheduledNotifications(): Promise<any[]> {
  try {
    return await Notifications.getAllScheduledNotificationsAsync();
  } catch (error) {
    console.error('Error fetching scheduled notifications:', error);
    return [];
  }
}

/**
 * Mock notification for simulator testing
 * Use this when running on simulator without real notification capability
 * @param title - Notification title
 * @param body - Notification body
 */
export function mockNotification(title: string, body: string): void {
  console.log(`[MOCK NOTIFICATION] ${title}: ${body}`);
  // In a real scenario, you might show a toast or alert on simulator
}
