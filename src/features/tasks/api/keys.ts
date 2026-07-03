export const TASKS_PAGE_SIZE = 100;
export const TASKS_QUERY = { page: 1, limit: TASKS_PAGE_SIZE } as const;

export const taskKeys = {
  all: ["tasks"] as const,
  lists: () => [...taskKeys.all, "list"] as const,
  list: (params: { page: number; limit: number }) =>
    [...taskKeys.lists(), params] as const,
};
