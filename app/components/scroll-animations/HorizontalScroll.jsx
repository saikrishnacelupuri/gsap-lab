'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalScroll({ images }) {
  const containerRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !scrollRef.current) return;

    gsap.to(scrollRef.current, {
      x: () => -(scrollRef.current.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: () => '+=' + (scrollRef.current.scrollWidth - window.innerWidth),
      },
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <div ref={containerRef} className="overflow-hidden">
      <div ref={scrollRef} className="flex gap-8 w-fit px-8">
        {images.map((image, i) => (
          <div
            key={i}
            className="h-section w-[70vw] h-[80vh] flex-shrink-0 relative rounded-2xl overflow-hidden"
          >
            <Image
              src={image}
              alt={`Horizontal scroll ${i + 1}`}
              fill
              className="object-cover"
            />
            <div className="absolute bottom-8 left-8">
              <span className="text-white text-6xl font-bold drop-shadow-2xl">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
