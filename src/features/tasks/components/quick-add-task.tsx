"use client";

import { Plus } from "lucide-react";

import { LoadingButton } from "@/components/common/loading-button";
import { TextField } from "@/components/form/text-field";
import { Form } from "@/components/ui/form";
import { useZodForm } from "@/hooks/use-zod-form";

import { useCreateTask } from "../api/use-create-task";
import { createTaskSchema, type CreateTaskInput } from "../schemas";

export function QuickAddTask() {
  const createTask = useCreateTask();
  const form = useZodForm(createTaskSchema, {
    defaultValues: { title: "" },
  });

  const onSubmit = (values: CreateTaskInput) => {
    createTask.mutate({ title: values.title, status: "todo" });
    form.reset({ title: "" });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-full items-start gap-2 sm:max-w-md"
      >
        <TextField
          control={form.control}
          name="title"
          itemClassName="flex-1"
          placeholder="Add a task…"
          aria-label="Task title"
          autoComplete="off"
        />
        <LoadingButton type="submit" loading={createTask.isPending}>
          <Plus className="size-4" />
          Add
        </LoadingButton>
      </form>
    </Form>
  );
}
