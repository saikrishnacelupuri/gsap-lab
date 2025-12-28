'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxScroll({ images }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const layers = containerRef.current.querySelectorAll('.parallax-layer');

    layers.forEach((layer, index) => {
      const speed = (index + 1) * 0.3;

      gsap.to(layer, {
        yPercent: -50 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <div ref={containerRef} className="relative h-[150vh] overflow-hidden">
      {images.map((img, i) => (
        <div
          key={i}
          className="parallax-layer absolute inset-0 flex items-center justify-center"
          style={{ zIndex: images.length - i }}
        >
          <Image
            src={img}
            alt={`Parallax layer ${i + 1}`}
            width={1200}
            height={800}
            className="w-full h-full object-cover opacity-80"
          />
        </div>
      ))}
    </div>
  );
}
