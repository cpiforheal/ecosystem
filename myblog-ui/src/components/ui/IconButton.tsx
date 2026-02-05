import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface IconButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  'aria-label'?: string;
}

export function IconButton({ children, onClick, className, 'aria-label': ariaLabel }: IconButtonProps) {
  return (
    <motion.button
      className={cn(
        'glass-button p-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
        className
      )}
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}