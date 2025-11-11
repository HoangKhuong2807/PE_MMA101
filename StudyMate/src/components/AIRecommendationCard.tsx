/**
 * AI Recommendation Card Component
 * Displays study recommendations
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import type { AIRecommendation } from '../types';

interface AIRecommendationCardProps {
  recommendations: AIRecommendation[];
}

export const AIRecommendationCard: React.FC<AIRecommendationCardProps> = ({
  recommendations,
}) => {
  if (recommendations.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>📚 Great job! No urgent recommendations.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🤖 AI Recommendations</Text>
      {recommendations.slice(0, 2).map((rec, index) => (
  <React.Fragment {...({ key: index } as any)}>
          <View
            style={[
              styles.recommendationBox,
              rec.priority === 'high'
                ? styles.highPriority
                : rec.priority === 'medium'
                ? styles.mediumPriority
                : styles.lowPriority,
            ]}
          >
            <View style={styles.headerRow}>
              <Text style={styles.courseName}>{rec.courseName}</Text>
              <Text style={styles.priorityBadge}>
                {rec.priority === 'high' ? '🔴' : rec.priority === 'medium' ? '🟡' : '🟢'}
              </Text>
            </View>
            <Text style={styles.reason}>{rec.reason}</Text>
          </View>
        </React.Fragment>
      ))}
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
  emptyContainer: {
    backgroundColor: '#e8f5e9',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 12,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#2e7d32',
    fontWeight: '500',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    color: '#333',
  },
  recommendationBox: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
  },
  highPriority: {
    borderLeftColor: '#d32f2f',
  },
  mediumPriority: {
    borderLeftColor: '#f57c00',
  },
  lowPriority: {
    borderLeftColor: '#388e3c',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  courseName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  priorityBadge: {
    fontSize: 14,
  },
  reason: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
});
