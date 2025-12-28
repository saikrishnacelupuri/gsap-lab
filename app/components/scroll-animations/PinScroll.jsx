'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PinScroll({ title, subtitle }) {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !textRef.current) return;

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: '+=200%',
      pin: true,
      pinSpacing: true,
    });

    gsap.to(textRef.current, {
      scale: 2,
      rotation: 360,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=200%',
        scrub: true,
      },
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <div ref={containerRef} className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 to-blue-900">
      <div ref={textRef} className="text-center">
        <h2 className="text-6xl md:text-8xl font-bold mb-4">{title}</h2>
        <p className="text-2xl text-gray-300">{subtitle}</p>
      </div>
    </div>
  );
}
