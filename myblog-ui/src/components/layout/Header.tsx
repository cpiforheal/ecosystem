import { motion } from 'framer-motion';
import { ThemeToggle } from '../ui/ThemeToggle';
import { GlassCard } from '../ui/GlassCard';

export function Header() {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 p-2 sm:p-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto">
        <GlassCard className="flex justify-between items-center p-4 sm:p-5" hover={false}>
          <div className="flex items-center space-x-2">
            <h1 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-50">
              Csiyo's Homepages
            </h1>
          </div>
          <nav className="flex items-center space-x-2 sm:space-x-4">
            <ThemeToggle />
          </nav>
        </GlassCard>
      </div>
    </motion.header>
  );
}