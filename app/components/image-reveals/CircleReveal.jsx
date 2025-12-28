'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function CircleReveal({ src, alt, className = '' }) {
  const imageRef = useRef(null);

  useEffect(() => {
    if (!imageRef.current) return;

    gsap.fromTo(
      imageRef.current,
      {
        clipPath: 'circle(0% at 50% 50%)',
        scale: 1.2,
        opacity: 0.6,
      },
      {
        clipPath: 'circle(100% at 50% 50%)',
        scale: 1,
        opacity: 1,
        duration: 2.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        ref={imageRef}
        src={src}
        alt={alt}
        width={1200}
        height={800}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
