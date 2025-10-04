"use client";

import { useState, useEffect, useMemo } from "react";
import { Issue } from "@/types";
import { processIssueData, filterIssues, getAllStatuses } from "@/lib/utils";
import { fetchIssues, ApiError } from "@/lib/api";
import { config } from "@/lib/config";
import { FilterSection } from "@/components/filter-section";
import { IssueCard } from "@/components/issue-card";
import { StatsSummary } from "@/components/stats-summary";
import { ProjectKeyInput } from "@/components/project-key-input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Loader2, RefreshCw } from "lucide-react";

export default function HomePage() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [filteredIssues, setFilteredIssues] = useState<Issue[]>([]);
  const [filterKey, setFilterKey] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentProjectKey, setCurrentProjectKey] = useState<string>("");
  const [hasLoadedData, setHasLoadedData] = useState(false);

  // Process filtered issues for display
  const processedIssues = useMemo(() => {
    return filteredIssues.map(processIssueData);
  }, [filteredIssues]);

  // Get available statuses for filtering
  const availableStatuses = useMemo(() => {
    return getAllStatuses(issues);
  }, [issues]);

  // Handle project key submission and API call
  const handleProjectKeySubmit = async (projectKey: string) => {
    setIsLoading(true);
    setError(null);
    setCurrentProjectKey(projectKey);

    try {
      const issuesData = await fetchIssues(projectKey);
      setIssues(issuesData);
      setFilteredIssues(issuesData);
      setHasLoadedData(true);

      // Clear filters when loading new data
      setFilterKey("");
      setFilterStatus("");
    } catch (err) {
      const errorMessage =
        err instanceof ApiError ? err.message : "Failed to load issues data";
      setError(errorMessage);
      console.error("Error loading issues:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle filter changes
  const handleFilterChange = (key: string, status: string) => {
    setFilterKey(key);
    setFilterStatus(status);

    const filtered = filterIssues(issues, key, status);
    setFilteredIssues(filtered);
  };

  // Handle refresh
  const handleRefresh = () => {
    if (currentProjectKey) {
      handleProjectKeySubmit(currentProjectKey);
    }
  };

  if (isLoading && !hasLoadedData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex items-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Loading issues...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error && !hasLoadedData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              Error
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">{error}</p>
            <ProjectKeyInput
              onProjectKeySubmit={handleProjectKeySubmit}
              isLoading={isLoading}
              defaultProjectKey={config.api.defaultProjectKey}
            />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">
              Issue Tracker Dashboard
            </h1>
            <p className="text-muted-foreground">
              Analyze time spent on issues across different statuses and track
              workflow efficiency.
            </p>
          </div>
          {hasLoadedData && currentProjectKey && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Project: <strong>{currentProjectKey}</strong>
              </span>
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="p-2 hover:bg-accent rounded-md transition-colors"
                title="Refresh data"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
                />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Project Key Input */}
      {!hasLoadedData && (
        <ProjectKeyInput
          onProjectKeySubmit={handleProjectKeySubmit}
          isLoading={isLoading}
          defaultProjectKey={config.api.defaultProjectKey}
        />
      )}

      {/* Error Display */}
      {error && hasLoadedData && (
        <Card className="mb-6 border-destructive">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-4 w-4" />
              <span className="font-medium">Error:</span>
              <span>{error}</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Statistics Summary */}
      {hasLoadedData && <StatsSummary issues={processedIssues} />}

      {/* Filter Section */}
      {hasLoadedData && (
        <FilterSection
          onFilterChange={handleFilterChange}
          availableStatuses={availableStatuses}
        />
      )}

      {/* Results Summary */}
      {hasLoadedData && (
        <div className="mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">
                    {filteredIssues.length} Issue
                    {filteredIssues.length !== 1 ? "s" : ""} Found
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {filterKey && `Filtered by key: "${filterKey}"`}
                    {filterKey && filterStatus && " • "}
                    {filterStatus && `Filtered by status: "${filterStatus}"`}
                    {!filterKey && !filterStatus && "Showing all issues"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Issues List */}
      {hasLoadedData && (
        <>
          {processedIssues.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">
                    No Issues Found
                  </h3>
                  <p className="text-muted-foreground">
                    Try adjusting your filters to see more results.
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {processedIssues.map((issue) => (
                <IssueCard key={issue.issueKey} issue={issue} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
