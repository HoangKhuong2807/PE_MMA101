/**
 * Redux Slice for Sessions
 * Manages session state, CRUD operations, and reminders
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Session, ReminderNotification, SessionState } from '../../types';
import { fetchCourses, fetchSessions as fetchSessionsAPI } from '../../services/api';

// Async thunks
/**
 * Async thunk to fetch sessions from API
 */
export const fetchSessions = createAsyncThunk(
  'sessions/fetchSessions',
  async (_, { rejectWithValue }) => {
    try {
      const courses = await fetchCourses();
      // Try to fetch sessions from API
      const sessions = await fetchSessionsAPI();
      return { sessions, courses };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState: SessionState = {
  sessions: [],
  courses: [],
  loading: false,
  error: null,
  lastFetch: null,
  reminders: {},
};

const sessionsSlice = createSlice({
  name: 'sessions',
  initialState,
  reducers: {
    /**
     * Add a new study session
     */
    addSession: (state, action: PayloadAction<Session>) => {
      state.sessions.push(action.payload);
    },

    /**
     * Update an existing study session
     */
    updateSession: (state, action: PayloadAction<Session>) => {
      const index = state.sessions.findIndex((s) => s.id === action.payload.id);
      if (index !== -1) {
        state.sessions[index] = action.payload;
      }
    },

    /**
     * Delete a study session
     */
    deleteSession: (state, action: PayloadAction<string>) => {
      state.sessions = state.sessions.filter((s) => s.id !== action.payload);
    },

    /**
     * Toggle reminder for a session
     */
    toggleReminder: (state, action: PayloadAction<{ sessionId: string; enabled: boolean }>) => {
      const { sessionId, enabled } = action.payload;
      const session = state.sessions.find((s) => s.id === sessionId);
      if (session) {
        session.reminderEnabled = enabled;
      }
    },

    /**
     * Set reminder time for a session
     */
    setReminderTime: (
      state,
      action: PayloadAction<{ sessionId: string; time: string }>
    ) => {
      const { sessionId, time } = action.payload;
      const session = state.sessions.find((s) => s.id === sessionId);
      if (session) {
        session.reminderTime = time;
      }
    },

    /**
     * Set reminder as scheduled (notification ID saved)
     */
    setReminderScheduled: (
      state,
      action: PayloadAction<{ sessionId: string; notificationId: string }>
    ) => {
      const { sessionId, notificationId } = action.payload;
      state.reminders[sessionId] = {
        sessionId,
        enabled: true,
        time: state.sessions.find((s) => s.id === sessionId)?.reminderTime || '09:00',
        notificationId,
      };
    },

    /**
     * Save reminder notification mapping
     */
    saveReminderNotification: (
      state,
      action: PayloadAction<ReminderNotification>
    ) => {
      state.reminders[action.payload.sessionId] = action.payload;
    },

    /**
     * Set loading state
     */
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    /**
     * Set error state
     */
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    /**
     * Initialize sessions from localStorage
     */
    initializeSessions: (state, action: PayloadAction<Session[]>) => {
      state.sessions = action.payload;
    },

    /**
     * Initialize courses
     */
    initializeCourses: (state, action: PayloadAction<any[]>) => {
      state.courses = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      // Handle fetchSessions pending
      .addCase(fetchSessions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle fetchSessions fulfilled
      .addCase(fetchSessions.fulfilled, (state, action) => {
        state.loading = false;
        state.sessions = action.payload.sessions;
        state.courses = action.payload.courses;
        state.lastFetch = Date.now();
      })
      // Handle fetchSessions rejected
      .addCase(fetchSessions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  addSession,
  updateSession,
  deleteSession,
  toggleReminder,
  setReminderTime,
  setReminderScheduled,
  saveReminderNotification,
  setLoading,
  setError,
  initializeSessions,
  initializeCourses,
} = sessionsSlice.actions;

export default sessionsSlice.reducer;
