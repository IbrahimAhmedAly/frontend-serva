import { apiClient } from "@/lib/api-client";

import {
  taskListSchema,
  taskSchema,
  type CreateTaskInput,
  type Task,
  type TaskListResponse,
  type UpdateTaskInput,
} from "../schemas";

export async function fetchTasks(params: {
  page: number;
  limit: number;
}): Promise<TaskListResponse> {
  const data = await apiClient<unknown>("/tasks", { params });
  return taskListSchema.parse(data);
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const data = await apiClient<unknown>("/tasks", {
    method: "POST",
    body: input,
  });
  return taskSchema.parse(data);
}

export async function updateTask(
  id: string,
  input: UpdateTaskInput,
): Promise<Task> {
  const data = await apiClient<unknown>(`/tasks/${id}`, {
    method: "PATCH",
    body: input,
  });
  return taskSchema.parse(data);
}

export async function deleteTask(id: string): Promise<void> {
  await apiClient<void>(`/tasks/${id}`, { method: "DELETE" });
}
