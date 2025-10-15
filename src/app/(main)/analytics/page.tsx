import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart2 } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Analytics
        </h1>
        <p className="mt-2 text-muted-foreground">
          Insights into parking usage and trends.
        </p>
      </div>

      <Card className="flex flex-col items-center justify-center text-center p-12">
        <CardHeader>
            <div className="mx-auto bg-secondary p-4 rounded-full">
                <BarChart2 className="h-12 w-12 text-muted-foreground" />
            </div>
        </CardHeader>
        <CardContent>
            <h2 className="text-2xl font-semibold text-foreground">
            Analytics Coming Soon
            </h2>
            <p className="mt-2 text-muted-foreground max-w-md">
            We are working on providing detailed analytics, including occupancy rates, average parking duration, and peak hours. Check back later!
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
