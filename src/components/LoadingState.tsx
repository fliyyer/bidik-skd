export function InlineSpinner({ className = "" }: { className?: string }) {
  return (
    <span
      className={className ? `inline-spinner ${className}` : "inline-spinner"}
      aria-hidden="true"
    />
  );
}

export function LoadingState({
  title,
  description,
  variant = "panel",
}: {
  title: string;
  description?: string;
  variant?: "fullscreen" | "panel";
}) {
  const fullscreen = variant === "fullscreen";
  return (
    <div
      className={fullscreen ? "loading-screen" : "loading-panel"}
      role="status"
      aria-live="polite"
    >
      <div className="loading-card">
        <div
          className={
            fullscreen ? "loading-emblem loading-emblem-brand" : "loading-emblem"
          }
          aria-hidden="true"
        >
          <span className="loading-ring" />
          {fullscreen ? (
            <img src="/bidik.svg" width="40" height="40" alt="" />
          ) : (
            <span className="loading-core" />
          )}
        </div>
        {fullscreen && (
          <p className="loading-brand">
            Bidik<b>SKD</b>
          </p>
        )}
        <p className="loading-title">{title}</p>
        {description && <p className="loading-description">{description}</p>}
        <div className="loading-bar" aria-hidden="true">
          <span className="loading-bar-fill" />
        </div>
      </div>
    </div>
  );
}
