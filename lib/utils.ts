import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { TimeSpent, Issue, StatusTimeSummary, IssueTimeSummary } from "@/types";

/**
 * Utility function to merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Convert seconds to days, hours, and minutes
 */
export function secondsToTimeSpent(totalSeconds: number): TimeSpent {
  const days = Math.floor(totalSeconds / (24 * 60 * 60));
  const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);

  return {
    days,
    hours,
    minutes,
    totalSeconds,
  };
}

/**
 * Format time spent as a readable string
 */
export function formatTimeSpent(timeSpent: TimeSpent): string {
  const parts: string[] = [];
  
  if (timeSpent.days > 0) {
    parts.push(`${timeSpent.days} day${timeSpent.days !== 1 ? 's' : ''}`);
  }
  
  if (timeSpent.hours > 0) {
    parts.push(`${timeSpent.hours} hour${timeSpent.hours !== 1 ? 's' : ''}`);
  }
  
  if (timeSpent.minutes > 0) {
    parts.push(`${timeSpent.minutes} minute${timeSpent.minutes !== 1 ? 's' : ''}`);
  }
  
  if (parts.length === 0) {
    return "0 days";
  }
  
  return parts.join(", ");
}

/**
 * Calculate time spent in each status for an issue
 */
export function calculateStatusTimeSpent(issue: Issue): StatusTimeSummary[] {
  const statusTimeMap = new Map<string, number>();
  const statusOccurrences = new Map<string, number>();

  // Process each status change
  issue.status_changes.forEach((change) => {
    const status = change.old_status;
    const timeSpent = change.time_taken_seconds;

    // Add time spent in the old status
    statusTimeMap.set(status, (statusTimeMap.get(status) || 0) + timeSpent);
    statusOccurrences.set(status, (statusOccurrences.get(status) || 0) + 1);
  });

  // Convert to array and sort by status name
  return Array.from(statusTimeMap.entries())
    .map(([status, totalSeconds]) => ({
      status,
      timeSpent: secondsToTimeSpent(totalSeconds),
      occurrences: statusOccurrences.get(status) || 0,
    }))
    .sort((a, b) => a.status.localeCompare(b.status));
}

/**
 * Calculate total time spent for an issue
 */
export function calculateTotalTimeSpent(issue: Issue): TimeSpent {
  const totalSeconds = issue.status_changes.reduce(
    (sum, change) => sum + change.time_taken_seconds,
    0
  );
  return secondsToTimeSpent(totalSeconds);
}

/**
 * Process issue data and create summary
 */
export function processIssueData(issue: Issue): IssueTimeSummary {
  const statusSummaries = calculateStatusTimeSpent(issue);
  const totalTimeSpent = calculateTotalTimeSpent(issue);

  return {
    issueKey: issue.issue_key,
    creationDate: issue.issue_creation_date,
    currentStatus: issue.status,
    statusSummaries,
    totalTimeSpent,
  };
}

/**
 * Filter issues based on criteria
 */
export function filterIssues(
  issues: Issue[],
  filterKey: string,
  filterStatus: string
): Issue[] {
  return issues.filter((issue) => {
    const matchesKey = !filterKey || 
      issue.issue_key.toLowerCase().includes(filterKey.toLowerCase());
    const matchesStatus = !filterStatus || 
      issue.status.toLowerCase().includes(filterStatus.toLowerCase());
    
    return matchesKey && matchesStatus;
  });
}

/**
 * Get all unique statuses from issues
 */
export function getAllStatuses(issues: Issue[]): string[] {
  const statusSet = new Set<string>();
  
  issues.forEach((issue) => {
    statusSet.add(issue.status);
    issue.status_changes.forEach((change) => {
      statusSet.add(change.old_status);
      statusSet.add(change.new_status);
    });
  });
  
  return Array.from(statusSet).sort();
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
