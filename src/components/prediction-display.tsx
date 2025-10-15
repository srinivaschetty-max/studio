'use client';

import { useEffect, useState } from 'react';
import { getAutomaticPredictions, type PredictionResult } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertTriangle, CheckCircle, HelpCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

type PredictionDisplayProps = {
  slotId: string;
};

export function PredictionDisplay({ slotId }: PredictionDisplayProps) {
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchPredictions = async () => {
      setLoading(true);
      setError(null);
      const { results, error } = await getAutomaticPredictions(slotId);
      if (error) {
        setError(error);
        toast({
          variant: 'destructive',
          title: 'Prediction Error',
          description: error,
        });
      } else if (results) {
        setPredictions(results);
      }
      setLoading(false);
    };

    fetchPredictions();
  }, [slotId, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>3-Hour Availability Forecast</CardTitle>
        <CardDescription>
          AI-powered prediction for the next three hours.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading &&
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-8 w-full" />
            </div>
          ))}
        
        {error && !loading && (
          <div className="p-4 rounded-lg bg-destructive/10 text-destructive flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            <p className='font-bold'>Could not load predictions.</p>
          </div>
        )}

        {!loading && !error && predictions.map((item, index) => (
          <div key={index} className="p-4 rounded-lg bg-secondary/50 space-y-3">
             <div className='flex items-center gap-2'>
              <Clock className="h-5 w-5 text-muted-foreground" />
              <p className="font-bold text-lg">
                In {index + 1} hour ({format(new Date(item.timestamp), 'p')})
              </p>
            </div>
            <div className='flex items-center gap-2'>
              {item.prediction.predictedAvailability ? <CheckCircle className="h-5 w-5 text-green-500" /> : <AlertTriangle className="h-5 w-5 text-destructive" />}
              <p className="font-semibold">
                Predicted: {item.prediction.predictedAvailability ? 'Free' : 'Occupied'}
                <span className="text-sm font-normal text-muted-foreground ml-2">({(item.prediction.confidence * 100).toFixed(0)}% confident)</span>
              </p>
            </div>
            <div className="flex items-start gap-2 pt-2 border-t border-border/50">
              <HelpCircle className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
              <p className="text-xs text-muted-foreground">{item.prediction.reason}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
