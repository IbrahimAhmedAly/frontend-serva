"use client";

import { useDraggable } from "@dnd-kit/core";
import { GripVertical, MoreHorizontal, Trash2 } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatRelativeTime } from "@/lib/format";

import { TASK_COLUMNS } from "../config";
import type { Task, TaskStatus } from "../schemas";
import { StatusDot } from "./status-dot";

interface TaskCardProps {
  task: Task;
  onMove: (status: TaskStatus) => void;
  onDelete: () => void;
}

function TaskCardBody({ task }: { task: Task }) {
  return (
    <div className="min-w-0 flex-1">
      <p className="typo-card-title break-words">{task.title}</p>
      <div className="typo-caption text-muted-foreground mt-1.5 flex items-center gap-1.5">
        <StatusDot status={task.status} className="size-1.5" />
        {formatRelativeTime(task.createdAt)}
      </div>
    </div>
  );
}

export function TaskCard({ task, onMove, onDelete }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
    data: { status: task.status },
  });

  return (
    <motion.div
      ref={setNodeRef}
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: isDragging ? 0.4 : 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.18,
        ease: "easeOut",
        layout: { duration: 0.2, ease: "easeOut" },
      }}
      className="group bg-card flex items-start gap-2 rounded-lg border p-3 shadow-sm"
    >
      <button
        type="button"
        aria-label="Drag task"
        className="text-muted-foreground/50 hover:text-foreground mt-0.5 cursor-grab touch-none rounded-sm active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="size-4" />
      </button>

      <TaskCardBody task={task} />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Task actions"
            className="size-7 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100"
          >
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuLabel>Move to</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={task.status}
            onValueChange={(value) => onMove(value as TaskStatus)}
          >
            {TASK_COLUMNS.map((column) => (
              <DropdownMenuRadioItem key={column.status} value={column.status}>
                {column.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => onDelete()}>
            <Trash2 className="size-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </motion.div>
  );
}

export function TaskCardOverlay({ task }: { task: Task }) {
  return (
    <div className="bg-card ring-border flex cursor-grabbing items-start gap-2 rounded-lg border p-3 shadow-xl ring-1">
      <GripVertical className="text-muted-foreground/50 mt-0.5 size-4" />
      <TaskCardBody task={task} />
    </div>
  );
}
