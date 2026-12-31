export default function CategoryLoading() {
  return (
    <div className="mx-auto max-w-6xl w-[95%] space-y-8 py-8">
      <div className="skeleton h-24 w-full rounded-2xl" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton h-32 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}