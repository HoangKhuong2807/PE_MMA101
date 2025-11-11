/**
 * Session Item Component
 * Displays individual study session in a list
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { formatDate } from '../utils/dateUtils';
import type { Session } from '../types';

interface SessionItemProps {
  session: Session;
  onPress: (session: Session) => void;
}

export const SessionItem: React.FC<SessionItemProps> = ({ session, onPress }) => {
  const completionIcon = session.completed ? '✅' : '⏳';

  return (
    <TouchableOpacity
      style={[styles.container, session.completed && styles.completed]}
      onPress={() => onPress(session)}
    >
      <View style={styles.leftContent}>
        <View style={styles.headerRow}>
          <Text style={styles.courseName}>{session.courseName}</Text>
          <Text style={styles.status}>{completionIcon}</Text>
        </View>
        <Text style={styles.duration}>⏱️ {session.duration} minutes</Text>
        <Text style={styles.date}>{formatDate(session.date)}</Text>
        {session.notes && <Text style={styles.notes}>{session.notes}</Text>}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#6200ee',
  },
  completed: {
    opacity: 0.7,
  },
  leftContent: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  status: {
    fontSize: 16,
  },
  duration: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  notes: {
    fontSize: 13,
    color: '#555',
    fontStyle: 'italic',
    marginTop: 4,
  },
});
