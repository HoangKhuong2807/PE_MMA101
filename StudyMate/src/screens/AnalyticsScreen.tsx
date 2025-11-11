// @ts-nocheck
/**
 * Analytics Screen
 * Displays study statistics with charts and progress
 */

import React from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { useAppSelector } from '../hooks';
import {
  selectMinutesPerDayThisWeek,
  selectCompletionByCourse,
  selectWeeklyTotalHours,
  selectMostActiveCourse,
  selectCompletionPercentage,
} from '../store/selectors/sessionsSelectors';

const screenWidth = Dimensions.get('window').width;

export default function AnalyticsScreen() {
  const minutesPerDay = useAppSelector(selectMinutesPerDayThisWeek);
  const completionByCourse = useAppSelector(selectCompletionByCourse);
  const weeklyHours = useAppSelector(selectWeeklyTotalHours);
  const mostActiveCourse = useAppSelector(selectMostActiveCourse);
  const completionPercentage = useAppSelector(selectCompletionPercentage);

  /**
   * Prepare chart data for minutes per day
   */
  const chartData = {
    labels: minutesPerDay.map((d) => d.day),
    datasets: [
      {
        data: minutesPerDay.map((d) => d.minutes),
      },
    ],
  };

  /**
   * Prepare bar chart data for completion by course
   */
  const completionChartData = {
    labels: completionByCourse.slice(0, 5).map((c) => c.courseName.substring(0, 10)),
    datasets: [
      {
        data: completionByCourse.slice(0, 5).map((c) => c.percentage),
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    color: () => '#6200ee',
    strokeWidth: 2,
    barPercentage: 0.5,
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>📈 Analytics</Text>
            <Text style={styles.headerSubtitle}>Track your study progress</Text>
          </View>

          {/* Overview Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Weekly Total</Text>
              <Text style={styles.statValue}>
                {weeklyHours.hours}h {weeklyHours.minutes}m
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Completion %</Text>
              <Text style={styles.statValue}>{completionPercentage}%</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Top Course</Text>
              <Text style={styles.statValueSmall}>
                {mostActiveCourse?.name || 'N/A'}
              </Text>
            </View>
          </View>

          {/* Minutes per Day Chart */}
          <View style={styles.chartSection}>
            <Text style={styles.chartTitle}>⏱️ Daily Study Time (This Week)</Text>
            {minutesPerDay.length > 0 ? (
              <LineChart
                data={chartData}
                width={screenWidth - 32}
                height={220}
                chartConfig={chartConfig}
                bezier
                style={styles.chart}
              />
            ) : (
              <Text style={styles.emptyChartText}>No data available</Text>
            )}
          </View>

          {/* Completion by Course */}
          <View style={styles.chartSection}>
            <Text style={styles.chartTitle}>📊 Completion by Course</Text>
            {completionByCourse.length > 0 ? (
              <>
                <BarChart
                  data={completionChartData}
                  width={screenWidth - 32}
                  height={220}
                  chartConfig={chartConfig}
                  style={styles.chart}
                  yAxisLabel=""
                  yAxisSuffix="%"
                />
                <View style={styles.legendContainer}>
                  {completionByCourse.slice(0, 5).map((course, index) => (
                    <View key={index} style={styles.legendItem}>
                      <View
                        style={[
                          styles.legendColor,
                          {
                            backgroundColor: `hsla(${index * 60}, 80%, 50%, 0.8)`,
                          },
                        ]}
                      />
                      <Text style={styles.legendLabel}>
                        {course.courseName}: {course.percentage}%
                      </Text>
                    </View>
                  ))}
                </View>
              </>
            ) : (
              <Text style={styles.emptyChartText}>No course data available</Text>
            )}
          </View>

          {/* Detailed Course Stats */}
          <View style={styles.courseListSection}>
            <Text style={styles.chartTitle}>🎯 Course Completion Details</Text>
            {completionByCourse.length > 0 ? (
              completionByCourse.map((course, index) => (
                <View key={index} style={styles.courseItem}>
                  <View style={styles.courseHeader}>
                    <Text style={styles.courseName}>{course.courseName}</Text>
                    <Text style={styles.coursePercentage}>{course.percentage}%</Text>
                  </View>
                  <View style={styles.progressBar}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${course.percentage}%` },
                      ]}
                    />
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.emptyChartText}>No course data available</Text>
            )}
          </View>

          {/* Tips */}
          <View style={styles.tipsSection}>
            <Text style={styles.tipTitle}>💡 Tips for better analytics:</Text>
            <Text style={styles.tipItem}>
              • Complete sessions to improve your completion percentage
            </Text>
            <Text style={styles.tipItem}>
              • Track all study activities to get accurate data
            </Text>
            <Text style={styles.tipItem}>
              • Review analytics weekly to identify patterns
            </Text>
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 8,
  },
  statItem: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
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
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  statValueSmall: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
  },
  chartSection: {
    marginBottom: 24,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  chart: {
    marginLeft: -16,
    borderRadius: 8,
  },
  emptyChartText: {
    textAlign: 'center',
    color: '#999',
    paddingVertical: 40,
  },
  legendContainer: {
    marginTop: 12,
    gap: 6,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  legendLabel: {
    fontSize: 12,
    color: '#666',
  },
  courseListSection: {
    marginBottom: 24,
  },
  courseItem: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  courseName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  coursePercentage: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6200ee',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6200ee',
    borderRadius: 4,
  },
  tipsSection: {
    backgroundColor: '#fff3e0',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#ff9800',
    marginBottom: 20,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e65100',
    marginBottom: 8,
  },
  tipItem: {
    fontSize: 13,
    color: '#d84315',
    marginBottom: 4,
    lineHeight: 18,
  },
});
