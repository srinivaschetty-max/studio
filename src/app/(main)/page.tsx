import { SlotGrid } from '@/components/slot-grid';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Parking Overview
        </h1>
        <p className="mt-2 text-muted-foreground">
          Real-time status of all parking slots.
        </p>
      </div>
      <Suspense fallback={<SlotGridSkeleton />}>
        <SlotGrid />
      </Suspense>
    </div>
  );
}

function SlotGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <Skeleton key={i} className="h-32 rounded-lg" />
      ))}
    </div>
  );
}
