import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon';
import { useMediaPrefs } from '@/hooks/useMediaPrefs';
import { buildWhatsAppLink } from '@/lib/whatsapp';

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const { coarsePointer } = useMediaPrefs();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const href = buildWhatsAppLink();

  return (
    <>
      {/* Mobile sticky bar */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 md:hidden"
            style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 12px)' }}
          >
            <div className="mx-4 rounded-2xl border border-line bg-obsidian/80 p-3 backdrop-blur-xl">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full text-sm"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop floating button */}
      {visible && (
        <motion.a
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full text-obsidian md:flex"
          style={{
            background: 'linear-gradient(120deg, #C9A86A, #D6B678, #C9A86A)',
            boxShadow: '0 12px 32px -8px rgba(201,168,106,0.5)',
          }}
        >
          {!coarsePointer && (
            <span
              className="absolute inset-0 rounded-full bg-gold/40 motion-safe:animate-ping"
              style={{ animationDuration: '2.4s' }}
              aria-hidden="true"
            />
          )}
          <WhatsAppIcon className="relative h-7 w-7" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full border border-line bg-obsidian/90 px-3 py-1.5 text-xs text-ivory opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
            Chat on WhatsApp
          </span>
        </motion.a>
      )}
    </>
  );
}
