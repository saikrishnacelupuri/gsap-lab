import ParallaxScroll from '../../components/scroll-animations/ParallaxScroll';
import HorizontalScroll from '../../components/scroll-animations/HorizontalScroll';
import PinScroll from '../../components/scroll-animations/PinScroll';
import ProgressScroll from '../../components/scroll-animations/ProgressScroll';
import ZoomScroll from '../../components/scroll-animations/ZoomScroll';
import Transform3D from '../../components/scroll-animations/Transform3D';
import ScrollTransform from '../../components/scroll-animations/ScrollTransform';

export default function ScrollAnimations() {
  const parallaxImages = [
    '/images/ruido-98-PNBGRgJs0xs-unsplash.jpg',
    '/images/asif-aether-VeNxyfTJBFc-unsplash.jpg',
    '/images/dmitry-goykolov-X8Vo9rGVPS8-unsplash.jpg',
    '/images/mymind-tZCrFpSNiIQ-unsplash.jpg',
  ];

  const horizontalImages = [
    '/images/dmitry-goykolov-X8Vo9rGVPS8-unsplash.jpg',
    '/images/lightscape-LtnPejWDSAY-unsplash.jpg',
    '/images/milad-fakurian-nY14Fs8pxT8-unsplash.jpg',
    '/images/planet-volumes-6-l7F0NVdPg-unsplash.jpg',
    '/images/ruido-98-t5ADLD-gqWM-unsplash.jpg',
    '/images/mymind-wHJ5L9KGTl4-unsplash.jpg',
    '/images/tom-winckels-I7oLRdM9YIw-unsplash.jpg',
  ];

  const transformItems = [
    'Rotate Transform',
    'Skew Transform',
    '3D Rotate',
    'Scale Transform',
  ];

  return (
    <div className="bg-black text-white pt-20">
      {/* Hero */}
      <div className="min-h-screen flex items-center justify-center px-8">
        <div className="max-w-6xl text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-8">
            Scroll-Based Animations
          </h1>
          <p className="text-xl md:text-2xl text-gray-400">
            Scroll down to experience GSAP ScrollTrigger magic
          </p>
        </div>
      </div>

      {/* 01. Parallax Scroll */}
      <section className="mb-32">
        <div className="max-w-6xl mx-auto px-8 mb-8">
          <div className="text-sm text-gray-500 uppercase tracking-wider">
            01. Parallax Layers
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Multiple layers moving at different speeds
            </span>
          </div>
        </div>
        <ParallaxScroll images={parallaxImages} />
      </section>

      {/* 02. Horizontal Scroll */}
      <section className="mb-32">
        <div className="max-w-6xl mx-auto px-8 mb-8">
          <div className="text-sm text-gray-500 uppercase tracking-wider">
            02. Horizontal Scroll
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Sections scroll horizontally while pinned
            </span>
          </div>
        </div>
        <HorizontalScroll images={horizontalImages} />
      </section>

      {/* 03. Pin & Scale */}
      <section className="mb-32">
        <div className="max-w-6xl mx-auto px-8 mb-8">
          <div className="text-sm text-gray-500 uppercase tracking-wider">
            03. Pin & Transform
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Element pins and transforms while scrolling
            </span>
          </div>
        </div>
        <PinScroll title="PINNED" subtitle="Scroll to rotate and scale" />
      </section>

      {/* 04. Scroll Progress */}
      <section className="mb-32">
        <div className="max-w-6xl mx-auto px-8 mb-8">
          <div className="text-sm text-gray-500 uppercase tracking-wider">
            04. Scroll Progress Indicator
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Visual progress bar tied to scroll position
            </span>
          </div>
        </div>
        <ProgressScroll />
      </section>

      {/* 05. Zoom on Scroll */}
      <section className="mb-32">
        <div className="max-w-6xl mx-auto px-8 mb-8">
          <div className="text-sm text-gray-500 uppercase tracking-wider">
            05. Zoom on Scroll
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Image scales as you scroll
            </span>
          </div>
        </div>
        <ZoomScroll
          image="/images/asif-aether-VeNxyfTJBFc-unsplash.jpg"
          title="ZOOM"
        />
        <div className="h-[50vh]" />
        <ZoomScroll
          image="/images/mymind-wHJ5L9KGTl4-unsplash.jpg"
          title="SCALE"
        />
      </section>

      {/* 06. 3D Rotation */}
      <section className="mb-32">
        <div className="max-w-6xl mx-auto px-8 mb-8">
          <div className="text-sm text-gray-500 uppercase tracking-wider">
            06. 3D Rotation on Scroll
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Object rotates in 3D space
            </span>
          </div>
        </div>
        <Transform3D title="3D" />
      </section>

      {/* 07. Scroll Transforms */}
      <section className="mb-32">
        <div className="max-w-6xl mx-auto px-8 mb-16">
          <div className="text-sm text-gray-500 uppercase tracking-wider">
            07. Multiple Transform Types
            <span className="block text-xs text-gray-600 mt-1 normal-case">
              Different transforms scrubbed to scroll
            </span>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-8">
          <ScrollTransform items={transformItems} />
        </div>
      </section>

      {/* Spacer for footer reveal */}
      <div className="h-screen" />
    </div>
  );
}
