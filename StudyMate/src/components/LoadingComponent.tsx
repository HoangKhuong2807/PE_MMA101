/**
 * Loading Component
 * Displays a centered loading spinner
 */

import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

interface LoadingComponentProps {
  size?: 'small' | 'large';
  color?: string;
}

export const LoadingComponent: React.FC<LoadingComponentProps> = ({
  size = 'large',
  color = '#6200ee',
}) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
