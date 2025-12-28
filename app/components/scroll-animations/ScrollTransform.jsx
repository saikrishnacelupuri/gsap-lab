'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollTransform({ items }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll('.transform-item');

    elements.forEach((el, i) => {
      const transforms = [
        { rotation: 360, x: 200 },
        { skewY: 20, scale: 1.3 },
        { rotationY: 180, z: -200 },
        { scaleX: 2, scaleY: 0.5 },
      ];

      gsap.fromTo(
        el,
        { opacity: 0, ...transforms[i % transforms.length] },
        {
          opacity: 1,
          rotation: 0,
          x: 0,
          skewY: 0,
          scale: 1,
          scaleX: 1,
          scaleY: 1,
          rotationY: 0,
          z: 0,
          duration: 1,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'top 20%',
            scrub: true,
          },
        }
      );
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <div ref={containerRef} className="space-y-[50vh]" style={{ perspective: '1000px' }}>
      {items.map((item, i) => (
        <div
          key={i}
          className="transform-item h-64 bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center rounded-lg"
        >
          <h3 className="text-4xl font-bold text-white">{item}</h3>
        </div>
      ))}
    </div>
  );
}
