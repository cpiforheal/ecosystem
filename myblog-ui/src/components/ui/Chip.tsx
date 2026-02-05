import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface ChipProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary';
  size?: 'sm' | 'md';
  className?: string;
}

const variants = {
  default: 'bg-white/20 dark:bg-black/20 text-gray-700 dark:text-gray-300',
  primary: 'bg-primary-500/20 text-primary-700 dark:text-primary-300',
  secondary: 'bg-secondary-500/20 text-secondary-700 dark:text-secondary-300',
};

const sizes = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-base',
};

export function Chip({ children, variant = 'default', size = 'sm', className }: ChipProps) {
  return (
    <motion.span
      className={cn(
        'inline-flex items-center rounded-full font-medium backdrop-blur-sm border border-white/30 dark:border-white/20',
        variants[variant],
        sizes[size],
        className
      )}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.05 }}
    >
      {children}
    </motion.span>
  );
}