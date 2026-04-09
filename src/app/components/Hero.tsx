import { motion } from 'motion/react';
import heroImage from '../../assets/hero-img.png';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <motion.img
          src={heroImage}
          alt="Jholok"
          className="w-full h-full object-cover"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90"></div>
        {/* Spiritual Glow Effect */}
        <div className="absolute inset-0 bg-gradient-radial from-orange-500/20 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >


          {/* Main Title */}
          <h1 className="text-8xl md:text-9xl font-bold mb-6 bg-gradient-to-r from-orange-400 via-yellow-300 to-orange-500 bg-clip-text text-transparent drop-shadow-2xl">
            JHOLOK 1M
          </h1>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-orange-100 mb-8 font-light tracking-wide">
            Hinduism teaches: know yourself, only then will you find God.
          </p>

          {/* Decorative Line */}
          <motion.div
            className="w-64 h-1 mx-auto mb-12 bg-gradient-to-r from-transparent via-orange-500 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 1 }}
          />

          {/* CTA Button */}
          <motion.a
            href="#social-links"
            className="inline-block px-10 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xl font-semibold rounded-full shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Follow Me</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-600"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-6 h-10 border-2 border-orange-500 rounded-full flex items-start justify-center p-2">
              <motion.div
                className="w-1.5 h-1.5 bg-orange-500 rounded-full"
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}