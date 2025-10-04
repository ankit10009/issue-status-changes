/**
 * TypeScript interfaces for the issue tracking application
 */

export interface StatusChange {
  status_change_date: string;
  old_status: string;
  new_status: string;
  time_taken_seconds: number;
}

export interface Issue {
  issue_key: string;
  status: string;
  issue_creation_date: string;
  status_changes: StatusChange[];
}

export interface TimeSpent {
  days: number;
  hours: number;
  minutes: number;
  totalSeconds: number;
}

export interface StatusTimeSummary {
  status: string;
  timeSpent: TimeSpent;
  occurrences: number;
}

export interface IssueTimeSummary {
  issueKey: string;
  creationDate: string;
  currentStatus: string;
  statusSummaries: StatusTimeSummary[];
  totalTimeSpent: TimeSpent;
}

export interface FilterOptions {
  issueKey: string;
  status: string;
  dateRange: {
    start: string;
    end: string;
  } | null;
}
