export default function MainLoading() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-8 p-6">
      {/* Hero skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-10 space-y-6">
          <div className="h-6 w-32 shimmer rounded-lg" />
          <div className="space-y-3">
            <div className="h-12 w-3/4 shimmer rounded-xl" />
            <div className="h-12 w-1/2 shimmer rounded-xl" />
          </div>
          <div className="h-5 w-2/3 shimmer rounded-lg" />
          <div className="flex gap-3">
            <div className="h-12 w-36 shimmer rounded-2xl" />
            <div className="h-12 w-36 shimmer rounded-2xl" />
          </div>
        </div>
        <div className="glass-card p-5 space-y-4">
          <div className="h-6 w-20 shimmer rounded-lg" />
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex justify-between">
              <div className="h-4 w-24 shimmer rounded-md" />
              <div className="h-4 w-12 shimmer rounded-md" />
            </div>
          ))}
        </div>
      </div>

      {/* Article grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="glass-card p-5 space-y-3">
            <div className="flex justify-between">
              <div className="h-5 w-20 shimmer rounded-md" />
              <div className="h-4 w-16 shimmer rounded-md" />
            </div>
            <div className="space-y-2">
              <div className="h-5 w-full shimmer rounded-md" />
              <div className="h-5 w-2/3 shimmer rounded-md" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-full shimmer rounded-md" />
              <div className="h-4 w-3/4 shimmer rounded-md" />
            </div>
            <div className="flex gap-2">
              <div className="h-5 w-16 shimmer rounded-md" />
              <div className="h-5 w-12 shimmer rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
