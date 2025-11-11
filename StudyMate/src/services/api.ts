/**
 * API Service for Study Mate
 * Handles all API calls and data fetching
 */

import { Course, Session } from '../types';
import Constants from 'expo-constants';

// Read API base URL from Expo config (app.json/app.config.js) extra or fallback
const API_BASE_URL =
  (Constants.expoConfig && (Constants.expoConfig.extra as any)?.API_BASE_URL) ||
  process.env.API_BASE_URL ||
  'https://687319aac75558e273535336.mockapi.io/api';
const COURSES_ENDPOINT = `${API_BASE_URL}/courses`;
const SESSIONS_ENDPOINT = `${API_BASE_URL}/sessions`;

/**
 * Sample data fallback when API is unavailable
 */
const SAMPLE_COURSES: Course[] = [
  { id: '1', name: 'React Native', icon: '📱' },
  { id: '2', name: 'TypeScript', icon: '📘' },
  { id: '3', name: 'Redux', icon: '⚙️' },
  { id: '4', name: 'Firebase', icon: '🔥' },
  { id: '5', name: 'Web Development', icon: '🌐' },
];

const SAMPLE_SESSIONS: Session[] = [
  {
    id: '1',
    courseId: '1',
    courseName: 'React Native',
    duration: 45,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Learned about Hooks and State Management',
    completed: true,
  },
  {
    id: '2',
    courseId: '2',
    courseName: 'TypeScript',
    duration: 60,
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Advanced type definitions',
    completed: false,
  },
  {
    id: '3',
    courseId: '3',
    courseName: 'Redux',
    duration: 30,
    date: new Date().toISOString(),
    notes: 'Redux Toolkit basics',
    completed: true,
  },
  {
    id: '4',
    courseId: '1',
    courseName: 'React Native',
    duration: 50,
    date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Navigation patterns',
    completed: false,
    planned: true,
  },
];

/**
 * Fetch courses from API
 * Falls back to sample data if API fails
 */
export async function fetchCourses(): Promise<Course[]> {
  try {
    const response = await fetch(COURSES_ENDPOINT, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.warn(`API returned status ${response.status}, using sample data`);
      return SAMPLE_COURSES;
    }

    const data = await response.json();
    
    // Transform API data to Course format if needed
    if (Array.isArray(data)) {
      return data.map((item: any) => ({
        id: item.id?.toString() || Math.random().toString(),
        name:
          item.name || item.courseName || item.course_name || item.title || 'Unknown Course',
        icon: item.icon || item.courseIcon || item.course_icon || '📚',
      }));
    }

    return SAMPLE_COURSES;
  } catch (error) {
    console.error('Error fetching courses:', error);
    return SAMPLE_COURSES;
  }
}

/**
 * Get sample sessions for initial load
 * In a real app, these would come from a backend
 */
export function getSampleSessions(): Session[] {
  return SAMPLE_SESSIONS;
}

/**
 * Simulate API call delay
 */
async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Mock function to save session to backend
 * In production, this would POST to API
 */
export async function saveSessionToAPI(session: Session): Promise<Session> {
  await delay(500);
  return session;
}

/**
 * Mock function to delete session from backend
 */
export async function deleteSessionFromAPI(sessionId: string): Promise<void> {
  await delay(300);
}

/**
 * Mock function to fetch sessions from API
 * Currently returns sample data
 */
export async function fetchSessions(): Promise<Session[]> {
  try {
    const response = await fetch(SESSIONS_ENDPOINT, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.warn(`Sessions API returned status ${response.status}, attempting to derive sessions from courses endpoint`);

      // Try to derive sessions from the courses endpoint if sessions route is missing
      try {
        const coursesResp = await fetch(COURSES_ENDPOINT, { method: 'GET' });
        if (coursesResp.ok) {
          const coursesData = await coursesResp.json();
          if (Array.isArray(coursesData)) {
            const derived = coursesData
              .filter((it: any) => it && (it.duration || it.date))
              .map((item: any) => ({
                id: item.id?.toString() || Math.random().toString(),
                courseId: item.courseId?.toString() || item.course_id?.toString() || item.id?.toString() || '0',
                courseName: item.courseName || item.course_name || item.course || item.courseName || 'Unknown Course',
                duration: Number(item.duration) || 0,
                date: item.date ? new Date(item.date).toISOString() : new Date().toISOString(),
                notes: item.notes || '',
                completed: Boolean(item.completed) || Boolean(item.completion) || false,
                planned: Boolean(item.planned),
                reminderEnabled: Boolean(item.reminderEnabled),
                reminderTime: item.reminderTime || item.reminder_time || '09:00',
              }));

            if (derived.length > 0) return derived as Session[];
          }
        }
      } catch (err) {
        console.warn('Error deriving sessions from courses endpoint:', err);
      }

      return SAMPLE_SESSIONS;
    }

    const data = await response.json();
    if (Array.isArray(data)) {
      // Map API data to Session shape
      return data.map((item: any) => ({
        id: item.id?.toString() || Math.random().toString(),
        courseId: item.courseId?.toString() || item.course_id?.toString() || '0',
        courseName: item.courseName || item.course_name || item.course || 'Unknown Course',
        duration: Number(item.duration) || 0,
        date: item.date ? new Date(item.date).toISOString() : new Date().toISOString(),
        notes: item.notes || '',
        completed: Boolean(item.completed),
        planned: Boolean(item.planned),
        reminderEnabled: Boolean(item.reminderEnabled),
        reminderTime: item.reminderTime || item.reminder_time || '09:00',
      }));
    }

    return SAMPLE_SESSIONS;
  } catch (error) {
    console.error('Error fetching sessions:', error);
    return SAMPLE_SESSIONS;
  }
}
