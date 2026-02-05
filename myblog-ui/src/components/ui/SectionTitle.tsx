import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: 'text-lg font-semibold',
  md: 'text-xl font-bold',
  lg: 'text-2xl font-bold',
};

export function SectionTitle({ children, className, size = 'md' }: SectionTitleProps) {
  return (
    <motion.h2
      className={cn(
        'text-gray-900 dark:text-white mb-4',
        sizes[size],
        className
      )}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.h2>
  );
}