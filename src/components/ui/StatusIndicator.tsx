
type StatusIndicatorProps = {
  label?: string;
};

export function StatusIndicator({
  label = "Available for opportunities",
}: StatusIndicatorProps) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[10px] text-portfolio-muted">
      <span
        aria-hidden="true"
        className="h-[7px] w-[7px] shrink-0 rounded-full bg-portfolio-green shadow-[0_0_10px_#9cff57]"
      />
      {label}
    </span>
  );
}
