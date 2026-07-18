import { useState, useEffect } from 'react';
import { formatRegenCountdown } from '../lib/heartsLogic';

export function useHeartCountdown(nextRegenAt: string | null): string {
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    if (!nextRegenAt) {
      setCountdown('');
      return;
    }

    const tick = () => {
      setCountdown(formatRegenCountdown(nextRegenAt));
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [nextRegenAt]);

  return countdown;
}
