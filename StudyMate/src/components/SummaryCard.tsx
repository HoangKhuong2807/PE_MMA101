/**
 * Summary Card Component
 * Displays weekly study statistics
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

interface SummaryCardProps {
  totalHours: number;
  totalMinutes: number;
  mostActiveCourse: string | null;
  completionPercentage: number;
  averageDailyTime: number;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  totalHours,
  totalMinutes,
  mostActiveCourse,
  completionPercentage,
  averageDailyTime,
}) => {
  const displayMinutes = totalMinutes % 60;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 This Week's Summary</Text>

      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Total Study Time</Text>
          <Text style={styles.statValue}>
            {totalHours}h {displayMinutes}m
          </Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Avg Daily Time</Text>
          <Text style={styles.statValue}>{averageDailyTime}m</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Completion</Text>
          <Text style={styles.statValue}>{completionPercentage}%</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Most Active</Text>
          <Text style={styles.statValue}>
            {mostActiveCourse ? mostActiveCourse.substring(0, 15) : 'N/A'}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    color: '#333',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statBox: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#6200ee',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
});
