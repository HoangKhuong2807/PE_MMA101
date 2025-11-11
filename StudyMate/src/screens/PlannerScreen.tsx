/**
 * Planner Screen with Daily Reminders
 * Shows upcoming planned sessions and allows reminder configuration
 */

import React, { useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Switch,
  SafeAreaView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch, useAppSelector } from '../hooks';
import { selectUpcomingPlannedSessions, selectSessions } from '../store/selectors/sessionsSelectors';
import { toggleReminder, setReminderTime } from '../store/slices/sessionsSlice';
import { scheduleDailyNotification, cancelNotification } from '../services/notificationService';
import { formatDateTime } from '../utils/dateUtils';

export default function PlannerScreen() {
  const dispatch = useAppDispatch();
  const upcomingSessions = useAppSelector(selectUpcomingPlannedSessions);
  const allSessions = useAppSelector(selectSessions);
  const [reminderSettings, setReminderSettings] = React.useState<
    Record<string, { enabled: boolean; time: string; notificationId?: string }>
  >({});

  // Load reminder settings from AsyncStorage
  useEffect(() => {
    loadReminderSettings();
  }, []);

  /**
   * Load reminder settings from AsyncStorage
   */
  const loadReminderSettings = async () => {
    try {
      const saved = await AsyncStorage.getItem('reminderSettings');
      if (saved) {
        setReminderSettings(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading reminder settings:', error);
    }
  };

  /**
   * Save reminder settings to AsyncStorage
   */
  const saveReminderSettings = async (
    settings: Record<string, { enabled: boolean; time: string; notificationId?: string }>
  ) => {
    try {
      await AsyncStorage.setItem('reminderSettings', JSON.stringify(settings));
      setReminderSettings(settings);
    } catch (error) {
      console.error('Error saving reminder settings:', error);
    }
  };

  /**
   * Toggle reminder for a session
   */
  const handleToggleReminder = async (sessionId: string, enabled: boolean) => {
    const session = allSessions.find((s) => s.id === sessionId);
    if (!session) return;

    try {
      if (enabled) {
        // Schedule notification
        const reminderTime = reminderSettings[sessionId]?.time || '09:00';
        const notificationId = await scheduleDailyNotification(
          `Study Reminder: ${session.courseName}`,
          `Time to review ${session.courseName}! ${session.notes}`,
          reminderTime
        );

        if (notificationId) {
          const newSettings = {
            ...reminderSettings,
            [sessionId]: { enabled: true, time: reminderTime, notificationId },
          };
          await saveReminderSettings(newSettings);
          dispatch(toggleReminder({ sessionId, enabled: true }));
          Alert.alert('Success', 'Reminder scheduled successfully!');
        }
      } else {
        // Cancel notification
  const notificationId = reminderSettings[sessionId]?.notificationId;
        if (notificationId) {
          await cancelNotification(notificationId);
        }

        const newSettings = { ...reminderSettings };
        delete newSettings[sessionId];
        await saveReminderSettings(newSettings);
        dispatch(toggleReminder({ sessionId, enabled: false }));
        Alert.alert('Success', 'Reminder cancelled');
      }
    } catch (error) {
      console.error('Error toggling reminder:', error);
      Alert.alert('Error', 'Failed to update reminder');
    }
  };

  /**
   * Render session item with reminder toggle
   */
  const renderPlannedSession = ({ item }: any) => (
    <View style={styles.sessionCard}>
      <View style={styles.sessionHeader}>
        <View>
          <Text style={styles.courseName}>{item.courseName}</Text>
          <Text style={styles.sessionTime}>{formatDateTime(item.date)}</Text>
          <Text style={styles.duration}>⏱️ {item.duration} minutes</Text>
        </View>
        <View style={styles.reminderToggle}>
          <Switch
            value={reminderSettings[item.id]?.enabled || false}
            onValueChange={(enabled) => handleToggleReminder(item.id, enabled)}
            trackColor={{ false: '#ccc', true: '#81c784' }}
            thumbColor={reminderSettings[item.id]?.enabled ? '#4caf50' : '#f1f1f1'}
          />
          <Text style={styles.reminderLabel}>
            {reminderSettings[item.id]?.enabled ? 'On' : 'Off'}
          </Text>
        </View>
      </View>

      {item.notes && (
        <Text style={styles.notes}>{item.notes}</Text>
      )}

      {reminderSettings[item.id]?.enabled && (
        <Text style={styles.reminderTime}>
          🔔 Notification at {reminderSettings[item.id]?.time || '09:00'}
        </Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>📅 Study Planner</Text>
            <Text style={styles.headerSubtitle}>
              Manage your upcoming study sessions and reminders
            </Text>
          </View>

          {/* Upcoming Sessions */}
          {upcomingSessions.length > 0 ? (
            <View>
              <Text style={styles.sectionTitle}>
                Upcoming Sessions ({upcomingSessions.length})
              </Text>
              <FlatList
                data={upcomingSessions}
                renderItem={renderPlannedSession}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>📭</Text>
              <Text style={styles.emptyStateText}>No upcoming sessions</Text>
              <Text style={styles.emptyStateSubText}>
                Create a planned study session to see it here
              </Text>
            </View>
          )}

          {/* Tips Section */}
          <View style={styles.tipsSection}>
            <Text style={styles.tipTitle}>💡 Tips for effective reminders:</Text>
            <Text style={styles.tipItem}>• Set reminders 30 minutes before your study time</Text>
            <Text style={styles.tipItem}>• Review the topic before starting the session</Text>
            <Text style={styles.tipItem}>• Keep study sessions focused and distraction-free</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#999',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  sessionCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#6200ee',
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  sessionTime: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  duration: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  reminderToggle: {
    alignItems: 'center',
    gap: 4,
  },
  reminderLabel: {
    fontSize: 12,
    color: '#666',
  },
  reminderTime: {
    fontSize: 12,
    color: '#6200ee',
    fontWeight: '500',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  notes: {
    fontSize: 13,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  emptyStateSubText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  tipsSection: {
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    padding: 12,
    marginTop: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3',
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1976d2',
    marginBottom: 8,
  },
  tipItem: {
    fontSize: 13,
    color: '#1565c0',
    marginBottom: 4,
    lineHeight: 18,
  },
});
