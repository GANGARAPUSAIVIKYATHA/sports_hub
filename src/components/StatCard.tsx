import { useEffect, useState } from 'react';
import GlassCard from './GlassCard';
import { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  label: string;
  value: number;
  suffix?: string;
}

const StatCard = ({ icon: Icon, label, value, suffix = '' }: Props) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = Math.max(1, Math.floor(value / 30));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <GlassCard>
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-lg bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-2xl font-bold font-display text-primary">{count}{suffix}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </div>
    </GlassCard>
  );
};

export default StatCard;
