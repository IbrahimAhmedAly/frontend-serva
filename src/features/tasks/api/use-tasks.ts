import { useQuery } from "@tanstack/react-query";

import { fetchTasks } from "./tasks.api";
import { TASKS_QUERY, taskKeys } from "./keys";

export function useTasks() {
  return useQuery({
    queryKey: taskKeys.list(TASKS_QUERY),
    queryFn: () => fetchTasks(TASKS_QUERY),
  });
}
