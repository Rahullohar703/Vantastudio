import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

export default function BlurText({
  text = '',
  delay = 200,
  className = '',
  direction = 'bottom',
  splitBy = 'words',
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const elements = splitBy === 'words' ? text.split(' ') : text.split('');

  const yStart = direction === 'bottom' ? 50 : direction === 'top' ? -50 : 0;

  return (
    <p ref={ref} className={className}>
      {elements.map((el, i) => (
        <motion.span
          key={i}
          initial={{ filter: 'blur(10px)', opacity: 0, y: yStart }}
          animate={
            inView
              ? [
                  { filter: 'blur(5px)', opacity: 0.5, y: -5 },
                  { filter: 'blur(0px)', opacity: 1, y: 0 },
                ]
              : { filter: 'blur(10px)', opacity: 0, y: yStart }
          }
          transition={{
            duration: 0.35,
            delay: i * (delay / 1000),
            times: [0, 0.5, 1],
          }}
          style={{ display: 'inline-block', willChange: 'transform, filter, opacity' }}
          className={splitBy === 'words' ? 'mr-[0.25em]' : ''}
        >
          {el}
        </motion.span>
      ))}
    </p>
  );
}
