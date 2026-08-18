type BadgeProps = {
  children: React.ReactNode;
};

export function Badge({ children }: BadgeProps) {
  return (
    <span className="rounded-full border border-blue-500/1 bg-blue-500/15 px-3 py-1.5 text-sm text-zinc-100">
      {children}
    </span>
  );
}
