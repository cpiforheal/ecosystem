export interface ProfileInfo {
  name: string;
  role: string;
  location: string;
  organization: string;
  quote: string;
  highlightedWords: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Tag {
  id: string;
  name: string;
  color?: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'work' | 'project' | 'education' | 'achievement';
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  link?: string;
}