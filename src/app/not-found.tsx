import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/states/empty-state";

export default function NotFound() {
  return (
    <EmptyState
      title="Nothing here"
      description="That page doesn't exist. It may have been renamed, or it may never have existed at all."
      action={
        <Button asChild variant="outline">
          <Link href="/">Go home</Link>
        </Button>
      }
    />
  );
}
