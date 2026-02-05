import { MapPin, Building } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import type { ProfileInfo } from '../../types';

interface ProfileCardProps {
  profile: ProfileInfo;
  delay?: number;
}

export function ProfileCard({ profile, delay = 0 }: ProfileCardProps) {
  return (
    <GlassCard delay={delay} className="p-4">
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <MapPin className="w-3.5 h-3.5 text-slate-600 dark:text-blue-300 flex-shrink-0" />
          <span className="text-xs text-slate-700 dark:text-slate-200 font-medium">
            {profile.location}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Building className="w-3.5 h-3.5 text-slate-600 dark:text-blue-300 flex-shrink-0" />
          <span className="text-xs text-slate-700 dark:text-slate-200 font-medium">
            {profile.organization}
          </span>
        </div>
      </div>
    </GlassCard>
  );
}