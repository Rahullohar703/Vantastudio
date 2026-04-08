import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import BlurText from './BlurText';

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{ minHeight: '100vh' }}
    >
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero_bg.jpeg"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={HERO_VIDEO_URL} type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 z-[1]" />

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[2] pointer-events-none"
        style={{
          height: '300px',
          background: 'linear-gradient(to bottom, transparent, black)',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center text-center w-full px-8 lg:px-20"
        style={{ paddingTop: '200px', paddingBottom: '100px', minHeight: '100vh' }}
      >
        {/* Badge */}
        <div className="liquid-glass rounded-full px-2 py-2 flex items-center gap-3 mb-12">
          <span className="bg-white text-black rounded-full px-5 py-2 text-base font-semibold font-body">
            New
          </span>
          <span className="text-white text-base font-body pr-4">
            A new era of digital expression
          </span>
        </div>

        {/* Main heading */}
        <BlurText
          text="We create digital experiences that feel alive"
          delay={100}
          direction="bottom"
          className="text-7xl md:text-8xl lg:text-9xl font-heading italic text-foreground leading-[0.85] w-full tracking-[-2px]"
        />

        {/* Subtext */}
        <motion.p
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 text-xl md:text-2xl text-white/80 font-body font-light leading-relaxed max-w-3xl"
        >
          A creative studio crafting immersive, high-end digital experiences for
          brands that want to stand out
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex items-center gap-6 mt-12"
        >
          <a
            href="#work"
            className="liquid-glass-strong rounded-full px-8 py-4 flex items-center gap-2 text-white font-body text-lg font-medium hover:bg-white/10 transition-colors"
          >
            View Work
            <ArrowUpRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 text-white font-body text-lg font-medium hover:text-white/80 transition-colors"
          >
            Start a Project
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Trust line */}
        <div className="mt-auto pt-24 flex flex-col items-center gap-6">
          <div className="liquid-glass rounded-full px-6 py-2.5">
            <span className="text-base font-medium text-white font-body">
              Selected projects across industries
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
