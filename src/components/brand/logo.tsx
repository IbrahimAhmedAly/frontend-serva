import { SquareKanban } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-xl shadow-sm",
        className,
      )}
    >
      <SquareKanban className="size-5" />
    </div>
  );
}
