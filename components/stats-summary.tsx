"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IssueTimeSummary } from "@/types";
import { formatTimeSpent } from "@/lib/utils";
import { BarChart3, Clock, FileText, TrendingUp } from "lucide-react";

interface StatsSummaryProps {
  issues: IssueTimeSummary[];
}

export function StatsSummary({ issues }: StatsSummaryProps) {
  const totalIssues = issues.length;
  const totalTimeSpent = issues.reduce(
    (sum, issue) => sum + issue.totalTimeSpent.totalSeconds,
    0
  );

  const statusCounts = issues.reduce((acc, issue) => {
    issue.statusSummaries.forEach((statusSummary) => {
      acc[statusSummary.status] =
        (acc[statusSummary.status] || 0) + statusSummary.occurrences;
    });
    return acc;
  }, {} as Record<string, number>);

  const mostCommonStatus = Object.entries(statusCounts).reduce(
    (max, [status, count]) => (count > max.count ? { status, count } : max),
    { status: "N/A", count: 0 }
  );

  const averageTimePerIssue =
    totalIssues > 0 ? totalTimeSpent / totalIssues : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Issues</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalIssues}</div>
          <p className="text-xs text-muted-foreground">Issues processed</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Time</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatTimeSpent({
              days: 0,
              hours: 0,
              minutes: 0,
              totalSeconds: totalTimeSpent,
            })}
          </div>
          <p className="text-xs text-muted-foreground">Across all issues</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Time/Issue</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatTimeSpent({
              days: 0,
              hours: 0,
              minutes: 0,
              totalSeconds: averageTimePerIssue,
            })}
          </div>
          <p className="text-xs text-muted-foreground">
            Average processing time
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Most Common</CardTitle>
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{mostCommonStatus.status}</div>
          <p className="text-xs text-muted-foreground">
            {mostCommonStatus.count} occurrence
            {mostCommonStatus.count !== 1 ? "s" : ""}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
