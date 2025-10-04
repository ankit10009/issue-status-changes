"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Filter } from "lucide-react";

interface FilterSectionProps {
  onFilterChange: (key: string, status: string) => void;
  availableStatuses: string[];
}

export function FilterSection({
  onFilterChange,
  availableStatuses,
}: FilterSectionProps) {
  const [filterKey, setFilterKey] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const handleKeyChange = (value: string) => {
    setFilterKey(value);
    onFilterChange(value, filterStatus);
  };

  const handleStatusChange = (value: string) => {
    setFilterStatus(value);
    onFilterChange(filterKey, value);
  };

  const clearFilters = () => {
    setFilterKey("");
    setFilterStatus("");
    onFilterChange("", "");
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter className="h-5 w-5" />
          Filter Issues
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label htmlFor="issue-key" className="text-sm font-medium">
              Issue Key
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="issue-key"
                placeholder="Search by issue key..."
                value={filterKey}
                onChange={(e) => handleKeyChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="status" className="text-sm font-medium">
              Status
            </label>
            <Select
              id="status"
              value={filterStatus}
              onChange={(e) => handleStatusChange(e.target.value)}
            >
              <option value="">All Statuses</option>
              {availableStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="w-full px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors border border-input rounded-md hover:bg-accent"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
