const testimonials = [
  {
    quote: 'Clean, minimal, and powerful design.',
  },
  {
    quote: 'The experience feels premium from start to finish.',
  },
  {
    quote: 'Exactly the kind of presence we wanted.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 px-8 lg:px-20">
      {/* Section header */}
      <div className="text-center mb-24">
        <div className="inline-block liquid-glass rounded-full px-6 py-2.5 mb-10">
          <span className="text-base font-medium text-white font-body">
            What They Say
          </span>
        </div>
        <h2 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-heading italic text-white tracking-tight leading-[0.9]">
          Don&apos;t take our word for it.
        </h2>
      </div>

      {/* 3-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="liquid-glass rounded-2xl p-12 flex flex-col items-center justify-center text-center min-h-[250px]"
          >
            <p className="text-white/80 font-body font-light text-2xl md:text-3xl italic leading-relaxed">
              &ldquo;{t.quote}&rdquo;
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
