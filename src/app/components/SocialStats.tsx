import { motion } from 'motion/react';
import { TrendingUp, Heart, Video, Image, Users } from 'lucide-react';

interface StatCardProps {
  platform: string;
  icon: React.ReactNode;
  stats: { label: string; value: string }[];
  color: string;
  delay: number;
}

function StatCard({ platform, icon, stats, color, delay }: StatCardProps) {
  return (
    <motion.div
      className="relative bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-8 overflow-hidden group hover:border-orange-500/50 transition-all duration-300"
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -5 }}
    >
      {/* Glow Effect */}
      <div className={`absolute -top-20 -right-20 w-40 h-40 ${color} rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
      
      {/* Platform Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white">{platform}</h3>
        <div className={`p-3 ${color} bg-opacity-20 rounded-xl`}>
          {icon}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-zinc-400">{stat.label}</span>
            <motion.span
              className="text-xl font-bold bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.3 + index * 0.1, duration: 0.4 }}
            >
              {stat.value}
            </motion.span>
          </div>
        ))}
      </div>

      {/* Live Indicator */}
      <div className="flex items-center gap-2 mt-6 text-sm">
        <motion.div
          className="w-2 h-2 bg-green-500 rounded-full"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-zinc-500">Live Stats</span>
      </div>
    </motion.div>
  );
}

export function SocialStats() {
  const platformStats = [
    {
      platform: 'TikTok',
      icon: <Video className="w-6 h-6 text-pink-400" />,
      stats: [
        { label: 'Followers', value: '125K+' },
        { label: 'Total Likes', value: '2.5M+' },
        { label: 'Videos', value: '450+' },
      ],
      color: 'bg-pink-500',
    },
    {
      platform: 'Instagram',
      icon: <Image className="w-6 h-6 text-purple-400" />,
      stats: [
        { label: 'Followers', value: '89K+' },
        { label: 'Posts', value: '320+' },
        { label: 'Engagement', value: '8.5%' },
      ],
      color: 'bg-purple-500',
    },
    {
      platform: 'Facebook',
      icon: <Users className="w-6 h-6 text-blue-400" />,
      stats: [
        { label: 'Page Likes', value: '45K+' },
        { label: 'Followers', value: '52K+' },
        { label: 'Reach', value: '500K+' },
      ],
      color: 'bg-blue-500',
    },
  ];

  return (
    <section className="relative py-24 px-4 bg-black" id="social-stats">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 153, 51, 0.1) 2px, rgba(255, 153, 51, 0.1) 4px)`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full mb-6">
            <TrendingUp className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">Real-Time Analytics</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">
            Social Media Presence
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Spreading the wisdom of Hindu Dharma across multiple platforms
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {platformStats.map((platform, index) => (
            <StatCard
              key={platform.platform}
              {...platform}
              delay={index * 0.2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
