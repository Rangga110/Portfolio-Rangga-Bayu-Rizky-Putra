import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function ScrollChrome() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top gradient scroll-progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500"
      />

      {/* Floating back-to-top glass popup button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
            title="Back to top"
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/90 bg-white/90 text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur-md transition-colors hover:border-blue-500/60 hover:text-slate-950 cursor-pointer dark:border-slate-700/80 dark:bg-[#0b1122]/85 dark:text-slate-200 dark:shadow-blue-950/30 dark:hover:border-blue-400/60 dark:hover:text-white sm:bottom-7 sm:right-7 sm:h-11 sm:w-11"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
