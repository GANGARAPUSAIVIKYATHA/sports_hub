import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Props {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

const GlassCard = ({ children, className, hover = true }: Props) => (
  <motion.div
    whileHover={hover ? { scale: 1.02, y: -4 } : undefined}
    transition={{ duration: 0.2 }}
    className={cn(
      "glass rounded-lg p-6 gold-border-glow transition-all duration-300",
      hover && "hover:border-primary/40 hover:shadow-[0_0_25px_hsl(51_100%_50%/0.2)]",
      className
    )}
  >
    {children}
  </motion.div>
);

export default GlassCard;
