import React from 'react';
import { BarChart3, TrendingDown, Calendar, Printer, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { WeightChart } from './WeightChart';

export function StatsScreen() {
  const { weights, getDaysInProgram, user } = useMetaFlexContext();
  const days = getDaysInProgram();

  // Generate 90-day calendar
  const calendar = React.useMemo(() => {
    const startDate = user?.startDate ? new Date(user.startDate) : new Date();
    const weightDates = new Set(weights.map(w => w.date));
    const today = new Date().toISOString().split('T')[0];
    
    return Array.from({ length: 90 }, (_, i) => {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      const isPast = dateStr < today;
      const isToday = dateStr === today;
      const hasWeight = weightDates.has(dateStr);
      
      return { day: i + 1, date: dateStr, isPast, isToday, hasWeight };
    });
  }, [weights, user]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black flex items-center gap-2">
          <BarChart3 className="w-7 h-7 text-primary" />
          Estadísticas
        </h1>
        <Button variant="outline" size="sm" onClick={() => window.print()} className="no-print">
          <Printer className="w-4 h-4 mr-1" /> Imprimir
        </Button>
      </div>

      <WeightChart />

      {/* 90-Day Calendar */}
      <div className="card-elevated p-4">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          Calendario 90 Días
        </h3>
        <div className="grid grid-cols-10 gap-1">
          {calendar.map(day => (
            <div
              key={day.day}
              className={`aspect-square rounded flex items-center justify-center text-xs font-medium ${
                day.isToday ? 'ring-2 ring-primary bg-primary/10' :
                day.hasWeight ? 'bg-success/20 text-success' :
                day.isPast ? 'bg-destructive/10 text-destructive/60' :
                'bg-muted text-muted-foreground'
              }`}
              title={day.date}
            >
              {day.hasWeight ? <Check className="w-3 h-3" /> : day.isPast ? <X className="w-3 h-3" /> : day.day}
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Check className="w-3 h-3 text-success" /> Registrado</span>
          <span className="flex items-center gap-1"><X className="w-3 h-3 text-destructive" /> Sin registro</span>
          <span className="flex items-center gap-1"><div className="w-3 h-3 rounded ring-2 ring-primary" /> Hoy</span>
        </div>
      </div>

      {/* Weight History Table */}
      <div className="card-elevated p-4">
        <h3 className="font-bold text-lg mb-4">Historial de Peso</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2">Fecha</th>
                <th className="text-right py-2">Peso (kg)</th>
              </tr>
            </thead>
            <tbody>
              {[...weights].reverse().slice(0, 10).map((entry, i) => (
                <tr key={entry.date} className="border-b border-border/50">
                  <td className="py-2">{new Date(entry.date).toLocaleDateString('es-ES')}</td>
                  <td className="text-right font-bold">{entry.weight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
