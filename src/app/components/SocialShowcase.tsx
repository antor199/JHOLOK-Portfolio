import { motion } from 'motion/react';
import { ExternalLink, Play } from 'lucide-react';

interface ShowcaseCardProps {
  platform: string;
  image: string;
  title: string;
  link: string;
  delay: number;
}

function ShowcaseCard({ platform, image, title, link, delay }: ShowcaseCardProps) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-orange-500/50 transition-all duration-300"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8 }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        
        {/* Play Icon Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-2xl">
            <Play className="w-8 h-8 text-white fill-white ml-1" />
          </div>
        </div>

        {/* Platform Badge */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/80 backdrop-blur-sm rounded-full text-xs font-semibold text-orange-400">
          {platform}
        </div>

        {/* External Link Icon */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ExternalLink className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h4 className="text-white font-semibold line-clamp-2 group-hover:text-orange-400 transition-colors duration-300">
          {title}
        </h4>
      </div>
    </motion.a>
  );
}

export function SocialShowcase() {
  // Mock data - Replace with actual API data
  const tiktokVideos = [
    {
      platform: 'TikTok',
      image: 'https://images.unsplash.com/photo-1707290138787-b47e2b4300cd?w=800&h=800&fit=crop',
      title: 'The Story of Lord Krishna and Sudama',
      link: 'https://www.tiktok.com/@jholok_official_1',
    },
    {
      platform: 'TikTok',
      image: 'https://images.unsplash.com/photo-1604608672516-f1b9b1a4c9c0?w=800&h=800&fit=crop',
      title: 'Significance of Om in Hindu Philosophy',
      link: 'https://www.tiktok.com/@jholok_official_1',
    },
    {
      platform: 'TikTok',
      image: 'https://images.unsplash.com/photo-1532619187608-e5375cab36aa?w=800&h=800&fit=crop',
      title: 'Understanding the Bhagavad Gita',
      link: 'https://www.tiktok.com/@jholok_official_1',
    },
  ];

  const instagramPosts = [
    {
      platform: 'Instagram',
      image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=800&fit=crop',
      title: 'Daily Mantras for Peace and Prosperity',
      link: 'https://www.instagram.com/jholok_official',
    },
    {
      platform: 'Instagram',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=800&fit=crop',
      title: 'The Divine Temples of India',
      link: 'https://www.instagram.com/jholok_official',
    },
    {
      platform: 'Instagram',
      image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800&h=800&fit=crop',
      title: 'Spiritual Wisdom from Ancient Texts',
      link: 'https://www.instagram.com/jholok_official',
    },
  ];

  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-black via-zinc-950 to-black">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* TikTok Section */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-4xl font-bold text-white mb-2">Latest TikTok Videos</h3>
              <p className="text-zinc-400">Bite-sized spiritual wisdom</p>
            </div>
            <a
              href="https://www.tiktok.com/@jholok_official_1"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-full font-semibold transition-colors duration-300 flex items-center gap-2"
            >
              View All
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {tiktokVideos.map((video, index) => (
              <ShowcaseCard key={index} {...video} delay={index * 0.1} />
            ))}
          </div>
        </motion.div>

        {/* Instagram Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-4xl font-bold text-white mb-2">Instagram Highlights</h3>
              <p className="text-zinc-400">Visual stories from the scriptures</p>
            </div>
            <a
              href="https://www.instagram.com/jholok_official"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-semibold transition-colors duration-300 flex items-center gap-2"
            >
              View All
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {instagramPosts.map((post, index) => (
              <ShowcaseCard key={index} {...post} delay={index * 0.1} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
