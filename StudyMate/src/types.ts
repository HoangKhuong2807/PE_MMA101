// Type definitions for Study Mate app

export interface Course {
  id: string;
  name: string;
  icon?: string;
}

export interface Session {
  id: string;
  courseId: string;
  courseName: string;
  duration: number; // in minutes
  date: string; // ISO 8601 format
  notes: string;
  completed: boolean;
  planned?: boolean;
  reminderEnabled?: boolean;
  reminderTime?: string; // HH:mm format
}

export interface ReminderNotification {
  sessionId: string;
  enabled: boolean;
  time: string; // HH:mm format
  notificationId?: string;
}

export interface Analytics {
  totalMinutesThisWeek: number;
  completionPercentage: number;
  averageDailyTime: number;
  minutesPerDay: { date: string; minutes: number }[];
  completionByCourse: { courseName: string; percentage: number }[];
}

export interface AIRecommendation {
  sessionId?: string;
  courseName: string;
  reason: string;
  priority: 'high' | 'medium' | 'low';
}

export interface SessionState {
  sessions: Session[];
  courses: Course[];
  loading: boolean;
  error: string | null;
  lastFetch: number | null;
  reminders: Record<string, ReminderNotification>;
}
