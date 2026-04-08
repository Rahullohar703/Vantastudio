import { Gem, Sparkles, Eye, Infinity } from 'lucide-react';

const features = [
  {
    icon: Gem,
    title: 'Intentional design',
    body: 'Every element has a purpose.',
  },
  {
    icon: Sparkles,
    title: 'Premium execution',
    body: 'Built to feel refined and high-end.',
  },
  {
    icon: Eye,
    title: 'Experience focused',
    body: 'Not just visuals — but how it feels to use.',
  },
  {
    icon: Infinity,
    title: 'Timeless approach',
    body: 'Design that stays relevant beyond trends.',
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-32 px-8 lg:px-20">
      {/* Section header */}
      <div className="text-center mb-24">
        <div className="inline-block liquid-glass rounded-full px-6 py-2.5 mb-10">
          <span className="text-base font-medium text-white font-body">Why Us</span>
        </div>
        <h2 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-heading italic text-white tracking-tight leading-[0.9]">
          The difference is in the details
        </h2>
      </div>

      {/* 4-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feat) => (
          <div
            key={feat.title}
            className="liquid-glass rounded-2xl p-10 flex flex-col gap-5"
          >
            <div className="liquid-glass-strong rounded-full w-14 h-14 flex items-center justify-center">
              <feat.icon className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-white font-body font-medium text-xl">
              {feat.title}
            </h3>
            <p className="text-white/70 font-body font-light text-lg leading-relaxed">
              {feat.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
