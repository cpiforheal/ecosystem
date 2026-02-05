import { GlassCard } from '../ui/GlassCard';
import { Chip } from '../ui/Chip';
import type { Tag } from '../../types';

interface TagsCardProps {
  tags: Tag[];
  delay?: number;
}

export function TagsCard({ tags, delay = 0 }: TagsCardProps) {
  return (
    <GlassCard delay={delay} className="p-4">
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag.id}
            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-white/20 text-slate-700 dark:text-slate-200 border border-white/30 dark:border-blue-300/30"
          >
            {tag.name}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}