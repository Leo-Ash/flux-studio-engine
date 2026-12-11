import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function SectionSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("flex w-full items-center justify-center px-6", className)}
      aria-label="Loading section"
      aria-busy="true"
    >
      <div className="mx-auto w-full max-w-6xl space-y-5">
        <Skeleton className="h-10 w-2/3 max-w-xl" />
        <Skeleton className="h-5 w-full max-w-2xl" />
        <Skeleton className="h-5 w-4/5 max-w-xl" />
      </div>
    </div>
  );
}

export function RoutePageSkeleton() {
  return (
    <main
      className="min-h-screen bg-background px-6 pt-28"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="mx-auto max-w-6xl">
        <Skeleton className="h-12 w-3/4 max-w-2xl" />
        <Skeleton className="mt-6 h-6 w-full max-w-xl" />
        <Skeleton className="mt-3 h-6 w-2/3 max-w-lg" />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    </main>
  );
}
