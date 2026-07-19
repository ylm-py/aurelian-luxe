import { Skeleton } from "@/components/ui/skeleton";

/** Loading placeholder matching ProductCard's dimensions, shown while a
 * product listing is being fetched (e.g. inside a Suspense boundary). */
export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Skeleton className="aspect-[3/4] w-full rounded" />
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-3 w-16" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}
