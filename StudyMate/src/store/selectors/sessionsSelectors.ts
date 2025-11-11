/**
 * Redux Selectors for Sessions
 * Memoized selectors for efficient derived state computation
 */

import { createSelector } from '@reduxjs/toolkit';
import { getWeekRange, getWeekDates } from '../../utils/dateUtils';
import type { Session } from '../../types';

/**
 * Root selector - get sessions state
 */
const selectSessionsState = (state: any) => state.sessions;

/**
 * Basic selectors
 */
export const selectSessions = createSelector(
  [selectSessionsState],
  (state) => state.sessions || []
);

export const selectCourses = createSelector(
  [selectSessionsState],
  (state) => state.courses || []
);

export const selectLoading = createSelector(
  [selectSessionsState],
  (state) => state.loading
);

export const selectError = createSelector(
  [selectSessionsState],
  (state) => state.error
);

export const selectReminders = createSelector(
  [selectSessionsState],
  (state) => state.reminders || {}
);

/**
 * Get this week's sessions
 */
export const selectThisWeekSessions = createSelector(
  [selectSessions],
  (sessions: Session[]) => {
    const { startDate, endDate } = getWeekRange();
    return sessions.filter((session) => {
      const sessionDate = new Date(session.date);
      return sessionDate >= startDate && sessionDate <= endDate;
    });
  }
);

/**
 * Calculate total study minutes this week
 */
export const selectWeeklyTotalMinutes = createSelector(
  [selectThisWeekSessions],
  (weekSessions: Session[]) => {
    return weekSessions.reduce((total, session) => total + session.duration, 0);
  }
);

/**
 * Calculate total study hours this week (formatted)
 */
export const selectWeeklyTotalHours = createSelector(
  [selectWeeklyTotalMinutes],
  (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return { hours, minutes: mins, total: minutes };
  }
);

/**
 * Get most active course this week (by minutes)
 */
export const selectMostActiveCourse = createSelector(
  [selectThisWeekSessions],
  (weekSessions: Session[]) => {
    if (weekSessions.length === 0) return null;

    const courseMap: Record<string, { name: string; minutes: number }> = {};

    weekSessions.forEach((session) => {
      if (!courseMap[session.courseId]) {
        courseMap[session.courseId] = { name: session.courseName, minutes: 0 };
      }
      courseMap[session.courseId].minutes += session.duration;
    });

    const mostActive = Object.values(courseMap).reduce(
      (max, current) => (current.minutes > max.minutes ? current : max),
      { name: '', minutes: 0 }
    );

    return mostActive.minutes > 0 ? mostActive : null;
  }
);

/**
 * Calculate completion percentage (completed sessions / total sessions)
 */
export const selectCompletionPercentage = createSelector(
  [selectThisWeekSessions],
  (weekSessions: Session[]) => {
    if (weekSessions.length === 0) return 0;

    const completedCount = weekSessions.filter((s) => s.completed).length;
    return Math.round((completedCount / weekSessions.length) * 100);
  }
);

/**
 * Calculate average daily time spent this week
 */
export const selectAverageDailyTime = createSelector(
  [selectThisWeekSessions],
  (weekSessions: Session[]) => {
    if (weekSessions.length === 0) return 0;

    const totalMinutes = weekSessions.reduce((sum, s) => sum + s.duration, 0);
    const daysWithActivity = new Set(weekSessions.map((s) => s.date.split('T')[0])).size;

    return daysWithActivity > 0 ? Math.round(totalMinutes / daysWithActivity) : 0;
  }
);

/**
 * Get minutes studied per day for this week
 */
export const selectMinutesPerDayThisWeek = createSelector(
  [selectThisWeekSessions],
  (weekSessions: Session[]) => {
    const weekDates = getWeekDates();
    const minutesMap: Record<string, number> = {};

    weekDates.forEach((date) => {
      const dateStr = date.toISOString().split('T')[0];
      minutesMap[dateStr] = 0;
    });

    weekSessions.forEach((session) => {
      const dateStr = session.date.split('T')[0];
      if (dateStr in minutesMap) {
        minutesMap[dateStr] += session.duration;
      }
    });

    return Object.entries(minutesMap).map(([date, minutes]) => ({
      date,
      minutes,
      day: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
    })) as Array<{date: string; minutes: number; day: string}>;
  }
);

/**
 * Get completion percentage by course
 */
export const selectCompletionByCourse = createSelector(
  [selectSessions],
  (sessions: Session[]) => {
    const courseMap: Record<string, { name: string; total: number; completed: number }> = {};

    sessions.forEach((session) => {
      if (!courseMap[session.courseId]) {
        courseMap[session.courseId] = { name: session.courseName, total: 0, completed: 0 };
      }
      courseMap[session.courseId].total += 1;
      if (session.completed) {
        courseMap[session.courseId].completed += 1;
      }
    });

    return Object.values(courseMap).map((course) => ({
      courseName: course.name,
      percentage:
        course.total > 0 ? Math.round((course.completed / course.total) * 100) : 0,
    })) as Array<{courseName: string; percentage: number}>;
  }
);

/**
 * Get upcoming planned sessions
 */
export const selectUpcomingPlannedSessions = createSelector(
  [selectSessions],
  (sessions: Session[]) => {
    const now = new Date();
    return sessions
      .filter((s) => new Date(s.date) > now && (s.planned || new Date(s.date) > now))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }
);

/**
 * Get AI recommendations
 * Prioritizes: low completion %, long gaps since last session, upcoming deadlines
 */
export const selectAIRecommendations = createSelector(
  [selectSessions, selectCompletionByCourse],
  (sessions: Session[], completionByCourse) => {
    const recommendations: Array<{courseName: string; reason: string; priority: 'high' | 'medium' | 'low'}> = [];

    // Recommend courses with low completion percentage
    const lowCompletionCourses = (completionByCourse as Array<{courseName: string; percentage: number}>)
      .filter((c) => c.percentage < 50)
      .sort((a, b) => a.percentage - b.percentage);

    lowCompletionCourses.slice(0, 2).forEach((course) => {
      recommendations.push({
        courseName: course.courseName,
        reason: `Completion rate is low (${course.percentage}%). Focus on completing more lessons.`,
        priority: 'high',
      });
    });

    // Recommend sessions with long gaps
    const courseDates: Record<string, Date[]> = {};
    sessions.forEach((s) => {
      if (!courseDates[s.courseId]) {
        courseDates[s.courseId] = [];
      }
      courseDates[s.courseId].push(new Date(s.date));
    });

    Object.entries(courseDates).forEach(([courseId, dates]) => {
      if (dates.length > 0) {
        const lastSession = new Date(Math.max(...dates.map((d) => d.getTime())));
        const daysSinceLast = Math.floor((Date.now() - lastSession.getTime()) / (1000 * 60 * 60 * 24));

        if (daysSinceLast > 3) {
          const courseName =
            sessions.find((s) => s.courseId === courseId)?.courseName || 'Unknown';
          recommendations.push({
            courseName,
            reason: `It's been ${daysSinceLast} days since your last session. Time to review!`,
            priority: daysSinceLast > 7 ? 'high' : 'medium',
          });
        }
      }
    });

    return recommendations;
  }
);

/**
 * Get completed sessions
 */
export const selectCompletedSessions = createSelector(
  [selectSessions],
  (sessions: Session[]) => sessions.filter((s) => s.completed)
);

/**
 * Get active/incomplete sessions
 */
export const selectActiveSessions = createSelector(
  [selectSessions],
  (sessions: Session[]) => sessions.filter((s) => !s.completed)
);
