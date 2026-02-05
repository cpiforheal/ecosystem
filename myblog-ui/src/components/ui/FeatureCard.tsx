import { motion } from 'framer-motion';
import { BookOpen, Folder, User, type LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  link?: string;
  className?: string;
}

const iconMap: Record<string, LucideIcon> = {
  'book-open': BookOpen,
  'folder': Folder,
  'user': User,
};

export function FeatureCard({ title, description, icon, link, className }: FeatureCardProps) {
  const IconComponent = iconMap[icon] || BookOpen;

  const content = (
    <motion.div
      className={cn(
        'glass-card p-6 h-full cursor-pointer group',
        className
      )}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="p-3 rounded-2xl bg-primary-500/20 group-hover:bg-primary-500/30 transition-colors">
          <IconComponent className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );

  if (link) {
    return (
      <a href={link} className="block">
        {content}
      </a>
    );
  }

  return content;
}