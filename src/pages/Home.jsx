import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      {/* Hero section */}
      <header className="relative h-[78vh] md:h-[86vh] overflow-hidden">

        {/* Background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={(e) => console.log('Video error:', e)}
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Hero content — VERY CLOSE TO BOTTOM (not touching) */}
        <div className="relative z-10 h-full flex items-end justify-center pb-2 md:pb-3">
          <div className="w-full max-w-2xl bg-black/60 px-4 py-5 text-center rounded-md">
            <h1 className="text-3xl md:text-5xl font-serif text-luxury leading-tight">
              Welcome to our shop
            </h1>
            <p className="text-gray-300 mt-2 text-sm md:text-base">
              Vermeil & Co — sustainable fine jewelry crafted with conscience and care.
              Discover heirloom-quality pieces that honour the planet.
            </p>
            <div className="mt-4">
              <Link
                to="/products"
                className="bg-luxury text-black px-5 py-2 rounded font-semibold text-sm"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>

      </header>
    </div>
  )
}
