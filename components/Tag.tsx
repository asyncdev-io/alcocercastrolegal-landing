export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-line bg-surface-raised px-3 py-1 text-xs text-muted">
      {children}
    </span>
  );
}
