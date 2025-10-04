import { Issue } from "@/types";
import { config } from "./config";

/**
 * API service for fetching issues data
 */

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export class ApiError extends Error {
  status?: number;
  code?: string;

  constructor(message: string, status?: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

/**
 * Fetch issues from the API endpoint
 */
export async function fetchIssues(projectKey: string): Promise<Issue[]> {
  try {
    const url = `${config.api.baseUrl}${config.endpoints.issues(projectKey)}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      // Add cache control for development
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new ApiError(
        `Failed to fetch issues: ${response.status} ${response.statusText}`,
        response.status
      );
    }

    const data = await response.json();
    
    // Handle different response formats
    if (Array.isArray(data)) {
      return data as Issue[];
    }
    
    if (data && Array.isArray(data.data)) {
      return data.data as Issue[];
    }
    
    if (data && Array.isArray(data.issues)) {
      return data.issues as Issue[];
    }
    
    throw new ApiError('Invalid response format: expected array of issues');
    
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new ApiError('Network error: Unable to connect to the API server');
    }
    
    throw new ApiError(`Unexpected error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Validate project key format
 */
export function validateProjectKey(projectKey: string): boolean {
  if (!projectKey || typeof projectKey !== 'string') {
    return false;
  }
  
  // Basic validation - alphanumeric, 2-10 characters
  const projectKeyRegex = /^[A-Z0-9]{2,10}$/;
  return projectKeyRegex.test(projectKey.toUpperCase());
}

/**
 * Format project key (uppercase, trimmed)
 */
export function formatProjectKey(projectKey: string): string {
  return projectKey.trim().toUpperCase();
}
