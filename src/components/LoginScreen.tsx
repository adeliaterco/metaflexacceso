import React, { useState } from 'react';
import { Flame, Mail, User, Scale, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';

export function LoginScreen() {
  const { login } = useMetaFlexContext();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [currentWeight, setCurrentWeight] = useState('');
  const [goalWeight, setGoalWeight] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !currentWeight || !goalWeight) {
      setError('Por favor completa todos los campos');
      return;
    }

    const weight = parseFloat(currentWeight);
    const goal = parseFloat(goalWeight);

    if (weight < 30 || weight > 300) {
      setError('El peso debe estar entre 30 y 300 kg');
      return;
    }

    if (goal < 30 || goal > 300) {
      setError('El peso meta debe estar entre 30 y 300 kg');
      return;
    }

    login(name.trim(), email.trim(), weight, goal);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-slide-up">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
            <Flame className="w-10 h-10 text-primary animate-fire-pulse" />
          </div>
          <h1 className="text-4xl font-black text-gradient-fire">MetaFlex</h1>
          <p className="text-muted-foreground mt-2">Tu transformación en 90 días</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card-elevated p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              Tu nombre
            </label>
            <Input
              type="text"
              placeholder="Ej: María García"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              Tu email
            </label>
            <Input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Scale className="w-4 h-4 text-primary" />
                Peso actual (kg)
              </label>
              <Input
                type="number"
                placeholder="70"
                value={currentWeight}
                onChange={(e) => setCurrentWeight(e.target.value)}
                className="h-12"
                min="30"
                max="300"
                step="0.1"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" />
                Peso meta (kg)
              </label>
              <Input
                type="number"
                placeholder="60"
                value={goalWeight}
                onChange={(e) => setGoalWeight(e.target.value)}
                className="h-12"
                min="30"
                max="300"
                step="0.1"
              />
            </div>
          </div>

          {error && (
            <p className="text-destructive text-sm text-center">{error}</p>
          )}

          <Button type="submit" className="w-full h-12 btn-fire text-lg">
            ¡Comenzar mi transformación! 🔥
          </Button>
        </form>

        <p className="text-center text-muted-foreground text-sm mt-6">
          Sin contraseñas, sin verificación. Solo tú y tu meta.
        </p>
      </div>
    </div>
  );
}
