import { ChallengeDay } from '@/types/metaflex';

export const challengeMissions: Omit<ChallengeDay, 'completed' | 'completedAt'>[] = [
  // Semana 1 - Fundamentos
  { day: 1, title: 'Registra tu peso y medidas iniciales', description: 'El primer paso es conocer tu punto de partida. Registra peso, pecho, cintura, cadera, brazo y muslo.', icon: '📝' },
  { day: 2, title: 'Toma 2 litros de agua hoy', description: 'La hidratación es clave. Llena una botella de 2L y termínala antes de dormir.', icon: '💧' },
  { day: 3, title: 'Camina 15 minutos sin pausas', description: 'Sal a caminar a paso moderado durante 15 minutos continuos. ¡El movimiento es medicina!', icon: '🚶' },
  { day: 4, title: 'Come 3 porciones de vegetales', description: 'Incluye al menos 3 porciones de vegetales diferentes en tus comidas de hoy.', icon: '🥗' },
  { day: 5, title: 'Duerme mínimo 7 horas', description: 'El descanso es fundamental para perder peso. Acuéstate temprano y duerme al menos 7 horas.', icon: '😴' },
  { day: 6, title: 'Sin azúcar añadida hoy', description: 'Evita cualquier alimento con azúcar añadida: refrescos, dulces, postres, salsas azucaradas.', icon: '🚫' },
  { day: 7, title: 'Foto de progreso Semana 1', description: 'Toma una foto de frente, perfil y espalda. Guárdalas para comparar al final.', icon: '📸' },

  // Semana 2 - Intensidad
  { day: 8, title: 'Camina 20 minutos', description: 'Aumentamos 5 minutos. Camina 20 minutos a buen ritmo.', icon: '🚶‍♀️' },
  { day: 9, title: '3 litros de agua', description: 'Subimos el nivel de hidratación. 3 litros de agua pura durante el día.', icon: '💧' },
  { day: 10, title: 'Ayuno intermitente 14 horas', description: 'Practica un ayuno de 14 horas. Por ejemplo, cena a las 8pm y desayuna a las 10am.', icon: '⏰' },
  { day: 11, title: 'Sin carbohidratos refinados', description: 'Evita pan blanco, pasta regular, arroz blanco. Solo carbohidratos integrales.', icon: '🍞' },
  { day: 12, title: '30 sentadillas', description: 'Realiza 30 sentadillas divididas como quieras: 3x10, 2x15 o todas seguidas.', icon: '🏋️' },
  { day: 13, title: 'Prepara tu comida del día siguiente', description: 'Organiza y prepara al menos una comida para mañana. La preparación es clave.', icon: '🍱' },
  { day: 14, title: 'Foto de progreso Semana 2 + medidas', description: 'Segunda ronda de fotos y actualiza tus medidas corporales.', icon: '📸' },

  // Semana 3 - Máximo
  { day: 15, title: 'Camina 30 minutos + 50 sentadillas', description: '¡Combo de poder! 30 minutos de caminata y 50 sentadillas en el día.', icon: '💪' },
  { day: 16, title: 'Ayuno 16 horas', description: 'Ayuno de 16 horas. Ejemplo: cena a 7pm, primera comida a las 11am.', icon: '⏰' },
  { day: 17, title: 'Solo agua y té', description: 'Hoy solo bebes agua natural y té sin azúcar. Ninguna otra bebida.', icon: '🍵' },
  { day: 18, title: 'Plancha 1 minuto total', description: 'Acumula 1 minuto de plancha durante el día. Puede ser en varios intentos.', icon: '🧘' },
  { day: 19, title: 'Comida 100% casera todo el día', description: 'Todas tus comidas de hoy deben ser preparadas en casa. Nada procesado ni de restaurante.', icon: '🏠' },
  { day: 20, title: 'Día de reflexión', description: 'Escribe 3 cambios positivos que has notado en ti desde que iniciaste.', icon: '✍️' },
  { day: 21, title: 'FOTO FINAL + MEDIDAS + CELEBRACIÓN', description: '¡Lo lograste! Toma tus fotos finales, registra medidas y celebra tu logro.', icon: '🎉' },
];
