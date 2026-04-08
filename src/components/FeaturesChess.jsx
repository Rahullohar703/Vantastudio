import feature1 from '../assets/feature-1.gif';
import feature2 from '../assets/feature-2.gif';

const rows = [
  {
    title: 'Designed to captivate',
    body: 'Every element is built to create a strong first impression and hold attention.',
    button: 'Learn more',
    image: feature1,
    reverse: false,
  },
  {
    title: 'Built with precision',
    body: 'Clean structure, smooth interactions, and thoughtful design that feels effortless.',
    button: 'See how it works',
    image: feature2,
    reverse: true,
  },
];

export default function FeaturesChess() {
  return (
    <section id="services" className="py-32 px-8 lg:px-20">
      {/* Section header */}
      <div className="text-center mb-24">
        <div className="inline-block liquid-glass rounded-full px-6 py-2.5 mb-10">
          <span className="text-base font-medium text-white font-body">
            Capabilities
          </span>
        </div>
        <h2 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-heading italic text-white tracking-tight leading-[0.9]">
          Crafted for impact
        </h2>
      </div>

      {/* Rows */}
      <div className="flex flex-col gap-32">
        {rows.map((row, i) => (
          <div
            key={i}
            className={`flex flex-col ${
              row.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
            } items-center gap-16`}
          >
            {/* Text content */}
            <div className="flex-1 flex flex-col gap-8">
              <h3 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white leading-[0.95]">
                {row.title}
              </h3>
              <p className="text-white/70 font-body font-light text-xl md:text-2xl leading-relaxed">
                {row.body}
              </p>
              <div>
                <a
                  href="#learn-more"
                  className="liquid-glass-strong rounded-full px-8 py-4 inline-flex items-center gap-2 text-white font-body text-lg font-medium hover:bg-white/10 transition-colors"
                >
                  {row.button}
                </a>
              </div>
            </div>

            {/* Image */}
            <div className="flex-1 liquid-glass rounded-2xl overflow-hidden">
              <img
                src={row.image}
                alt={row.title}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
