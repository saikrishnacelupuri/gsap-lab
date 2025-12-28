'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Transform3D({ title }) {
  const containerRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !boxRef.current) return;

    gsap.to(boxRef.current, {
      rotationX: 360,
      rotationY: 360,
      rotationZ: 360,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <div ref={containerRef} className="h-screen flex items-center justify-center" style={{ perspective: '1000px' }}>
      <div ref={boxRef} className="w-64 h-64 bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center rounded-lg shadow-2xl">
        <h3 className="text-3xl font-bold text-white">{title}</h3>
      </div>
    </div>
  );
}
