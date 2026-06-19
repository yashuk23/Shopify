const SkeletonCard = () => (
  <div className="overflow-hidden rounded-premium-lg border border-surface-border bg-surface-card shadow-card">
    <div className="skeleton aspect-[4/3] rounded-none" />
    <div className="space-y-3 p-5">
      <div className="skeleton h-4 w-3/4" />
      <div className="skeleton h-3 w-1/2" />
      <div className="flex items-center justify-between pt-2">
        <div className="skeleton h-6 w-16" />
        <div className="skeleton h-9 w-24 rounded-premium" />
      </div>
    </div>
  </div>
);

export const ProductGridSkeleton = ({ count = 6 }) => (
  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export const ProductDetailSkeleton = () => (
  <div className="grid gap-8 lg:grid-cols-2">
    <div className="card-surface p-6">
      <div className="skeleton mb-4 h-6 w-20" />
      <div className="skeleton min-h-[320px] rounded-premium-lg" />
    </div>
    <div className="card-surface space-y-5 p-6 lg:p-8">
      <div className="skeleton h-6 w-24" />
      <div className="skeleton h-10 w-3/4" />
      <div className="skeleton h-4 w-1/3" />
      <div className="space-y-2">
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-2/3" />
      </div>
      <div className="skeleton h-24 rounded-premium-lg" />
      <div className="grid grid-cols-3 gap-3">
        <div className="skeleton h-16 rounded-premium" />
        <div className="skeleton h-16 rounded-premium" />
        <div className="skeleton h-16 rounded-premium" />
      </div>
    </div>
  </div>
);

export default SkeletonCard;
