import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { IconButton } from '../ui/IconButton';
import type { ProfileInfo, SocialLink } from '../../types';

interface HeroPanelProps {
  profile: ProfileInfo;
  socialLinks: SocialLink[];
}

const iconMap = {
  github: Github,
  twitter: Twitter,
  linkedin: Linkedin,
  mail: Mail,
};

export function HeroPanel({ profile, socialLinks }: HeroPanelProps) {
  const renderQuoteWithHighlights = (quote: string, highlightedWords: string[]) => {
    let result = quote;
    highlightedWords.forEach((word) => {
      const regex = new RegExp(`(${word})`, 'gi');
      result = result.replace(regex, `<mark class="bg-primary-200/50 dark:bg-primary-800/50 px-2 py-1 rounded-full text-primary-800 dark:text-primary-200">$1</mark>`);
    });
    return result;
  };

  return (
    <GlassCard className="h-full">
      <div className="space-y-6 sm:space-y-8">
        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            你好，我是{' '}
            <span className="text-primary-600 dark:text-primary-400">
              {profile.name}
            </span>
          </h1>
        </motion.div>

        {/* Role */}
        <motion.div
          className="flex items-center space-x-2 sm:space-x-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="text-xl sm:text-2xl">💻</span>
          <span className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 font-medium">
            {profile.role}
          </span>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p
            className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: renderQuoteWithHighlights(profile.quote, profile.highlightedWords)
            }}
          />
        </motion.div>

        {/* Social links */}
        <motion.div
          className="flex flex-wrap gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {socialLinks.map((link, index) => {
            const IconComponent = iconMap[link.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
              >
                <IconButton
                  onClick={() => window.open(link.url, '_blank')}
                  aria-label={`访问 ${link.name}`}
                >
                  <IconComponent className="w-5 h-5" />
                </IconButton>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </GlassCard>
  );
}