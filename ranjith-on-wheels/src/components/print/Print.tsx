"use client";

export function Print({ children }: { children: string }) {
  return <button type="button" className="button" data-print onClick={() => window.print()}>{children}</button>;
}
