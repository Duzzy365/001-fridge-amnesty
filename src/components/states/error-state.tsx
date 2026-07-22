"use client";

import { Button } from "@/components/ui/button";

export function ErrorState({
  title = "That didn't work",
  description = "Something went wrong on our end. Try again - it usually works the second time.",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <h2 className="text-lg font-medium tracking-tight">{title}</h2>
      <p className="text-muted-foreground mt-2 max-w-sm text-sm text-pretty">
        {description}
      </p>
      {onRetry ? (
        <Button onClick={onRetry} variant="outline" className="mt-6">
          Try again
        </Button>
      ) : null}
    </div>
  );
}
