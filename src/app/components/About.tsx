import { motion } from 'motion/react';
import { Sparkles, Book, Heart, Users } from 'lucide-react';
import aboutImage from '../../assets/about-me.png';
export function About() {
  const features = [
    {
      icon: <Book className="w-6 h-6" />,
      title: 'Ancient Wisdom',
      description: 'Bringing timeless teachings from Hindu scriptures to modern audiences',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Devotional Stories',
      description: 'Sharing inspiring tales of devotion, dharma, and divine love',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Community Building',
      description: 'Creating a spiritual community united in faith and learning',
    },
  ];

  return (
    <section className="relative py-24 px-4 bg-black" id="about">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-orange-500/5 to-transparent rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">About Me</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">
            Evangelism Through Beautiful Videos
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Side - Image/Om Symbol */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-square bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-3xl flex items-center justify-center border border-orange-500/30 overflow-hidden">
              {/* Animated Om Symbol */}
              <div className="absolute inset-0">
                <motion.img
                  src={aboutImage}
                  alt="Jholok"
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </div>

              {/* Glow Effects */}
              <div className="absolute inset-0 bg-gradient-radial from-orange-500/20 via-transparent to-transparent" />
              <motion.div
                className="absolute inset-0 bg-gradient-conic from-orange-500/0 via-orange-500/20 to-orange-500/0"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>

          {/* Right Side - Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xl text-zinc-300 mb-6 leading-relaxed">
              Namaste! I am <span className="text-orange-400 font-semibold">Jholok</span>, a passionate content creator dedicated to sharing the profound wisdom and timeless teachings of <span className="text-orange-400 font-semibold">Hindu Dharma</span> with the world.
            </p>
            <p className="text-lg text-zinc-400 mb-6 leading-relaxed">
              Through engaging stories, spiritual insights, and authentic narratives, I aim to bridge the gap between ancient scriptures and modern life. My mission is to inspire spiritual growth, foster devotion, and create a community that celebrates our rich cultural heritage.
            </p>
            <p className="text-lg text-zinc-400 leading-relaxed">
              Join me on this divine journey as we explore the depths of Hindu philosophy, celebrate our traditions, and discover the eternal truths that guide us toward a more meaningful existence.
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-xl p-6 group hover:border-orange-500/50 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
            >
              {/* Glow Effect */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4 text-orange-400 group-hover:bg-orange-500/30 transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-zinc-400">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
