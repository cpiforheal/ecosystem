import type { ProfileInfo, SocialLink, Tag, TimelineItem, FeatureCard } from '../types';

export const profileData: ProfileInfo = {
  name: "sjdsa",
  role: "Full Stack Developer",
  location: "固始,河南 ",
  organization: "Gushi Anorectal Hos.",
  quote: "一个盼望身体能够健康的普通人",
  highlightedWords: ["健康", "技术","全栈"]
};

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com",
    icon: "github"
  },
  {
    name: "Twitter",
    url: "https://twitter.com",
    icon: "twitter"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com",
    icon: "linkedin"
  },
  {
    name: "Email",
    url: "mailto:hello@example.com",
    icon: "mail"
  }
];

export const tags: Tag[] = [
  { id: "1", name: "社畜", color: "blue" },
  { id: "2", name: "海克斯大乱斗", color: "blue" },
  { id: "3", name: "妮蔻", color: "green" },
  { id: "4", name: "Python", color: "yellow" },
  { id: "5", name: "业余编辑", color: "blue" },
  { id: "6", name: "高数受虐狂", color: "orange" },
  { id: "7", name: "Next.js", color: "gray" },
  { id: "8", name: "独处", color: "blue" },
  { id: "9", name: "不爱说话", color: "blue" },
  { id: "10", name: "Java", color: "blue" }
];

export const timelineItems: TimelineItem[] = [
  {
    id: "1",
    title: "大学毕业，我的人生也不太精彩的落下了幕.",
    description: "Full Stack Developer role, leading core product development",
    date: "Jun 2023",
    type: "work"
  },
  {
    id: "2",
    title: "Open Source Milestone",
    description: "Personal project reached 1000+ GitHub stars",
    date: "Mar 2023",
    type: "achievement"
  },
  {
    id: "3",
    title: "Tech Stack Upgrade",
    description: "Deep dive into microservices and cloud-native technologies",
    date: "Dec 2022",
    type: "education"
  },
  {
    id: "4",
    title: "System Refactor Complete",
    description: "Successfully refactored core business system, 40% performance boost",
    date: "Sep 2022",
    type: "project"
  }
];

export const featureCards: FeatureCard[] = [
  {
    id: "1",
    title: "博客",
    description: "记录日常",
    icon: "book-open",
    link: "/blog"
  },
  {
    id: "2",
    title: "Projects",
    description: "Showcase of personal work",
    icon: "folder",
    link: "/projects"
  },
  {
    id: "3",
    title: "About",
    description: "Learn more about me",
    icon: "user",
    link: "/about"
  },

];