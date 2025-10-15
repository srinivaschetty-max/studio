import { getSlot } from '@/lib/data';
import { notFound } from 'next/navigation';
import { PredictionDisplay } from '@/components/prediction-display';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type SlotDetailPageProps = {
  params: { id: string };
};

export default async function SlotDetailPage({ params }: SlotDetailPageProps) {
  const slot = await getSlot(params.id);

  if (!slot) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Slot <span className="text-primary">{slot.id}</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          View details and predict future availability for this slot.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Status</span>
                <span className={`font-semibold ${slot.status === 'Occupied' ? 'text-destructive' : 'text-green-500'}`}>{slot.status}</span>
            </div>
            {slot.status === 'Occupied' && slot.occupiedSince && (
                 <div className="flex justify-between items-center">
                 <span className="text-muted-foreground">Occupied Since</span>
                 <span className="font-semibold">{new Date(slot.occupiedSince).toLocaleString()}</span>
             </div>
            )}
          </CardContent>
        </Card>
        <PredictionDisplay slotId={slot.id} />
      </div>
    </div>
  );
}
