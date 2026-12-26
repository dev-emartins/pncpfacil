function Skeleton({ className = "" }) {
  return (
    <div
      className={[
        "animate-pulse bg-surface rounded-lg",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  )
}

function SkeletonCard({ lines = 5 }) {
  const widths = ["w-3/4", "w-1/2", "w-2/3", "w-full", "w-5/6"]
  return (
    <div className="p-5 sm:p-6 bg-card rounded-2xl border border-line/80 shadow-sm">
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            key={i}
            className={`h-3.5 ${widths[i % widths.length]} ${i === 0 ? "h-4" : ""}`}
          />
        ))}
      </div>
    </div>
  )
}

function SkeletonGrid({ count = 6, lines = 5 }) {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} lines={lines} />
      ))}
    </div>
  )
}

export { Skeleton, SkeletonCard, SkeletonGrid }
export default Skeleton
