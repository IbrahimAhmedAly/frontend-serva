import { z } from "zod";

import { paginatedSchema } from "@/lib/pagination";
import { requiredString } from "@/lib/validation";

export const TASK_STATUSES = ["todo", "doing", "done"] as const;

export const taskStatusSchema = z.enum(TASK_STATUSES);
export type TaskStatus = z.infer<typeof taskStatusSchema>;

export const taskSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: taskStatusSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type Task = z.infer<typeof taskSchema>;

export const taskListSchema = paginatedSchema(taskSchema);
export type TaskListResponse = z.infer<typeof taskListSchema>;

export const createTaskSchema = z.object({
  title: requiredString("Title").max(200, "Keep it under 200 characters"),
  status: taskStatusSchema.optional(),
});
export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export const updateTaskSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  status: taskStatusSchema.optional(),
});
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
