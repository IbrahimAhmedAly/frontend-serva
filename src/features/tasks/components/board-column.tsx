"use client";

import { useDroppable } from "@dnd-kit/core";
import { AnimatePresence } from "motion/react";

import { cn } from "@/lib/utils";

import type { TaskColumnConfig } from "../config";
import type { Task, TaskStatus } from "../schemas";
import { StatusDot } from "./status-dot";
import { TaskCard } from "./task-card";

interface BoardColumnProps {
  column: TaskColumnConfig;
  tasks: Task[];
  onMove: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
}

export function BoardColumn({
  column,
  tasks,
  onMove,
  onDelete,
}: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.status,
    data: { status: column.status },
  });

  return (
    <section className="flex min-h-0 flex-col">
      <header className="mb-3 flex items-center gap-2 px-1">
        <StatusDot status={column.status} />
        <h2 className="typo-heading">{column.label}</h2>
        <span className="typo-caption text-muted-foreground bg-muted ml-auto rounded-full px-2 py-0.5 tabular-nums">
          {tasks.length}
        </span>
      </header>

      <div
        ref={setNodeRef}
        className={cn(
          "bg-muted/40 flex flex-1 flex-col gap-2 rounded-xl border border-dashed p-2 transition-colors",
          isOver && "border-primary/50 bg-primary/5",
        )}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onMove={(status) => onMove(task.id, status)}
              onDelete={() => onDelete(task.id)}
            />
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <p className="typo-caption text-muted-foreground/70 flex flex-1 items-center justify-center py-10 text-center">
            Drop tasks here
          </p>
        )}
      </div>
    </section>
  );
}
