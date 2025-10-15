'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ParkingSlot } from '@/lib/types';
import { Clock } from 'lucide-react';
import { formatDistanceStrict } from 'date-fns';

type SlotCardProps = {
  slot: ParkingSlot;
  now: Date;
};

const levelColorClasses: Record<string, { bg: string; text: string }> = {
  A: { bg: 'bg-[hsl(var(--level-a))]', text: 'text-[hsl(var(--level-a-foreground))]' },
  B: { bg: 'bg-[hsl(var(--level-b))]', text: 'text-[hsl(var(--level-b-foreground))]' },
  C: { bg: 'bg-[hsl(var(--level-c))]', text: 'text-[hsl(var(--level-c-foreground))]' },
  D: { bg: 'bg-[hsl(var(--level-d))]', text: 'text-[hsl(var(--level-d-foreground))]' },
  E: { bg: 'bg-[hsl(var(--level-e))]', text: 'text-[hsl(var(--level-e-foreground))]' },
  F: { bg: 'bg-[hsl(var(--level-f))]', text: 'text-[hsl(var(--level-f-foreground))]' },
  G: { bg: 'bg-[hsl(var(--level-g))]', text: 'text-[hsl(var(--level-g-foreground))]' },
  H: { bg: 'bg-[hsl(var(--level-h))]', text: 'text-[hsl(var(--level-h-foreground))]' },
  I: { bg: 'bg-[hsl(var(--level-i))]', text: 'text-[hsl(var(--level-i-foreground))]' },
  J: { bg: 'bg-[hsl(var(--level-j))]', text: 'text-[hsl(var(--level-j-foreground))]' },
  K: { bg: 'bg-[hsl(var(--level-k))]', text: 'text-[hsl(var(--level-k-foreground))]' },
  L: { bg: 'bg-[hsl(var(--level-l))]', text: 'text-[hsl(var(--level-l-foreground))]' },
  M: { bg: 'bg-[hsl(var(--level-m))]', text: 'text-[hsl(var(--level-m-foreground))]' },
  N: { bg: 'bg-[hsl(var(--level-n))]', text: 'text-[hsl(var(--level-n-foreground))]' },
  O: { bg: 'bg-[hsl(var(--level-o))]', text: 'text-[hsl(var(--level-o-foreground))]' },
};


export function SlotCard({ slot, now }: SlotCardProps) {
  const isOccupied = slot.status === 'Occupied';

  const duration =
    isOccupied && slot.occupiedSince
      ? formatDistanceStrict(new Date(slot.occupiedSince), now)
      : 'N/A';
      
  const level = slot.id.split('-')[0];
  const colorClass = levelColorClasses[level] || { bg: 'bg-card', text: 'text-card-foreground' };

  return (
    <Link href={`/slot/${slot.id}`} className="block">
      <Card
        className={cn(
          'h-full transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg',
          isOccupied
            ? 'bg-card text-card-foreground border-destructive/50'
            : `${colorClass.bg} ${colorClass.text}`
        )}
      >
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-2xl font-bold">{slot.id}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-lg font-semibold">{slot.status}</div>
          {isOccupied && (
            <div className="mt-2 flex items-center text-xs opacity-80">
              <Clock className="mr-1 h-3 w-3" />
              <span>{duration}</span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
