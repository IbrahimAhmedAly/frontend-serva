import type { QueryClient } from "@tanstack/react-query";

import type { Task, TaskListResponse } from "../schemas";
import { taskKeys } from "./keys";

type ListSnapshot = Array<[readonly unknown[], TaskListResponse | undefined]>;

interface OptimisticContext {
  snapshot: ListSnapshot;
}

type TaskListRecipe<TVariables> = (items: Task[], variables: TVariables) => Task[];

export function optimisticTaskListMutation<TVariables>(
  queryClient: QueryClient,
  recipe: TaskListRecipe<TVariables>,
) {
  return {
    onMutate: (variables: TVariables): OptimisticContext => {
      void queryClient.cancelQueries({ queryKey: taskKeys.lists() });

      const snapshot = queryClient.getQueriesData<TaskListResponse>({
        queryKey: taskKeys.lists(),
      });

      queryClient.setQueriesData<TaskListResponse>(
        { queryKey: taskKeys.lists() },
        (list) =>
          list ? { ...list, items: recipe(list.items, variables) } : list,
      );

      return { snapshot };
    },

    onError: (
      _error: unknown,
      _variables: TVariables,
      context: OptimisticContext | undefined,
    ) => {
      for (const [key, data] of context?.snapshot ?? []) {
        queryClient.setQueryData(key, data);
      }
    },

    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: taskKeys.lists() }),
  };
}
