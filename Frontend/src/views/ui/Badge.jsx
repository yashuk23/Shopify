const Badge = ({ variant = "default", children, className = "" }) => {
  const variants = {
    default:
      "bg-surface-secondary text-content-muted",
    success:
      "bg-accent-sage/15 text-accent-sage",
    warning:
      "bg-status-warning/15 text-status-warning",
    error: "bg-status-error/15 text-status-error",
    accent:
      "bg-accent/12 text-accent",
  };

  return (
    <span
      className={`inline-flex items-center rounded-premium px-2.5 py-1 text-xs font-semibold tracking-wide ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
