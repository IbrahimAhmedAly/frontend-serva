import { cn } from "@/lib/utils";

import { TASK_COLUMN_BY_STATUS } from "../config";
import type { TaskStatus } from "../schemas";

export function StatusDot({
  status,
  className,
}: {
  status: TaskStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "size-2 rounded-full",
        TASK_COLUMN_BY_STATUS[status].dotClassName,
        className,
      )}
    />
  );
}
