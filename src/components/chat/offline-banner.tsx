export function OfflineBanner({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-alarm/40 bg-alarm/10 px-4 py-2.5 text-xs text-paper">
      <span>{message}</span>
      <button
        type="button"
        onClick={onRetry}
        className="shrink-0 rounded-sm border border-steel-light px-3 py-1 text-[11px] font-semibold uppercase text-paper hover:border-alarm hover:text-alarm"
      >
        Spróbuj ponownie
      </button>
    </div>
  );
}
