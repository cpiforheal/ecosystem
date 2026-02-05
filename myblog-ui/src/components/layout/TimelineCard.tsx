import { motion } from 'framer-motion';
import { GlassCard } from '../ui/GlassCard';
import type { TimelineItem } from '../../types';

interface TimelineCardProps {
  items: TimelineItem[];
  delay?: number;
}

const typeColors = {
  work: 'bg-cyan-400',
  project: 'bg-green-400',
  education: 'bg-purple-400',
  achievement: 'bg-yellow-400',
};

export function TimelineCard({ items, delay = 0 }: TimelineCardProps) {
  return (
    <GlassCard delay={delay} className="p-4 h-full flex flex-col">
      <div className="space-y-4 flex-1">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            className="relative flex items-start space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: delay + index * 0.1 }}
          >
            {/* Timeline dot */}
            <div className="relative flex-shrink-0 mt-1">
              <div className={`w-2.5 h-2.5 rounded-full ${typeColors[item.type]}`} />
              {index < items.length - 1 && (
                <div className="absolute top-2.5 left-1/2 w-0.5 h-4 bg-blue-300/50 dark:bg-blue-400/60 transform -translate-x-1/2" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-1">
                <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-tight">
                  {item.title}
                </h4>
                <span className="text-xs text-slate-600 dark:text-blue-300 flex-shrink-0 ml-2 font-mono">
                  {item.date}
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}