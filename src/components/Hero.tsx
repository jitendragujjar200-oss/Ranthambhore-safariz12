import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Logo from './Logo';
import SoundToggle from './SoundToggle';
import WhatsAppIcon from './WhatsAppIcon';
import { EASE } from './Reveal';
import { useMediaPrefs } from '@/hooks/useMediaPrefs';
import { buildWhatsAppLink } from '@/lib/whatsapp';

function HeroVideo() {
  const { reducedMotion, saveData } = useMediaPrefs();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const skipMedia = reducedMotion || saveData;

  useEffect(() => {
    if (skipMedia) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('playsinline', '');
    video.play().catch(() => undefined);

    const onPlaying = () => setShowVideo(true);
    video.addEventListener('playing', onPlaying);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        if (entry.isIntersecting) {
          if (!document.hidden) videoRef.current.play().catch(() => undefined);
        } else {
          videoRef.current.pause();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(video);

    const onVisibility = () => {
      if (!videoRef.current) return;
      if (document.hidden) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => undefined);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      video.removeEventListener('playing', onPlaying);
      document.removeEventListener('visibilitychange', onVisibility);
      observer.disconnect();
    };
  }, [skipMedia]);

  if (skipMedia) {
    return !posterFailed ? (
      <img
        src="/hero-tiger.jpg.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        onError={() => setPosterFailed(true)}
      />
    ) : null;
  }

  return (
    <>
      {!posterFailed && (
        <img
          src="/hero-tiger.jpg.jpg"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setPosterFailed(true)}
        />
      )}
      <motion.video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero-poster.jpg"
        disablePictureInPicture
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: showVideo ? 1 : 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/ranthambore-tiger.mp4" type="video/mp4" />
      </motion.video>
    </>
  );
}

const TITLE_WORDS = ['Into', 'the', 'Kingdom', 'of', 'the'];

export default function Hero() {
  const { reducedMotion, coarsePointer } = useMediaPrefs();
  const { scrollY } = useScroll();
  const videoScale = useTransform(scrollY, [0, 800], [1, 1.08]);
  const contentY = useTransform(scrollY, [0, 600], [0, 60]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const enableParallax = !reducedMotion && !coarsePointer;

  return (
    <section id="top" className="relative min-h-screen min-h-[100svh] overflow-hidden flex items-end" aria-label="Introduction">
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1200px 600px at 70% 30%, rgba(201,168,106,0.12), transparent 60%), radial-gradient(900px 600px at 10% 90%, rgba(30,52,40,0.55), transparent 60%), linear-gradient(180deg,#101714,#080A09)',
          scale: enableParallax ? videoScale : undefined,
          willChange: 'transform',
        }}
      >
        <HeroVideo />
      </motion.div>

      {/* Overlay stack */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(8,10,9,0.78) 0%, rgba(8,10,9,0.38) 32%, rgba(8,10,9,0.55) 68%, #080A09 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(8,10,9,0.75) 100%)' }}
      />
      <div className="absolute inset-0 pointer-events-none bg-forest/35 mix-blend-multiply" />
      <svg className="absolute inset-0 pointer-events-none h-full w-full opacity-[0.06]" aria-hidden="true">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      <motion.div
        style={enableParallax ? { y: contentY, opacity: contentOpacity, willChange: 'transform' } : undefined}
        className="relative z-10 w-full max-w-4xl px-5 sm:px-8 lg:px-12 pb-40"
      >
        <motion.div
          initial={{ opacity: 0, filter: 'blur(8px)', y: 16 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        >
          <Logo className="h-20 sm:h-24 md:h-28" />
        </motion.div>

        <motion.p
          className="eyebrow mt-8"
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.4 } } }}
        >
          <motion.span
            className="inline-block h-px w-8 bg-gold origin-left"
            variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
            transition={{ duration: 0.7, ease: EASE }}
          />
          SAWAI MADHOPUR · RAJASTHAN
        </motion.p>

        <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-8xl leading-none text-ivory text-balance">
          {TITLE_WORDS.map((word, i) => (
            <span key={word + i} className="inline-block overflow-hidden align-bottom mr-[0.24em]">
              <motion.span
                className="inline-block"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.55 + i * 0.07 }}
              >
                {word}
              </motion.span>
            </span>
          ))}
          <span className="inline-block overflow-hidden align-bottom">
            <motion.em
              className="gold-text inline-block not-italic font-semibold italic"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.55 + TITLE_WORDS.length * 0.07 }}
            >
              Bengal Tiger
            </motion.em>
          </span>
        </h1>

        <motion.p
          className="mt-6 max-w-2xl text-stone text-base sm:text-lg leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.0 }}
        >
          Private, thoughtfully planned Ranthambore jungle safaris — with a dedicated specialization in the
          park&rsquo;s core Zones 1 to 5. Tell us your dates, and we handle the rest on WhatsApp.
        </motion.p>

        <motion.div
          className="mt-7 max-w-xl rounded-xl border border-line border-l-2 border-l-gold bg-obsidian/50 p-4 backdrop-blur-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.12 }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Zones 1–5 Specialists</p>
          <p className="mt-2 text-sm text-stone leading-relaxed">
            We focus on securing high-demand Core Zones 1–5, which often sell out on general portals, and we give it
            our maximum effort. We cannot promise a 100% guarantee — final permits and zones depend on Forest
            Department rules and live quota availability.{' '}
            <a href="#priority" className="text-gold underline underline-offset-4 hover:text-gold-light">
              See how it works ↓
            </a>
          </p>
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-4"
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 1.0 } } }}
        >
          {[
            {
              href: buildWhatsAppLink(),
              label: 'Plan My Safari on WhatsApp',
              cls: 'btn-gold',
              external: true,
              icon: <WhatsAppIcon className="h-5 w-5" />,
            },
            { href: '#zones', label: 'Explore Zones 1–10', cls: 'btn-ghost', external: false, icon: null },
          ].map((btn) => (
            <motion.a
              key={btn.label}
              href={btn.href}
              target={btn.external ? '_blank' : undefined}
              rel={btn.external ? 'noopener noreferrer' : undefined}
              className={btn.cls}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {btn.icon}
              {btn.label}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Hero sound toggle, top-right below header */}
      <div className="absolute right-5 top-28 z-10 sm:right-8 lg:right-12">
        <SoundToggle size="lg" />
      </div>

      {/* Scroll cue */}
      {!reducedMotion && (
        <div className="absolute bottom-32 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex" aria-hidden="true">
          <span className="text-[10px] uppercase tracking-[0.4em] text-stone">Scroll</span>
          <span className="relative flex h-14 w-px items-start justify-center bg-line overflow-hidden">
            <motion.span
              className="h-3 w-px bg-gold"
              animate={{ y: [0, 56] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </div>
      )}

      {/* Overlay fade from dark on load */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 pointer-events-none bg-obsidian z-[5]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0 }}
        />
      )}

      <div
        className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-obsidian"
        aria-hidden="true"
      />
    </section>
  );
}
