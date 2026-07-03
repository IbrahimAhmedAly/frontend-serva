"use client";

import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { useState } from "react";

import { useDeleteTask } from "../api/use-delete-task";
import { useTasks } from "../api/use-tasks";
import { useUpdateTask } from "../api/use-update-task";
import { TASK_COLUMNS } from "../config";
import { useTaskGroups } from "../hooks/use-board";
import { taskStatusSchema, type Task, type TaskStatus } from "../schemas";
import { BoardColumn } from "./board-column";
import { BoardError, BoardSkeleton } from "./board-states";
import { QuickAddTask } from "./quick-add-task";
import { TaskCardOverlay } from "./task-card";

export function TaskBoard() {
  const { data, isPending, isError, refetch } = useTasks();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const groups = useTaskGroups(data?.items ?? []);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor),
  );

  const move = (id: string, status: TaskStatus) =>
    updateTask.mutate({ id, input: { status } });
  const remove = (id: string) => deleteTask.mutate(id);

  const handleDragStart = ({ active }: DragStartEvent) => {
    setActiveTask(data?.items.find((task) => task.id === active.id) ?? null);
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveTask(null);
    if (!over) return;

    const target = taskStatusSchema.safeParse(over.id);
    const from = active.data.current?.status as TaskStatus | undefined;
    if (target.success && from && target.data !== from) {
      move(String(active.id), target.data);
    }
  };

  if (isPending) return <BoardSkeleton />;
  if (isError) return <BoardError onRetry={() => void refetch()} />;

  const { total } = data.meta;

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <QuickAddTask />
        <p className="typo-body text-muted-foreground tabular-nums">
          {total} {total === 1 ? "task" : "tasks"}
        </p>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveTask(null)}
      >
        <div className="grid flex-1 gap-4 md:grid-cols-3">
          {TASK_COLUMNS.map((column) => (
            <BoardColumn
              key={column.status}
              column={column}
              tasks={groups[column.status]}
              onMove={move}
              onDelete={remove}
            />
          ))}
        </div>

        <DragOverlay dropAnimation={null}>
          {activeTask ? <TaskCardOverlay task={activeTask} /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
