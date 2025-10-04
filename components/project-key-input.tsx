"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { validateProjectKey, formatProjectKey } from "@/lib/api";
import { Key, Download, AlertCircle } from "lucide-react";

interface ProjectKeyInputProps {
  onProjectKeySubmit: (projectKey: string) => void;
  isLoading: boolean;
  defaultProjectKey?: string;
}

export function ProjectKeyInput({
  onProjectKeySubmit,
  isLoading,
  defaultProjectKey = "ABC",
}: ProjectKeyInputProps) {
  const [projectKey, setProjectKey] = useState(defaultProjectKey);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const formattedKey = formatProjectKey(projectKey);

    if (!validateProjectKey(formattedKey)) {
      setError(
        "Project key must be 2-10 alphanumeric characters (e.g., ABC, PROJ123)"
      );
      return;
    }

    onProjectKeySubmit(formattedKey);
  };

  const handleInputChange = (value: string) => {
    setProjectKey(value);
    if (error) {
      setError(null);
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Key className="h-5 w-5" />
          Load Issues from API
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="project-key" className="text-sm font-medium">
              Project Key
            </label>
            <div className="flex gap-2">
              <Input
                id="project-key"
                placeholder="Enter project key (e.g., ABC, PROJ123)"
                value={projectKey}
                onChange={(e) => handleInputChange(e.target.value)}
                className="flex-1"
                disabled={isLoading}
                maxLength={10}
              />
              <Button
                type="submit"
                disabled={isLoading || !projectKey.trim()}
                className="px-6"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Loading...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Load Issues
                  </>
                )}
              </Button>
            </div>
            {error && (
              <div className="flex items-center gap-2 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
            )}
          </div>

          <div className="text-xs text-muted-foreground">
            <p>
              <strong>API Endpoint:</strong>{" "}
              {process.env.NEXT_PUBLIC_API_BASE_URL ||
                "http://localhost:8080/api"}
              /issues?projectKey=
            </p>
            <p>
              <strong>Example:</strong> ABC, PROJ123, MYPROJECT
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
