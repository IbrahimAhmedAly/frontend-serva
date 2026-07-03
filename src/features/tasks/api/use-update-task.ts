import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { UpdateTaskInput } from "../schemas";
import { optimisticTaskListMutation } from "./optimistic-updates";
import { updateTask } from "./tasks.api";

interface UpdateTaskVariables {
  id: string;
  input: UpdateTaskInput;
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: UpdateTaskVariables) => updateTask(id, input),
    ...optimisticTaskListMutation<UpdateTaskVariables>(
      queryClient,
      (items, { id, input }) =>
        items.map((task) => (task.id === id ? { ...task, ...input } : task)),
    ),
  });
}
