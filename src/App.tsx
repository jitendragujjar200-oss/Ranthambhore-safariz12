import { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import InquiryBar from '@/components/InquiryBar';
import TrustStrip from '@/components/TrustStrip';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { SoundProvider } from '@/context/SoundContext';

const PriorityFocus = lazy(() => import('@/components/PriorityFocus'));
const Story = lazy(() => import('@/components/Story'));
const Zones = lazy(() => import('@/components/Zones'));
const Vehicles = lazy(() => import('@/components/Vehicles'));
const Timings = lazy(() => import('@/components/Timings'));
const Documents = lazy(() => import('@/components/Documents'));
const Process = lazy(() => import('@/components/Process'));
const Reviews = lazy(() => import('@/components/Reviews'));
const Faq = lazy(() => import('@/components/Faq'));
const FinalCTA = lazy(() => import('@/components/FinalCTA'));
const Footer = lazy(() => import('@/components/Footer'));

function SectionSkeleton({ height }: { height: number }) {
  return (
    <div className="px-5 py-12" style={{ minHeight: height }} aria-hidden="true">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto h-8 w-48 animate-pulse rounded bg-forest" />
        <div className="mx-auto mt-4 h-12 w-2/3 animate-pulse rounded bg-forest" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <SoundProvider>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-obsidian"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Hero />
          <InquiryBar />
          <TrustStrip />
          <Suspense fallback={<SectionSkeleton height={480} />}>
            <PriorityFocus />
          </Suspense>
          <Suspense fallback={<SectionSkeleton height={720} />}>
            <Story />
          </Suspense>
          <Suspense fallback={<SectionSkeleton height={820} />}>
            <Zones />
          </Suspense>
          <Suspense fallback={<SectionSkeleton height={560} />}>
            <Vehicles />
          </Suspense>
          <Suspense fallback={<SectionSkeleton height={640} />}>
            <Timings />
          </Suspense>
          <Suspense fallback={<SectionSkeleton height={560} />}>
            <Documents />
          </Suspense>
          <Suspense fallback={<SectionSkeleton height={420} />}>
            <Process />
          </Suspense>
          <Suspense fallback={<SectionSkeleton height={640} />}>
            <Reviews />
          </Suspense>
          <Suspense fallback={<SectionSkeleton height={640} />}>
            <Faq />
          </Suspense>
          <Suspense fallback={<SectionSkeleton height={360} />}>
            <FinalCTA />
          </Suspense>
        </main>
        <Suspense fallback={<SectionSkeleton height={320} />}>
          <Footer />
        </Suspense>
        <FloatingWhatsApp />
      </MotionConfig>
    </SoundProvider>
  );
}
