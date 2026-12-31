export default function ProductDetailsLoading() {
  return (
    <div className="mx-auto max-w-6xl w-[95%] space-y-6 py-8">
      {/* Top summary skeleton */}
      <div className="skeleton h-36 w-full rounded-2xl" />

      {/* Price summary 3 cards skeleton */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="skeleton h-28 w-full rounded-2xl" />
        <div className="skeleton h-28 w-full rounded-2xl" />
        <div className="skeleton h-28 w-full rounded-2xl" />
      </div>

      {/* Market table skeleton */}
      <div className="skeleton h-64 w-full rounded-2xl" />
    </div>
  );
}