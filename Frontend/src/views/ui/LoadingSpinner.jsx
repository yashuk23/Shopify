const LoadingSpinner = ({ message = "Loading..." }) => (
  <div className="flex min-h-[50vh] flex-col items-center justify-center gap-5 animate-fade-in">
    <div
      className="h-10 w-10 animate-spin rounded-full border-[2.5px] border-surface-border border-t-accent"
      role="status"
      aria-label="Loading"
    />
    <p className="text-sm font-medium tracking-wide text-content-muted">
      {message}
    </p>
  </div>
);

export default LoadingSpinner;
