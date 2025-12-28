import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-8">
      <div className="max-w-6xl text-center">
        <h1 className="text-7xl md:text-9xl font-bold mb-6 tracking-tight">
          CRAFT
        </h1>
        <p className="text-2xl md:text-3xl text-gray-400 mb-16 max-w-3xl mx-auto">
          A collection of animation resources for design engineers
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <Link
            href="/text"
            className="group px-8 py-4 border border-white/20 rounded-lg hover:bg-white hover:text-black transition-all duration-300 min-w-[200px]"
          >
            <span className="text-lg uppercase tracking-wider">Text Reveals</span>
          </Link>
          <Link
            href="/image"
            className="group px-8 py-4 border border-white/20 rounded-lg hover:bg-white hover:text-black transition-all duration-300 min-w-[200px]"
          >
            <span className="text-lg uppercase tracking-wider">Image Reveals</span>
          </Link>
          <Link
            href="/scroll"
            className="group px-8 py-4 border border-white/20 rounded-lg hover:bg-white hover:text-black transition-all duration-300 min-w-[200px]"
          >
            <span className="text-lg uppercase tracking-wider">Scroll Animations</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
