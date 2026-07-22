"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const noop = () => () => {};
const onClient = () => true;
const onServer = () => false;

/**
 * The label depends on the resolved theme, which does not exist during the
 * server render. Reserve the space and fill it once mounted, so the header
 * never jumps.
 */
export function ModeToggle() {
  const mounted = useSyncExternalStore(noop, onClient, onServer);
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="sm"
      className="font-stamp w-24 text-xs tracking-widest uppercase"
      aria-label="Switch between day and night office hours"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {mounted ? (isDark ? "Night desk" : "Day desk") : ""}
    </Button>
  );
}
