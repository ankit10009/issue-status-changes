"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IssueTimeSummary, StatusTimeSummary } from "@/types";
import { formatTimeSpent, formatDate } from "@/lib/utils";
import { Clock, Calendar, Hash } from "lucide-react";

interface IssueCardProps {
  issue: IssueTimeSummary;
}

export function IssueCard({ issue }: IssueCardProps) {
  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "closed":
      case "deployed":
        return "default";
      case "in progress":
      case "review in progress":
        return "secondary";
      case "reopened":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <Card className="mb-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Hash className="h-5 w-5" />
            {issue.issueKey}
          </CardTitle>
          <Badge variant={getStatusVariant(issue.currentStatus)}>
            {issue.currentStatus}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          Created: {formatDate(issue.creationDate)}
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {/* Total Time Spent */}
          <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
            <Clock className="h-4 w-4 text-primary" />
            <span className="font-medium">Total Time Spent:</span>
            <span className="text-primary font-semibold">
              {formatTimeSpent(issue.totalTimeSpent)}
            </span>
          </div>

          {/* Status Breakdown */}
          <div>
            <h4 className="font-medium mb-3">Time Spent by Status:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {issue.statusSummaries.map((statusSummary) => (
                <StatusTimeCard
                  key={statusSummary.status}
                  statusSummary={statusSummary}
                />
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface StatusTimeCardProps {
  statusSummary: StatusTimeSummary;
}

function StatusTimeCard({ statusSummary }: StatusTimeCardProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "closed":
      case "deployed":
        return "bg-green-100 text-green-800 border-green-200";
      case "in progress":
      case "review in progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "reopened":
        return "bg-red-100 text-red-800 border-red-200";
      case "pending info":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div
      className={`p-3 rounded-lg border ${getStatusColor(
        statusSummary.status
      )}`}
    >
      <div className="font-medium text-sm mb-1">{statusSummary.status}</div>
      <div className="text-xs space-y-1">
        <div>{formatTimeSpent(statusSummary.timeSpent)}</div>
        {statusSummary.occurrences > 1 && (
          <div className="opacity-75">
            ({statusSummary.occurrences} occurrence
            {statusSummary.occurrences !== 1 ? "s" : ""})
          </div>
        )}
      </div>
    </div>
  );
}
