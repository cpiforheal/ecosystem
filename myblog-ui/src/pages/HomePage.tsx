import { color, hover, motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail, Globe, BookOpen, Folder, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { ProfileCard } from '../components/layout/ProfileCard';
import { TagsCard } from '../components/layout/TagsCard';
import { TimelineCard } from '../components/layout/TimelineCard';
import { profileData, socialLinks, tags, timelineItems, featureCards } from '../data/mockData';

// 名言类型定义
interface Quote {
  text: string;
  author: string;
}

// 默认名言（API 加载前或失败时显示）
const defaultQuote: Quote = {
  text: '学而不思则罔，思而不学则殆。',
  author: '孔子'
};

const iconMap = {
  github: Github,
  twitter: Twitter,
  linkedin: Linkedin,
  mail: Mail,
};

const featureIconMap = {
  'book-open': BookOpen,
  'folder': Folder,
  'user': User,
};

export function HomePage() {
  // 名言状态
  const [quote, setQuote] = useState<Quote>(defaultQuote);
  const [isLoading, setIsLoading] = useState(true);

  // 从一言 API 获取名言
  useEffect(() => {
    const fetchQuote = async () => {
      try {
        // 一言 API - c=k 表示哲学类，可选: a=动漫, b=漫画, c=游戏, d=文学, e=原创, f=网络, g=其他, h=影视, i=诗词, j=网易云, k=哲学, l=抖机灵
        const response = await fetch('https://v1.hitokoto.cn/?c=k&c=d&c=i');
        const data = await response.json();
        setQuote({
          text: data.hitokoto,
          author: data.from_who || data.from || '佚名'
        });
      } catch (error) {
        console.error('获取名言失败:', error);
        // 失败时保持默认名言
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuote();
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* Bright sunny background system */}
      <div className="fixed inset-0 -z-10">
        {/* Base bright gradient */}
        <div
          className="absolute inset-0"
          style={{ background: 'var(--bg-base)' }}
        />

        {/* Radial warmth overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'var(--bg-radial)' }}
        />

        {/* Light translucent veil for readability */}
        <div
          className="absolute inset-0 backdrop-blur-sm"
          style={{ background: 'var(--veil)' }}
        />

        {/* Gradient mask for text readability */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-transparent"
          style={{
            background: `linear-gradient(to bottom, var(--veil-gradient) 0%, transparent 30%, transparent 70%, var(--veil-gradient) 100%)`
          }}
        />

        {/* Subtle texture overlay */}
        <div
          className="absolute inset-0"
          style={{ opacity: 'var(--bg-texture-opacity)' }}
        >
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,${encodeURIComponent('<svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="#3B82F6" fill-opacity="0.6"><circle cx="20" cy="20" r="1"/></g></g></svg>')}")`,
            backgroundRepeat: 'repeat'
          }} />
        </div>
      </div>

      <Header />

      {/* Main content with exact measurements */}
      <main className="pt-28 pb-20">
        {/* Hero section - Profile + Main content */}
        <div className="max-w-[1200px] mx-auto px-8 mb-20">
          {/* Top section - Avatar and text content vertically stacked */}
          <motion.div
            className="flex items-center gap-8 mb-8"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {/* Avatar - enlarged to 36 (144px) */}
            <div className="w-36 h-36 rounded-full overflow-hidden shadow-2xl flex-shrink-0 border-2 border-white/20">
              <img
                src="https://img.cdn1.vip/i/6980156482ee7_1770001764.webp"
                alt="Profile Avatar"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text content vertically stacked - further reduced font sizes */}
            <div className="space-y-2 flex-1">
              {/* Main title - Hello I'm Zyyo - Reduced from 5xl to 4xl */}
              <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-50 leading-tight">
                嗨！我是{' '}
                <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 bg-clip-text text-transparent">
                  陈烁垚
                </span>
              </h1>

              {/* Role wisth emoji - Reduced from xl to lg */}
              <p className="text-lg text-slate-700 dark:text-slate-200 font-medium flex items-center gap-2">
                <span className="text-xl">🤔</span>
                烁烁微芒且自珍   垚中静守远风尘
              </p>

              {/* Quote with highlighted words and signature */}
              <div className="flex items-center gap-6 flex-wrap">
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed flex items-center gap-2 flex-wrap">
                  <span>📝 One should abide</span>
                  <span className="bg-gradient-to-r from-purple-400 to-purple-500 dark:from-purple-600 dark:to-purple-700 px-2 py-1 rounded text-white dark:text-purple-100 font-medium shadow-lg">
                   Nowhere
                  </span>
                  <span>,yet give </span>
                  <span className="bg-gradient-to-r from-blue-400 to-blue-500 dark:from-blue-600 dark:to-blue-700 px-2 py-1 rounded text-white dark:text-blue-100 font-medium shadow-lg">
                    Rise
                  </span>
                  <span>to the mind</span>
                </p>

                {/* Handwritten signature - inline with quote, typewriter effect */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 1.5 }}
                  style={{
                    transform: 'rotate(-6deg)',
                  }}
                >
                  <span
                    className="text-7xl font-semibold bg-gradient-to-r from-slate-500 via-slate-600 to-slate-500 dark:from-blue-300 dark:via-blue-200 dark:to-blue-300 bg-clip-text text-transparent"
                    style={{
                      fontFamily: "'Caveat', cursive",
                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {'Siyoa.Chen'.split('').map((char, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.1, delay: 1.6 + index * 0.05 }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                </motion.div>
              </div>

              {/* Social links row - positioned below the quote */}
              <div className="flex gap-3 pt-4">
                {[
                  { name: 'GitHub', icon: Github, url: '#',hover },
                  { name: 'Instagram', icon: Mail, url: '#' }, // Using Mail as placeholder for Instagram
                  { name: 'Bilibili', icon: Globe,   url: '#' }, // Using Globe as placeholder for Bilibili
                  { name: 'Email', icon: Mail, url: '#' },
                  { name: 'QQ', icon: User, url: '#' } // Using User as placeholder for QQ
                ].map((link, index) => {
                  const IconComponent = link.icon;
                  // 为每个图标定义不同的悬浮颜色和背景
                  const hoverStyles = [
                    { text: 'hover:text-blue-600 dark:hover:text-blue-300', bg: 'hover:bg-blue-50 dark:hover:bg-blue-900/30', border: 'hover:border-blue-200 dark:hover:border-blue-400/50' },    // GitHub - 蓝色
                    { text: 'hover:text-pink-600 dark:hover:text-pink-300', bg: 'hover:bg-pink-50 dark:hover:bg-pink-900/30', border: 'hover:border-pink-200 dark:hover:border-pink-400/50' },    // Instagram - 粉色
                    { text: 'hover:text-red-600 dark:hover:text-cyan-300', bg: 'hover:bg-red-50 dark:hover:bg-cyan-900/30', border: 'hover:border-red-200 dark:hover:border-cyan-400/50' },    // Bilibili - 青色
                    { text: 'hover:text-green-600 dark:hover:text-green-300', bg: 'hover:bg-green-50 dark:hover:bg-green-900/30', border: 'hover:border-green-200 dark:hover:border-green-400/50' }, // Email - 绿色
                    { text: 'hover:text-purple-600 dark:hover:text-purple-300', bg: 'hover:bg-purple-50 dark:hover:bg-purple-900/30', border: 'hover:border-purple-200 dark:hover:border-purple-400/50' } // QQ - 紫色
                  ];

                  const currentStyle = hoverStyles[index] || hoverStyles[0];

                  return (
                    <motion.button
                      key={link.name}
                      className={`glass-button p-3 hover:scale-110 transition-all duration-300 shadow-lg ${currentStyle.bg} ${currentStyle.border}`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                      onClick={() => window.open(link.url, '_blank')}
                      aria-label={`访问 ${link.name}`}
                    >
                      <IconComponent className={`w-5 h-5 text-slate-700 dark:text-blue-200 transition-colors duration-300 ${currentStyle.text}`} />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Bottom row - Two column layout for cards */}
          <div className="grid grid-cols-[280px_1fr] gap-8">
            {/* Left column - Info cards */}
            <motion.div
              className="space-y-4 flex flex-col h-full"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Location/Company info card */}
              <ProfileCard profile={profileData} delay={0.4} />

              {/* Tags card */}
              <TagsCard tags={tags} delay={0.5} />

              {/* Timeline card - flex-1 to fill remaining space */}
              <div className="flex-1">
                <TimelineCard items={timelineItems} delay={0.6} />
              </div>
            </motion.div>

            {/* Right column - Skills, Site, then About */}
            <motion.div
              className="space-y-6 flex flex-col h-full"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Skills section - Tech stack icons */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xl">⚡</span>
                  <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                    Skills
                  </h2>
                </div>

                <div className="glass-card p-6">
                  <div className="grid grid-cols-8 gap-4">
                    {/* Row 1 - Frontend & Design */}
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" alt="Vue" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg" alt="Photoshop" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg" alt="Illustrator" className="w-8 h-8" />
                    </div>

                    {/* Row 2 - Backend & Database */}
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" alt="Redis" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="Docker" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" alt="Kubernetes" className="w-8 h-8" />
                    </div>

                    {/* Row 3 - Tools & Cloud */}
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" alt="VS Code" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg" alt="AWS" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" alt="Azure" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg" alt="Nginx" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" alt="Tailwind" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" alt="Linux" className="w-8 h-8" />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/20">
                      <img src="https://vitejs.dev/logo.svg" alt="Vite" className="w-8 h-8" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Site section - 3 feature cards */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-5 h-5 text-slate-700 dark:text-blue-300" />
                  <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                    site
                  </h2>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {featureCards.map((card, index) => {
                    const IconComponent = featureIconMap[card.icon as keyof typeof featureIconMap];
                    return (
                      <motion.div
                        key={card.id}
                        className="glass-card p-4 h-24 flex flex-col justify-center hover:scale-105 transition-transform cursor-pointer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                        onClick={() => {
                          if (card.link) {
                            window.location.href = card.link;
                          }
                        }}
                      >
                        <div className="text-center space-y-1">
                          {IconComponent && <IconComponent className="w-5 h-5 mx-auto text-slate-700 dark:text-blue-300" />}
                          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                            {card.title}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300">
                            {card.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* About and stats content - flex-1 to fill remaining space */}
              <div className="glass-card p-6 flex-1">
                <div className="space-y-6">
                  {/* About section */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                      <span>💭</span>
                      About
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      用<span className="bg-gradient-to-r from-yellow-400 to-orange-400 dark:from-yellow-600 dark:to-orange-600 px-2 py-1 rounded text-yellow-900 dark:text-yellow-100 font-medium shadow-lg">代码</span>改变世界，让<span className="bg-gradient-to-r from-cyan-400 to-blue-400 dark:from-cyan-600 dark:to-blue-600 px-2 py-1 rounded text-cyan-900 dark:text-cyan-100 font-medium shadow-lg">技术</span>服务生活。专注于全栈开发，热爱创新与分享。
                    </p>
                  </div>

                  {/* Stats section */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-lg p-3 backdrop-blur-sm">
                      <div className="text-lg font-bold text-slate-800 dark:text-slate-100">127</div>
                      <div className="text-xs text-slate-600 dark:text-slate-300">Repositories</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 backdrop-blur-sm">
                      <div className="text-lg font-bold text-slate-800 dark:text-slate-100">2.3k</div>
                      <div className="text-xs text-slate-600 dark:text-slate-300">Contributions</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 底部名言区域 */}
        <motion.footer
          className="mt-12 pb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="text-center space-y-2">
            {isLoading ? (
              <p className="text-lg text-slate-400 dark:text-slate-500 font-bold" style={{ fontFamily: "'KaiTi', 'STKaiti', 'SimKai', serif" }}>
                加载中...
              </p>
            ) : (
              <>
                <p className="text-3xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto font-bold" style={{ fontFamily: "'KaiTi', 'STKaiti', 'SimKai', serif" }}>
                  "{quote.text}"
                </p>
                <p className="text-xl text-slate-500 dark:text-slate-400 font-semibold" style={{ fontFamily: "'KaiTi', 'STKaiti', 'SimKai', serif" }}>
                  —— {quote.author}
                </p>
              </>
            )}
          </div>
        </motion.footer>

      </main>
    </div>
  );
}