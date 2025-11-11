/**
 * Home/Dashboard Screen
 * Displays weekly summary and active study sessions
 */

import React, { useEffect } from 'react';
import {
  View,
  ScrollView,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks';
import {
  selectThisWeekSessions,
  selectWeeklyTotalHours,
  selectMostActiveCourse,
  selectCompletionPercentage,
  selectAverageDailyTime,
  selectAIRecommendations,
  selectLoading,
  selectError,
} from '../store/selectors/sessionsSelectors';
import {
  fetchSessions,
  addSession,
  updateSession,
} from '../store/slices/sessionsSlice';
import {
  LoadingComponent,
  ErrorComponent,
  SummaryCard,
  SessionItem,
  AIRecommendationCard,
} from '../components';

export default function HomeScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  
  // Select data from Redux store
  const weekSessions = useAppSelector(selectThisWeekSessions);
  const weeklyHours = useAppSelector(selectWeeklyTotalHours);
  const mostActiveCourse = useAppSelector(selectMostActiveCourse);
  const completionPercentage = useAppSelector(selectCompletionPercentage);
  const averageDailyTime = useAppSelector(selectAverageDailyTime);
  const recommendations = useAppSelector(selectAIRecommendations);
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);

  const [refreshing, setRefreshing] = React.useState(false);

  // Load sessions on component mount
  useEffect(() => {
    dispatch(fetchSessions() as any);
  }, [dispatch]);

  /**
   * Handle pull-to-refresh
   */
  const handleRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchSessions() as any);
    setRefreshing(false);
  };

  /**
   * Navigate to add session screen
   */
  const handleAddSession = () => {
    navigation.navigate('AddEditSession');
  };

  /**
   * Navigate to edit session screen
   */
  const handleEditSession = (session: any) => {
    navigation.navigate('AddEditSession', { sessionId: session.id });
  };

  /**
   * Render session list item
   */
  const renderSessionItem = ({ item }: any) => (
    <SessionItem session={item} onPress={handleEditSession} />
  );

  // Show loading state
  if (loading && weekSessions.length === 0) {
    return <LoadingComponent />;
  }

  // Show error state
  if (error && weekSessions.length === 0) {
    return (
      <ErrorComponent
        message={error}
        onRetry={() => dispatch(fetchSessions() as any)}
      />
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      {/* Summary Card */}
      <SummaryCard
        totalHours={weeklyHours.hours}
        totalMinutes={weeklyHours.total}
        mostActiveCourse={mostActiveCourse?.name || null}
        completionPercentage={completionPercentage}
        averageDailyTime={averageDailyTime}
      />

      {/* AI Recommendations */}
      <AIRecommendationCard recommendations={recommendations} />

      {/* Add Session Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAddSession}
      >
        <Text style={styles.addButtonText}>+ Add Study Session</Text>
      </TouchableOpacity>

      {/* Sessions List */}
      <View style={styles.sessionsSection}>
        <Text style={styles.sectionTitle}>📚 This Week's Sessions</Text>
        {weekSessions.length > 0 ? (
          <FlatList
            data={weekSessions}
            renderItem={renderSessionItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No sessions this week yet.</Text>
            <Text style={styles.emptyStateSubText}>
              Add your first study session to get started!
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  sessionsSection: {
    paddingVertical: 12,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 16,
    marginBottom: 12,
    color: '#333',
  },
  addButton: {
    backgroundColor: '#6200ee',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 16,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  emptyStateSubText: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
});
