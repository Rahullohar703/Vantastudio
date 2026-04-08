import HlsVideo from './HlsVideo';
import { ArrowUpRight } from 'lucide-react';

const HLS_URL =
  'https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8';

export default function StartSection() {
  return (
    <section id="process" className="relative w-full overflow-hidden">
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
        style={{ minHeight: '700px', paddingTop: '160px', paddingBottom: '160px' }}
      >
        {/* Badge */}
        <div className="liquid-glass rounded-full px-6 py-2.5 mb-10">
          <span className="text-base font-medium text-white font-body">
            Our Process
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-heading italic text-white tracking-tight leading-[0.9] w-full">
          From idea to experience
        </h2>

        {/* Subtext */}
        <p className="mt-10 text-white/70 font-body font-light text-xl md:text-2xl max-w-3xl leading-relaxed">
          We take ideas and turn them into immersive digital experiences.
          From concept to execution, every detail is crafted to create impact,
          clarity, and presence.
        </p>

        {/* CTA */}
        <a
          href="#contact"
          className="liquid-glass-strong rounded-full px-8 py-4 mt-12 flex items-center gap-2 text-white font-body text-lg font-medium hover:bg-white/10 transition-colors"
        >
          Start a Project
          <ArrowUpRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
