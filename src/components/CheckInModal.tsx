import React, { useState } from 'react';
import { X, Check, Scale } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import confetti from 'canvas-confetti';

interface CheckInModalProps {
  open: boolean;
  onClose: () => void;
}

export function CheckInModal({ open, onClose }: CheckInModalProps) {
  const { addWeight, getTodayWeight, user, calculateStreak } = useMetaFlexContext();
  const [weight, setWeight] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const todayWeight = getTodayWeight();
  const previousStreak = calculateStreak();

  React.useEffect(() => {
    if (open && todayWeight) {
      setWeight(todayWeight.weight.toString());
    } else if (open) {
      setWeight(user?.currentWeight?.toString() || '');
    }
  }, [open, todayWeight, user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const weightNum = parseFloat(weight);
    if (isNaN(weightNum) || weightNum < 30 || weightNum > 300) {
      setError('El peso debe estar entre 30 y 300 kg');
      return;
    }

    const wasFirstToday = !todayWeight;
    addWeight(weightNum);
    setSuccess(true);

    // Trigger confetti if streak increased
    if (wasFirstToday) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f97316', '#ea580c', '#fb923c', '#22c55e'],
      });
    }

    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1500);
  };

  const handleClose = () => {
    setWeight('');
    setError('');
    setSuccess(false);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Scale className="w-6 h-6 text-primary" />
            {todayWeight ? 'Editar Peso de Hoy' : 'Registrar Peso'}
          </DialogTitle>
        </DialogHeader>

        {success ? (
          <div className="py-8 text-center animate-scale-in">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
              <Check className="w-10 h-10 text-success" />
            </div>
            <h3 className="text-2xl font-bold text-success">¡Registrado!</h3>
            <p className="text-muted-foreground mt-2">
              Tu peso de hoy: {weight} kg
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Tu peso hoy (kg)
              </label>
              <Input
                type="number"
                placeholder="Ej: 70.5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="h-14 text-2xl text-center font-bold"
                min="30"
                max="300"
                step="0.1"
                autoFocus
              />
              {error && <p className="text-destructive text-sm">{error}</p>}
            </div>

            <Button type="submit" className="w-full h-12 btn-fire">
              {todayWeight ? 'Actualizar Peso' : 'Registrar'} ✅
            </Button>

            {todayWeight && (
              <p className="text-center text-sm text-muted-foreground">
                Registrado hoy a las {todayWeight.time.slice(0, 5)}
              </p>
            )}
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
