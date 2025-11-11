/**
 * Date utility functions
 * Helper functions for date calculations and formatting
 */

/**
 * Get the start and end date of the current week (Monday to Sunday)
 * @returns { startDate: Date, endDate: Date }
 */
export function getWeekRange(): { startDate: Date; endDate: Date } {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  
  // Calculate days to subtract to get Monday
  const daysToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  
  const startDate = new Date(now);
  startDate.setDate(now.getDate() - daysToMonday);
  startDate.setHours(0, 0, 0, 0);
  
  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);
  endDate.setHours(23, 59, 59, 999);
  
  return { startDate, endDate };
}

/**
 * Check if a date is within the current week
 * @param date - Date to check
 * @returns true if date is within current week
 */
export function isDateInCurrentWeek(date: Date | string): boolean {
  const checkDate = typeof date === 'string' ? new Date(date) : date;
  const { startDate, endDate } = getWeekRange();
  
  return checkDate >= startDate && checkDate <= endDate;
}

/**
 * Format date to readable string (e.g., "Nov 11, 2024")
 * @param date - Date to format
 * @returns Formatted date string
 */
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  return dateObj.toLocaleDateString('en-US', options);
}

/**
 * Format date and time (e.g., "Nov 11, 2024 2:30 PM")
 * @param date - Date to format
 * @returns Formatted date-time string
 */
export function formatDateTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  return dateObj.toLocaleDateString('en-US', options);
}

/**
 * Get time in HH:mm format
 * @param date - Date to extract time from
 * @returns Time string in HH:mm format
 */
export function getTimeString(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const hours = String(dateObj.getHours()).padStart(2, '0');
  const minutes = String(dateObj.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

/**
 * Convert HH:mm string to milliseconds from midnight
 * @param timeString - Time in HH:mm format
 * @returns Milliseconds from midnight
 */
export function timeStringToMilliseconds(timeString: string): number {
  const [hours, minutes] = timeString.split(':').map(Number);
  return (hours * 60 + minutes) * 60 * 1000;
}

/**
 * Get the date string in ISO format (YYYY-MM-DD)
 * @param date - Date to format
 * @returns ISO date string
 */
export function getDateISO(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

/**
 * Add days to a date
 * @param date - Starting date
 * @param days - Number of days to add
 * @returns New date
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Get all dates in the current week
 * @returns Array of dates from Monday to Sunday
 */
export function getWeekDates(): Date[] {
  const { startDate } = getWeekRange();
  const dates: Date[] = [];
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    dates.push(date);
  }
  
  return dates;
}

/**
 * Parse time string (HH:mm) into Date object for today
 * @param timeString - Time in HH:mm format
 * @returns Date object set to today at the specified time
 */
export function parseTimeString(timeString: string): Date {
  const today = new Date();
  const [hours, minutes] = timeString.split(':').map(Number);
  today.setHours(hours, minutes, 0, 0);
  return today;
}
