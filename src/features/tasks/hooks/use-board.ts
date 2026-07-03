import { useMemo } from "react";

import { TASK_STATUSES, type Task, type TaskStatus } from "../schemas";

export type TaskGroups = Record<TaskStatus, Task[]>;

function emptyGroups(): TaskGroups {
  return Object.fromEntries(
    TASK_STATUSES.map((status) => [status, [] as Task[]]),
  ) as TaskGroups;
}

export function useTaskGroups(tasks: Task[]): TaskGroups {
  return useMemo(() => {
    const groups = emptyGroups();
    for (const task of tasks) {
      groups[task.status].push(task);
    }
    return groups;
  }, [tasks]);
}
