import { AlertCircle } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import { TASK_COLUMNS } from "../config";

export function BoardSkeleton() {
  return (
    <div className="grid flex-1 gap-4 md:grid-cols-3">
      {TASK_COLUMNS.map((column) => (
        <div key={column.status} className="flex flex-col gap-2">
          <Skeleton className="mb-1 h-5 w-28" />
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-16 rounded-lg" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function BoardError({ onRetry }: { onRetry: () => void }) {
  return (
    <EmptyState
      icon={AlertCircle}
      title="Couldn't load tasks"
      description="Check that the API is running, then try again."
      action={
        <Button variant="outline" size="sm" onClick={onRetry}>
          Retry
        </Button>
      }
    />
  );
}
