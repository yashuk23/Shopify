const EmptyState = ({ icon, title, description, action }) => (
  <div className="col-span-full flex flex-col items-center justify-center rounded-premium-lg border border-dashed border-surface-border bg-surface-card/60 px-8 py-20 text-center animate-slide-up">
    {icon && (
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-premium-lg bg-surface-secondary text-2xl text-content-muted">
        {icon}
      </div>
    )}
    <h2 className="text-xl font-semibold tracking-tight text-content">
      {title}
    </h2>
    {description && (
      <p className="mt-2 max-w-md text-sm leading-relaxed text-content-muted">
        {description}
      </p>
    )}
    {action && <div className="mt-8">{action}</div>}
  </div>
);

export default EmptyState;
