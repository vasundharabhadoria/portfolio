export function ScrollIndicator() {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <span className="scroll-indicator-line origin-top animate-scroll-pulse" />
      <span className="text-[11px] uppercase tracking-[0.25em] text-text-secondary [writing-mode:vertical-rl]">
        Scroll
      </span>
    </div>
  );
}
