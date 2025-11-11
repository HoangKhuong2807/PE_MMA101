/**
 * Add/Edit Study Session Screen
 * Form for creating and editing study sessions
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Switch,
  Platform,
  SafeAreaView,
  Modal,
  FlatList,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useAppDispatch, useAppSelector } from '../hooks';
import { addSession, updateSession, fetchSessions } from '../store/slices/sessionsSlice';
import { selectSessions, selectCourses } from '../store/selectors/sessionsSelectors';
import { formatDate } from '../utils/dateUtils';
import type { Session } from '../types';

export default function AddEditSessionScreen({ route, navigation }: any) {
  const dispatch = useAppDispatch();
  const sessions = useAppSelector(selectSessions) as any[];
  const courses = useAppSelector(selectCourses) as any[];

  const sessionId = route.params?.sessionId;
  const isEditing = !!sessionId;
  const existingSession = isEditing
    ? sessions.find((s) => s.id === sessionId)
    : null;

  // Form state
  const [selectedCourse, setSelectedCourse] = useState(
    existingSession?.courseId || (courses.length > 0 ? courses[0].id : '')
  );
  const [duration, setDuration] = useState(
    existingSession?.duration.toString() || '30'
  );
  const [selectedDate, setSelectedDate] = useState(
    existingSession ? new Date(existingSession.date) : new Date()
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);
  const [notes, setNotes] = useState(existingSession?.notes || '');
  const [completed, setCompleted] = useState(existingSession?.completed || false);
  const [planned, setPlanned] = useState(existingSession?.planned || false);
  const [reminderEnabled, setReminderEnabled] = useState(
    existingSession?.reminderEnabled || false
  );

  // Ensure courses are loaded (in case user navigated directly to this screen)
  useEffect(() => {
    if (!courses || courses.length === 0) {
      dispatch(fetchSessions() as any);
    }
  }, [courses, dispatch]);

  // When courses arrive, default selectedCourse to first course if not editing
  useEffect(() => {
    if (!isEditing && (!selectedCourse || selectedCourse === '') && courses.length > 0) {
      setSelectedCourse(courses[0].id);
    }
  }, [courses, isEditing, selectedCourse]);

  /**
   * Handle date picker change
   */
  const handleDateChange = (event: any, date: Date | undefined) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (date) {
      setSelectedDate(date);
    }
  };

  /**
   * Validate form and save session
   */
  const handleSaveSession = () => {
    if (!selectedCourse) {
      alert('Please select a course');
      return;
    }

    if (!duration || isNaN(Number(duration)) || Number(duration) <= 0) {
      alert('Please enter a valid duration (minutes)');
      return;
    }

    const courseName =
      courses.find((c) => c.id === selectedCourse)?.name || 'Unknown Course';

    const sessionData: Session = {
      id: existingSession?.id || Math.random().toString(36).substr(2, 9),
      courseId: selectedCourse,
      courseName,
      duration: Number(duration),
      date: selectedDate.toISOString(),
      notes,
      completed,
      planned,
      reminderEnabled,
      reminderTime: existingSession?.reminderTime || '09:00',
    };

    // Dispatch add or update action
    if (isEditing) {
      dispatch(updateSession(sessionData));
    } else {
      dispatch(addSession(sessionData));
    }

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Course Selection */}
        <View style={styles.section}>
          <Text style={styles.label}>📚 Select Course *</Text>
          <TouchableOpacity
            style={styles.courseButton}
            onPress={() => setShowCourseDropdown(!showCourseDropdown)}
          >
            <Text style={styles.courseButtonText}>
              {courses.find((c: any) => c.id === selectedCourse)?.name || 'Select Course'}
            </Text>
          </TouchableOpacity>

          <Modal
            transparent={true}
            visible={showCourseDropdown}
            onRequestClose={() => setShowCourseDropdown(false)}
          >
            <TouchableOpacity
              style={styles.modalOverlay}
              onPress={() => setShowCourseDropdown(false)}
            >
              <View style={styles.dropdownMenu}>
                <FlatList
                  data={courses}
                  keyExtractor={(item: any) => item.id}
                  renderItem={({ item }: { item: any }) => (
                    <TouchableOpacity
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelectedCourse(item.id);
                        setShowCourseDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{item.name}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            </TouchableOpacity>
          </Modal>
        </View>

        {/* Duration */}
        <View style={styles.section}>
          <Text style={styles.label}>⏱️ Duration (minutes) *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 45"
            keyboardType="numeric"
            value={duration}
            onChangeText={setDuration}
          />
        </View>

        {/* Date */}
        <View style={styles.section}>
          <Text style={styles.label}>📅 Date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={styles.dateButtonText}>{formatDate(selectedDate)}</Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={handleDateChange}
            />
          )}
        </View>

        {/* Notes */}
        <View style={styles.section}>
          <Text style={styles.label}>📝 Notes</Text>
          <TextInput
            style={[styles.input, styles.multilineInput]}
            placeholder="What did you study?"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
          />
        </View>

        {/* Completion Toggle */}
        <View style={styles.section}>
          <View style={styles.toggleRow}>
            <Text style={styles.label}>✅ Completed</Text>
            <Switch
              value={completed}
              onValueChange={setCompleted}
              trackColor={{ false: '#ccc', true: '#81c784' }}
              thumbColor={completed ? '#4caf50' : '#f1f1f1'}
            />
          </View>
        </View>

        {/* Planned Toggle */}
        <View style={styles.section}>
          <View style={styles.toggleRow}>
            <Text style={styles.label}>📌 Planned Session</Text>
            <Switch
              value={planned}
              onValueChange={setPlanned}
              trackColor={{ false: '#ccc', true: '#81c784' }}
              thumbColor={planned ? '#4caf50' : '#f1f1f1'}
            />
          </View>
        </View>

        {/* Reminder Toggle */}
        {planned && (
          <View style={styles.section}>
            <View style={styles.toggleRow}>
              <Text style={styles.label}>🔔 Enable Reminder</Text>
              <Switch
                value={reminderEnabled}
                onValueChange={setReminderEnabled}
                trackColor={{ false: '#ccc', true: '#81c784' }}
                thumbColor={reminderEnabled ? '#4caf50' : '#f1f1f1'}
              />
            </View>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSaveSession}
          >
            <Text style={styles.saveButtonText}>Save Session</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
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
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
  },
  multilineInput: {
    textAlignVertical: 'top',
    paddingTop: 10,
  },
  courseButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: 'center',
  },
  courseButtonText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-start',
  },
  dropdownMenu: {
    backgroundColor: '#fff',
    maxHeight: 250,
    marginTop: 200,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  dropdownItem: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#333',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  dateButtonText: {
    fontSize: 14,
    color: '#333',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 30,
    marginBottom: 20,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#6200ee',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
});
