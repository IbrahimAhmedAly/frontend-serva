import type { TaskStatus } from "./schemas";

export interface TaskColumnConfig {
  status: TaskStatus;
  label: string;
  dotClassName: string;
}

export const TASK_COLUMNS: TaskColumnConfig[] = [
  { status: "todo", label: "To Do", dotClassName: "bg-status-todo" },
  { status: "doing", label: "In Progress", dotClassName: "bg-status-doing" },
  { status: "done", label: "Done", dotClassName: "bg-status-done" },
];

export const TASK_COLUMN_BY_STATUS = Object.fromEntries(
  TASK_COLUMNS.map((column) => [column.status, column]),
) as Record<TaskStatus, TaskColumnConfig>;
