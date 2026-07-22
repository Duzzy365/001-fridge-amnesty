import type { ReactNode } from "react";

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      {icon ? (
        <div className="text-muted-foreground mb-4 [&>svg]:size-10">{icon}</div>
      ) : null}
      <h2 className="text-lg font-medium tracking-tight">{title}</h2>
      <p className="text-muted-foreground mt-2 max-w-sm text-sm text-pretty">
        {description}
      </p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
