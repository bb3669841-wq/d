export function CardSkeleton() {
  return (
    <div className="bg-white rounded-[1.5rem] border overflow-hidden">
      <div className="h-56 w-full shimmer" />
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="h-6 w-2/3 rounded-md shimmer" />
          <div className="h-6 w-12 rounded-full shimmer" />
        </div>
        <div className="h-4 w-1/3 rounded-md mb-4 shimmer" />
        <div className="space-y-2 mb-6">
          <div className="h-4 w-full rounded-md shimmer" />
          <div className="h-4 w-5/6 rounded-md shimmer" />
        </div>
        <div className="flex items-center gap-2 mb-6">
          <div className="h-8 w-20 rounded-full shimmer" />
          <div className="h-8 w-20 rounded-full shimmer" />
          <div className="h-8 w-20 rounded-full shimmer" />
        </div>
        <div className="flex justify-between items-center pt-4 border-t">
          <div className="h-6 w-1/3 rounded-md shimmer" />
          <div className="h-10 w-28 rounded-full shimmer" />
        </div>
      </div>
    </div>
  );
}

export function MapSkeleton() {
  return <div className="w-full h-full rounded-2xl shimmer" />;
}

export function GallerySkeleton() {
  return (
    <div className="w-full">
      <div className="aspect-video w-full rounded-2xl mb-4 shimmer" />
      <div className="flex gap-4 overflow-hidden">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-24 h-16 rounded-lg flex-shrink-0 shimmer" />
        ))}
      </div>
    </div>
  );
}
