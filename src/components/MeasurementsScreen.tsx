import React, { useState } from 'react';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { Ruler, TrendingDown, TrendingUp, Minus, Plus, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type MeasurementField = 'chest' | 'waist' | 'hips' | 'arm' | 'thigh';

const fieldLabels: Record<MeasurementField, { label: string; emoji: string }> = {
  chest: { label: 'Pecho', emoji: '👕' },
  waist: { label: 'Cintura', emoji: '📏' },
  hips: { label: 'Cadera', emoji: '🩳' },
  arm: { label: 'Brazo', emoji: '💪' },
  thigh: { label: 'Muslo', emoji: '🦵' },
};

export function MeasurementsScreen() {
  const { measurements, addMeasurement } = useMetaFlexContext();
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    chest: '',
    waist: '',
    hips: '',
    arm: '',
    thigh: '',
  });
  const [selectedChart, setSelectedChart] = useState<MeasurementField>('waist');

  const handleSubmit = () => {
    const values = {
      chest: parseFloat(formData.chest) || 0,
      waist: parseFloat(formData.waist) || 0,
      hips: parseFloat(formData.hips) || 0,
      arm: parseFloat(formData.arm) || 0,
      thigh: parseFloat(formData.thigh) || 0,
    };

    if (Object.values(values).every(v => v === 0)) {
      toast.error('Ingresa al menos una medida');
      return;
    }

    addMeasurement(values);
    setFormData({ chest: '', waist: '', hips: '', arm: '', thigh: '' });
    setShowForm(false);
    toast.success('Medidas registradas');
  };

  const getChange = (field: MeasurementField) => {
    if (measurements.length < 2) return null;
    const latest = measurements[measurements.length - 1][field];
    const first = measurements[0][field];
    if (!latest || !first) return null;
    return latest - first;
  };

  const getLatestValue = (field: MeasurementField) => {
    if (measurements.length === 0) return null;
    return measurements[measurements.length - 1][field];
  };

  const chartData = measurements.map((m, index) => ({
    name: `${index + 1}`,
    value: m[selectedChart],
    date: new Date(m.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
  }));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Ruler className="w-6 h-6 text-primary" />
            Medidas Corporales
          </h1>
          <p className="text-sm text-muted-foreground">
            {measurements.length} registros
          </p>
        </div>
        <Button 
          variant="outline" 
          size="icon"
          onClick={handlePrint}
          className="no-print"
        >
          <Printer className="w-4 h-4" />
        </Button>
      </div>

      {/* Current Stats */}
      {measurements.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {(Object.entries(fieldLabels) as [MeasurementField, typeof fieldLabels[MeasurementField]][]).map(
            ([field, info]) => {
              const value = getLatestValue(field);
              const change = getChange(field);
              if (!value) return null;

              return (
                <button
                  key={field}
                  onClick={() => setSelectedChart(field)}
                  className={cn(
                    'bg-card rounded-xl p-4 border transition-all text-left',
                    selectedChart === field 
                      ? 'border-primary ring-2 ring-primary/20' 
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <div className="text-lg mb-1">{info.emoji}</div>
                  <div className="text-xs text-muted-foreground">{info.label}</div>
                  <div className="text-xl font-bold text-foreground">{value} cm</div>
                  {change !== null && change !== 0 && (
                    <div className={cn(
                      'text-xs font-medium flex items-center gap-1 mt-1',
                      change < 0 ? 'text-green-500' : 'text-red-500'
                    )}>
                      {change < 0 ? (
                        <TrendingDown className="w-3 h-3" />
                      ) : (
                        <TrendingUp className="w-3 h-3" />
                      )}
                      {change > 0 ? '+' : ''}{change.toFixed(1)} cm
                    </div>
                  )}
                </button>
              );
            }
          )}
        </div>
      )}

      {/* Chart */}
      {measurements.length >= 2 && (
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            {fieldLabels[selectedChart].emoji} Evolución de {fieldLabels[selectedChart].label}
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  domain={['dataMin - 2', 'dataMax + 2']}
                  tickFormatter={(v) => `${v}cm`}
                />
                <Tooltip 
                  contentStyle={{
                    background: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                  formatter={(value: number) => [`${value} cm`, fieldLabels[selectedChart].label]}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: 'hsl(var(--primary))' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* History Table */}
      {measurements.length > 0 && (
        <div className="bg-card rounded-2xl border border-border overflow-hidden print-section">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-foreground">Historial de Medidas</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="p-3 text-left text-muted-foreground font-medium">Fecha</th>
                  {(Object.entries(fieldLabels) as [MeasurementField, typeof fieldLabels[MeasurementField]][]).map(
                    ([field, info]) => (
                      <th key={field} className="p-3 text-center text-muted-foreground font-medium">
                        {info.emoji}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {[...measurements].reverse().map((m, index) => (
                  <tr key={index} className="border-t border-border">
                    <td className="p-3 text-foreground">
                      {new Date(m.date).toLocaleDateString('es-ES', {
                        day: 'numeric',
                        month: 'short'
                      })}
                    </td>
                    {(['chest', 'waist', 'hips', 'arm', 'thigh'] as MeasurementField[]).map(
                      field => (
                        <td key={field} className="p-3 text-center text-foreground">
                          {m[field] ? `${m[field]}` : '-'}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Form */}
      {showForm ? (
        <div className="bg-card rounded-2xl p-5 border border-border space-y-4">
          <h3 className="font-semibold text-foreground">Registrar Medidas</h3>
          <div className="grid grid-cols-2 gap-4">
            {(Object.entries(fieldLabels) as [MeasurementField, typeof fieldLabels[MeasurementField]][]).map(
              ([field, info]) => (
                <div key={field}>
                  <Label className="text-sm flex items-center gap-1">
                    {info.emoji} {info.label} (cm)
                  </Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={formData[field]}
                    onChange={(e) => setFormData(prev => ({ ...prev, [field]: e.target.value }))}
                    className="mt-1"
                  />
                </div>
              )
            )}
          </div>
          <div className="flex gap-3">
            <Button onClick={handleSubmit} className="flex-1 btn-fire">
              Guardar Medidas
            </Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>
              Cancelar
            </Button>
          </div>
        </div>
      ) : (
        <Button 
          onClick={() => setShowForm(true)}
          className="w-full btn-fire py-6 rounded-2xl"
        >
          <Plus className="w-5 h-5 mr-2" />
          Registrar Nuevas Medidas
        </Button>
      )}

      {/* Empty State */}
      {measurements.length === 0 && !showForm && (
        <div className="text-center py-8">
          <div className="text-5xl mb-4">📏</div>
          <h3 className="font-semibold text-foreground mb-2">Sin medidas registradas</h3>
          <p className="text-muted-foreground text-sm">
            Registra tus medidas para ver tu progreso
          </p>
        </div>
      )}
    </div>
  );
}
