import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export function GlassCard({ children, className, hover = true, delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        'glass-card p-6',
        hover && 'cursor-pointer',
        className
      )}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94] // Apple-style easing
      }}
      whileHover={hover ? {
        scale: 1.005,
        transition: { duration: 0.2 }
      } : undefined}
      whileTap={hover ? {
        scale: 0.995,
        transition: { duration: 0.1 }
      } : undefined}
    >
      {children}
    </motion.div>
  );
}