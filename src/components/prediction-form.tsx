'use client';

import { useActionState, useEffect, useState } from 'react';
import { getPrediction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CalendarIcon, Cpu, AlertTriangle, CheckCircle, HelpCircle } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

type PredictionFormProps = {
  slotId: string;
};

const initialState = {};

export function PredictionForm({ slotId }: PredictionFormProps) {
  const [state, formAction] = useActionState(getPrediction, initialState);
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState('');
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  useEffect(() => {
    if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Prediction Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <Card>
      <form action={formAction}>
        <input type="hidden" name="slotId" value={slotId} />
        {selectedDate && <input type="hidden" name="date" value={selectedDate.toISOString()} />}
        <input type="hidden" name="time" value={selectedTime} />
        <CardHeader>
          <CardTitle>Predict Availability</CardTitle>
          <CardDescription>
            Use our AI to predict if this slot will be free at a future time.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={'outline'}
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !selectedDate && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, 'PPP') : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < today}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Input 
                id="time" 
                name="time" 
                type="time" 
                required 
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">
            <Cpu className="mr-2 h-4 w-4" />
            Predict
          </Button>
        </CardFooter>
      </form>
      {state?.result && (
        <CardContent className="border-t pt-6">
          <h3 className="font-semibold mb-2">Prediction Result</h3>
          <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
            <div className='flex items-center gap-2'>
              {state.result.predictedAvailability ? <CheckCircle className="h-5 w-5 text-green-500" /> : <AlertTriangle className="h-5 w-5 text-destructive" />}
              <p className="font-bold text-lg">
                Predicted Status: {state.result.predictedAvailability ? 'Free' : 'Occupied'}
              </p>
            </div>
            <p className="text-sm">
              For time: <span className="font-medium">{format(new Date(state.timestamp!), 'PPP p')}</span>
            </p>
            <p className="text-sm">
              Confidence: <span className="font-medium">{(state.result.confidence * 100).toFixed(0)}%</span>
            </p>
            <div className="flex items-start gap-2 pt-2 border-t border-border/50">
              <HelpCircle className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
              <p className="text-xs text-muted-foreground">{state.result.reason}</p>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
