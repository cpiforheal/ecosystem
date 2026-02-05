import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { FeatureCard } from '../ui/FeatureCard';
import type { FeatureCard as FeatureCardType } from '../../types';

interface SiteSectionProps {
  cards: FeatureCardType[];
}

export function SiteSection({ cards }: SiteSectionProps) {
  return (
    <motion.section
      className="w-full"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle size="lg" className="text-center mb-10 sm:mb-16">
          探索更多
        </SectionTitle>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
            >
              <FeatureCard
                title={card.title}
                description={card.description}
                icon={card.icon}
                link={card.link}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}