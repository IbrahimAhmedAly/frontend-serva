import type { Metadata } from "next";

import { TaskBoard } from "@/features/tasks";

export const metadata: Metadata = { title: "Board" };

export default function BoardPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="space-y-1">
        <h1 className="typo-title">Task Board</h1>
        <p className="typo-body text-muted-foreground">
          Drag cards between columns, or use a card&apos;s menu to change status.
        </p>
      </div>
      <TaskBoard />
    </div>
  );
}
