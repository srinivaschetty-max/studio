'use client';

import { useEffect, useState } from 'react';
import { getSlots } from '@/lib/data';
import type { ParkingSlot } from '@/lib/types';
import { SlotCard } from './slot-card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

export function SlotGrid() {
  const [slots, setSlots] = useState<ParkingSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(new Date());

  const fetchData = async () => {
    try {
      if(slots.length === 0) setLoading(true);
      const data = await getSlots();
      setSlots(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const pollInterval = setInterval(fetchData, 5000); // Poll every 5 seconds for updates
    const timerInterval = setInterval(() => setNow(new Date()), 1000); // Update 'now' every second for timers

    return () => {
      clearInterval(pollInterval);
      clearInterval(timerInterval);
    };
  }, []);

  if (loading) {
    return (
      <>
        <div className="mb-4 flex items-center gap-4">
            <Skeleton className="h-8 w-48" />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-lg" />
          ))}
        </div>
      </>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  const freeSlots = slots.filter(slot => slot.status === 'Free').length;
  const totalSlots = slots.length;

  return (
    <>
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-foreground">
          {freeSlots} <span className="text-base font-normal text-muted-foreground">/ {totalSlots} slots available</span>
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {slots.map(slot => (
          <SlotCard key={slot.id} slot={slot} now={now} />
        ))}
      </div>
    </>
  );
}
