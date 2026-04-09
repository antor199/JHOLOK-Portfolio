import { motion } from 'motion/react';

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-zinc-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="text-center mb-8">
          {/* Logo/Name */}
          <motion.h3
            className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            JHOLOK
          </motion.h3>
          
          {/* Tagline */}
          <p className="text-zinc-400 mb-6">
            Spreading the light of Hindu Dharma through digital storytelling
          </p>

          {/* Om Symbol */}
          <motion.div
            className="text-3xl text-orange-500 mb-6"
            animate={{ 
              textShadow: [
                "0 0 10px rgba(255, 153, 51, 0.3)",
                "0 0 20px rgba(255, 153, 51, 0.5)",
                "0 0 10px rgba(255, 153, 51, 0.3)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            ॐ
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>
            © {new Date().getFullYear()} Jholok. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-orange-400 transition-colors duration-300">
              About
            </a>
            <a href="#social-stats" className="hover:text-orange-400 transition-colors duration-300">
              Stats
            </a>
            <a href="#social-links" className="hover:text-orange-400 transition-colors duration-300">
              Connect
            </a>
            <a href="#contact" className="hover:text-orange-400 transition-colors duration-300">
              Contact
            </a>
          </div>

          <p className="text-zinc-600">
            Made with ❤️ for Dharma
          </p>
        </div>
      </div>
    </footer>
  );
}
