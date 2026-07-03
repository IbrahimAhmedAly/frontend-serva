import type { LucideProps } from "lucide-react";
import type { ComponentType, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: ComponentType<LucideProps>;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-16 text-center",
        className,
      )}
    >
      {Icon ? <Icon className="text-muted-foreground size-6" /> : null}
      <div className="space-y-1">
        <p className="typo-card-title">{title}</p>
        {description ? (
          <p className="typo-body text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
