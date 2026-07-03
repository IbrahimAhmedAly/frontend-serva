import { useMutation, useQueryClient } from "@tanstack/react-query";

import { optimisticTaskListMutation } from "./optimistic-updates";
import { deleteTask } from "./tasks.api";

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteTask(id),
    ...optimisticTaskListMutation<string>(queryClient, (items, id) =>
      items.filter((task) => task.id !== id),
    ),
  });
}
