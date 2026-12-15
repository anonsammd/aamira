import { ViewTransition } from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="swoosh-wipe" exit="swoosh-wipe" default="none">
      {children}
    </ViewTransition>
  );
}
