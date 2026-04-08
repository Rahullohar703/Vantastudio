import HlsVideo from './HlsVideo';
import { ArrowUpRight } from 'lucide-react';

const HLS_URL =
  'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8';

export default function CtaFooter() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* HLS video background */}
      <HlsVideo
        src={HLS_URL}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Top gradient fade */}
      <div
        className="absolute top-0 left-0 right-0 z-[1] pointer-events-none"
        style={{
          height: '200px',
          background: 'linear-gradient(to bottom, black, transparent)',
        }}
      />

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[1] pointer-events-none"
        style={{
          height: '200px',
          background: 'linear-gradient(to top, black, transparent)',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center w-full px-8 lg:px-20"
        style={{ minHeight: '800px', paddingTop: '160px', paddingBottom: '40px' }}
      >
        {/* Heading */}
        <h2 className="text-7xl md:text-8xl lg:text-9xl font-heading italic text-white leading-[0.85] w-full">
          Let&apos;s create something that stands out
        </h2>

        {/* Subtext */}
        <p className="mt-10 text-white/70 font-body font-light text-xl md:text-2xl max-w-3xl leading-relaxed">
          If you&apos;re building a brand that deserves attention, we&apos;re ready
          to bring it to life.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-6 mt-12">
          <a
            href="#contact"
            className="liquid-glass-strong rounded-full px-8 py-4 flex items-center gap-2 text-white font-body text-lg font-medium hover:bg-white/10 transition-colors"
          >
            Start a Project
            <ArrowUpRight className="w-5 h-5" />
          </a>
          <a
            href="#work"
            className="bg-white text-black rounded-full px-8 py-4 font-body text-lg font-medium hover:bg-white/90 transition-colors"
          >
            View Work
          </a>
        </div>

        {/* Footer bar */}
        <div className="mt-32 pt-8 border-t border-white/10 w-full flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-base font-body">
            &copy; 2026 Vanta Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <a href="#privacy" className="text-white/40 text-base font-body hover:text-white/60 transition-colors">
              Privacy
            </a>
            <a href="#terms" className="text-white/40 text-base font-body hover:text-white/60 transition-colors">
              Terms
            </a>
            <a href="#contact" className="text-white/40 text-base font-body hover:text-white/60 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
