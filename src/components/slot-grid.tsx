'use client';

import { useEffect, useState, useMemo } from 'react';
import { getSlots } from '@/lib/data';
import type { ParkingSlot } from '@/lib/types';
import { SlotCard } from './slot-card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function SlotGrid() {
  const [slots, setSlots] = useState<ParkingSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(new Date());
  const [selectedLevel, setSelectedLevel] = useState<string>('');

  const levels = useMemo(() => {
    const levelSet = new Set(slots.map(slot => slot.id.split('-')[0]));
    return Array.from(levelSet).sort();
  }, [slots]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getSlots();
        setSlots(data);
        const initialLevels = Array.from(new Set(data.map(slot => slot.id.split('-')[0]))).sort();
        if (initialLevels.length > 0) {
          setSelectedLevel(initialLevels[0]);
        }
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(() => setNow(new Date()), 1000); // For timer updates
    return () => clearInterval(interval);
  }, []);

  const filteredSlots = useMemo(() => {
    if (!selectedLevel) {
      return slots;
    }
    return slots.filter(slot => slot.id.startsWith(selectedLevel + '-'));
  }, [slots, selectedLevel]);

  if (loading) {
    return (
      <>
        <div className="mb-4 flex items-center gap-4">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
          {Array.from({ length: 24 }).map((_, i) => (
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

  const freeSlots = filteredSlots.filter(slot => slot.status === 'Free').length;
  const totalSlots = filteredSlots.length;

  return (
    <>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-xl font-semibold text-foreground">
          {freeSlots} <span className="text-base font-normal text-muted-foreground">/ {totalSlots} slots available</span>
        </h2>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Filter by Level:</label>
          <Select value={selectedLevel} onValueChange={setSelectedLevel}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Level" />
            </SelectTrigger>
            <SelectContent>
              {levels.map(level => (
                <SelectItem key={level} value={level}>
                  {`Level ${level}`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-10">
        {filteredSlots.map(slot => (
          <SlotCard key={slot.id} slot={slot} now={now} />
        ))}
      </div>
    </>
  );
}
