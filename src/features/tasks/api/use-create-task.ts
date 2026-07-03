import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { CreateTaskInput, Task } from "../schemas";
import { optimisticTaskListMutation } from "./optimistic-updates";
import { createTask } from "./tasks.api";

function optimisticTask(input: CreateTaskInput): Task {
  const now = new Date().toISOString();
  return {
    id: `optimistic-${crypto.randomUUID()}`,
    title: input.title,
    status: input.status ?? "todo",
    createdAt: now,
    updatedAt: now,
  };
}

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateTaskInput) => createTask(input),
    ...optimisticTaskListMutation<CreateTaskInput>(
      queryClient,
      (items, input) => [optimisticTask(input), ...items],
    ),
  });
}
