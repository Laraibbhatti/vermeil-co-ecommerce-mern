import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="text-gray-100">

      {/* HERO */}
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522311842998-6b9f0fcf0b5a?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 text-center px-6 bg-black/40 p-8 rounded-lg">
          <h1 className="text-4xl md:text-6xl font-serif text-luxury">
            About Vermeil & Co
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-gray-200">
            Fine jewelry crafted with conscience, care, and timeless elegance.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section
        className="py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center bg-black/45 p-10 rounded-lg">
            <h2 className="text-3xl md:text-4xl font-serif text-luxury mb-6">
              Our Story
            </h2>
            <p className="text-gray-200 leading-relaxed mb-6">
              Vermeil & Co was founded to bring refined, ethical jewelry to
              modern collectors. Every piece blends exceptional craftsmanship
              with responsible sourcing.
            </p>
            <p className="text-gray-200 leading-relaxed">
              We believe jewelry should feel meaningful — designed to last,
              worn with purpose, and passed down through generations.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section
        className="py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="bg-black/40 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-luxury mb-3">
              Ethical Materials
            </h3>
            <p className="text-gray-200">
              Recycled gold and responsibly sourced gemstones.
            </p>
          </div>

          <div className="bg-black/40 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-luxury mb-3">
              Handcrafted Jewelry
            </h3>
            <p className="text-gray-200">
              Each piece is carefully crafted by expert jewelers.
            </p>
          </div>

          <div className="bg-black/40 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-luxury mb-3">
              Sustainable Packaging
            </h3>
            <p className="text-gray-200">
              Luxury presentation with minimal environmental impact.
            </p>
          </div>
        </div>
      </section>

      {/* TEAM – GEM BACKGROUND */}
      <section
        className="py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1617038260897-41a1f14f09aa?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-luxury">
              Meet the Team
            </h2>
            <p className="text-gray-200 mt-3">
              The minds behind our jewelry
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {[
              { name: 'Laraib', role: 'Founder & Creative Lead', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80' },
              { name: 'Marukh', role: 'Design & Brand Strategy', img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80' },
              { name: 'Maryam', role: 'Operations & Management', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80' },
            ].map(member => (
              <div key={member.name} className="text-center bg-black/40 p-6 rounded-lg">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-40 h-40 mx-auto rounded-full object-cover mb-4 border-2 border-luxury"
                />
                <h3 className="text-lg font-semibold text-luxury">{member.name}</h3>
                <p className="text-gray-300 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <h2 className="text-3xl md:text-4xl font-serif text-luxury mb-6">
          Discover Timeless Jewelry
        </h2>
        <p className="text-gray-200 mb-6">
          Crafted to be worn, cherished, and remembered.
        </p>
        <Link
          to="/products"
          className="bg-luxury text-black px-6 py-3 rounded font-semibold hover:bg-opacity-90"
        >
          Shop Now
        </Link>
      </section>

    </div>
  )
}
