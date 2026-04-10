import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Hero } from './components/Hero';

import { SocialShowcase } from './components/SocialShowcase';
import { About } from './components/About';
import { SocialLinks } from './components/SocialLinks';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { MusicToggle } from './components/MusicToggle';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Handle scroll to show/hide scroll-to-top button
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mt-10 text-center">Sorry Jholok, Page not found! 404</h1>
      <h1 className="text-4xl font-bold mt-2 text-center">This website has been closed.</h1>
    </div>
    // <>
    //   <AnimatePresence>
    //     {isLoading && (
    //       <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
    //     )}
    //   </AnimatePresence>

    //   {!isLoading && (
    //     <motion.div
    //       className="min-h-screen bg-black text-white overflow-x-hidden"
    //       initial={{ opacity: 0 }}
    //       animate={{ opacity: 1 }}
    //       transition={{ duration: 0.5 }}
    //     >
    //       {/* Smooth Scroll Container */}
    //       <div className="relative">
    //         <Hero />

    //         <SocialShowcase />
    //         <About />
    //         <SocialLinks />
    //         <Contact />
    //         <Footer />
    //       </div>

    //       {/* Music Toggle Button */}
    //       <MusicToggle />

    //       {/* Scroll to Top Button */}
    //       <AnimatePresence>
    //         {showScrollTop && (
    //           <motion.button
    //             onClick={scrollToTop}
    //             className="fixed bottom-8 left-8 z-40 w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center shadow-xl hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 group"
    //             initial={{ scale: 0, opacity: 0 }}
    //             animate={{ scale: 1, opacity: 1 }}
    //             exit={{ scale: 0, opacity: 0 }}
    //             whileHover={{ y: -4 }}
    //             whileTap={{ scale: 0.9 }}
    //           >
    //             <svg
    //               className="w-6 h-6 text-zinc-400 group-hover:text-white transition-colors duration-300"
    //               fill="none"
    //               viewBox="0 0 24 24"
    //               stroke="currentColor"
    //             >
    //               <path
    //                 strokeLinecap="round"
    //                 strokeLinejoin="round"
    //                 strokeWidth={2}
    //                 d="M5 10l7-7m0 0l7 7m-7-7v18"
    //               />
    //             </svg>
    //           </motion.button>
    //         )}
    //       </AnimatePresence>
    //     </motion.div>
    //   )}
    // </>
  );
}