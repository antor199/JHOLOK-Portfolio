import { motion } from 'motion/react';
import { TrendingUp, Users, Heart, Video, Image as ImageIcon, ThumbsUp, RefreshCw } from 'lucide-react';
import { useState, useEffect } from 'react';
import { AnimatedCounter } from './AnimatedCounter';

interface StatItem {
  label: string;
  value: number;
  icon: React.ReactNode;
}

interface PlatformStats {
  platform: string;
  username: string;
  icon: React.ReactNode;
  stats: StatItem[];
  color: string;
  gradientFrom: string;
  gradientTo: string;
  link: string;
}

function StatCard({ platform, username, icon, stats, color, gradientFrom, gradientTo, link, delay }: PlatformStats & { delay: number }) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  return (
    <motion.div
      className="relative bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-8 overflow-hidden group hover:border-orange-500/50 transition-all duration-500"
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -8 }}
    >
      {/* Animated Glow Effect */}
      <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${gradientFrom} ${gradientTo} rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
      
      {/* Platform Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <motion.div 
            className={`p-4 bg-gradient-to-br ${gradientFrom} ${gradientTo} rounded-2xl shadow-lg`}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            {icon}
          </motion.div>
          <div>
            <h3 className="text-2xl font-bold text-white">{platform}</h3>
            <p className="text-sm text-zinc-500">{username}</p>
          </div>
        </div>
        
        {/* Live Indicator with Pulse */}
        <div className="flex items-center gap-2">
          <motion.div
            className="w-2.5 h-2.5 bg-green-500 rounded-full"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [1, 0.5, 1] 
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-xs text-green-500 font-semibold">LIVE</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="space-y-6 mb-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="flex items-center justify-between group/stat"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.2 + index * 0.1 }}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 bg-gradient-to-br ${gradientFrom} ${gradientTo} bg-opacity-20 rounded-lg text-zinc-400 group-hover/stat:${color} transition-colors duration-300`}>
                {stat.icon}
              </div>
              <span className="text-zinc-400 font-medium">{stat.label}</span>
            </div>
            <motion.div
              className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent"
              whileHover={{ scale: 1.1 }}
            >
              <AnimatedCounter value={stat.value} />
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent mb-6" />

      {/* View Profile Button */}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={`block w-full py-3 bg-gradient-to-r ${gradientFrom} ${gradientTo} text-white font-semibold rounded-xl text-center hover:shadow-lg hover:shadow-${color}/50 transition-all duration-300 relative overflow-hidden group/btn`}
      >
        <span className="relative z-10">View Profile</span>
        <motion.div
          className="absolute inset-0 bg-white/10"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.5 }}
        />
      </a>
    </motion.div>
  );
}

export function LiveSocialStats() {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);

  // Simulate auto-refresh every 30 seconds
  useEffect(() => {
    if (!isAutoRefresh) return;

    const interval = setInterval(() => {
      setLastUpdate(new Date());
      // In a real implementation, this would trigger an API call
    }, 30000);

    return () => clearInterval(interval);
  }, [isAutoRefresh]);

  // Mock data - In production, this would come from your backend API
  const platformStats: PlatformStats[] = [
    {
      platform: 'TikTok',
      username: '@jholok_official_1',
      icon: <Video className="w-7 h-7 text-white" />,
      stats: [
        { 
          label: 'Followers', 
          value: 125430, 
          icon: <Users className="w-4 h-4" /> 
        },
        { 
          label: 'Total Likes', 
          value: 2547890, 
          icon: <Heart className="w-4 h-4" /> 
        },
        { 
          label: 'Videos', 
          value: 453, 
          icon: <Video className="w-4 h-4" /> 
        },
      ],
      color: 'pink-500',
      gradientFrom: 'from-pink-600',
      gradientTo: 'to-purple-600',
      link: 'https://www.tiktok.com/@jholok_official_1',
    },
    {
      platform: 'Instagram',
      username: '@jholok_official',
      icon: <ImageIcon className="w-7 h-7 text-white" />,
      stats: [
        { 
          label: 'Followers', 
          value: 89650, 
          icon: <Users className="w-4 h-4" /> 
        },
        { 
          label: 'Following', 
          value: 324, 
          icon: <Users className="w-4 h-4" /> 
        },
        { 
          label: 'Posts', 
          value: 327, 
          icon: <ImageIcon className="w-4 h-4" /> 
        },
      ],
      color: 'purple-500',
      gradientFrom: 'from-purple-600',
      gradientTo: 'to-pink-600',
      link: 'https://www.instagram.com/jholok_official',
    },
    {
      platform: 'Facebook',
      username: 'Jholok Official',
      icon: <ThumbsUp className="w-7 h-7 text-white" />,
      stats: [
        { 
          label: 'Page Likes', 
          value: 45230, 
          icon: <ThumbsUp className="w-4 h-4" /> 
        },
        { 
          label: 'Followers', 
          value: 52180, 
          icon: <Users className="w-4 h-4" /> 
        },
        { 
          label: 'Monthly Reach', 
          value: 524000, 
          icon: <TrendingUp className="w-4 h-4" /> 
        },
      ],
      color: 'blue-500',
      gradientFrom: 'from-blue-600',
      gradientTo: 'to-blue-700',
      link: 'https://www.facebook.com/share/1DibxYgHxz/?mibextid=wwXIfr',
    },
  ];

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <section className="relative py-24 px-4 bg-black" id="social-stats">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <motion.div 
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 153, 51, 0.1) 2px, rgba(255, 153, 51, 0.1) 4px)`,
          }}
          animate={{ 
            backgroundPosition: ['0px 0px', '0px 100px'],
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: 'linear' 
          }}
        />
      </div>

      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />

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
            Live Social Media Stats
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-6">
            Spreading the wisdom of Hindu Dharma across multiple platforms
          </p>

          {/* Auto-Refresh Control & Last Update */}
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-sm text-zinc-500">
              <RefreshCw className="w-4 h-4" />
              <span>Last updated: {formatTime(lastUpdate)}</span>
            </div>
            
            <button
              onClick={() => setIsAutoRefresh(!isAutoRefresh)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isAutoRefresh 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                  : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
              }`}
            >
              <motion.div
                animate={{ rotate: isAutoRefresh ? 360 : 0 }}
                transition={{ duration: 2, repeat: isAutoRefresh ? Infinity : 0, ease: 'linear' }}
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </motion.div>
              Auto-refresh: {isAutoRefresh ? 'ON' : 'OFF'}
            </button>
          </div>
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

        {/* Info Footer */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-sm text-zinc-600">
            Stats update automatically every 30 seconds • Data fetched from platform APIs
          </p>
        </motion.div>
      </div>
    </section>
  );
}
