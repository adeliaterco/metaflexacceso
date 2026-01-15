import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingDown } from 'lucide-react';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';

export function WeightChart() {
  const { weights, user } = useMetaFlexContext();

  // Process weights into weekly data
  const processedData = React.useMemo(() => {
    if (weights.length === 0) {
      // Show example data if no weights
      return [
        { week: 'Sem 1', weight: 75 },
        { week: 'Sem 2', weight: 74.2 },
        { week: 'Sem 3', weight: 73.5 },
        { week: 'Sem 4', weight: 72.8 },
      ];
    }

    const sortedWeights = [...weights].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    // Group by week
    const startDate = new Date(sortedWeights[0].date);
    const weeklyData: { week: string; weight: number }[] = [];
    
    sortedWeights.forEach((entry) => {
      const entryDate = new Date(entry.date);
      const weekNum = Math.floor((entryDate.getTime() - startDate.getTime()) / (7 * 24 * 60 * 60 * 1000)) + 1;
      const weekLabel = `Sem ${weekNum}`;
      
      const existingWeek = weeklyData.find(w => w.week === weekLabel);
      if (existingWeek) {
        existingWeek.weight = entry.weight; // Use latest weight of the week
      } else {
        weeklyData.push({ week: weekLabel, weight: entry.weight });
      }
    });

    return weeklyData;
  }, [weights]);

  const hasData = weights.length > 0;
  const latestWeight = weights.length > 0 
    ? weights[weights.length - 1].weight 
    : null;

  const minWeight = Math.min(...processedData.map(d => d.weight)) - 2;
  const maxWeight = Math.max(...processedData.map(d => d.weight)) + 2;

  return (
    <div className="card-elevated p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-lg">Tu Progreso</h3>
        </div>
        {latestWeight && (
          <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
            {latestWeight} kg
          </div>
        )}
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={processedData}>
            <defs>
              <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(24, 95%, 53%)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(24, 95%, 53%)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="week" 
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
              axisLine={{ stroke: 'hsl(var(--border))' }}
            />
            <YAxis 
              domain={[minWeight, maxWeight]}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
              axisLine={{ stroke: 'hsl(var(--border))' }}
              tickFormatter={(value) => `${value}kg`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
              formatter={(value: number) => [`${value} kg`, 'Peso']}
            />
            <Area
              type="monotone"
              dataKey="weight"
              stroke="hsl(24, 95%, 53%)"
              strokeWidth={3}
              fill="url(#weightGradient)"
              dot={{ fill: 'hsl(24, 95%, 53%)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: 'hsl(24, 95%, 53%)' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {!hasData && (
        <p className="text-center text-muted-foreground text-sm mt-2">
          Registra tu primer peso para ver tu progreso real
        </p>
      )}
    </div>
  );
}
