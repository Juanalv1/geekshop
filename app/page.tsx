import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts, categories } from '@/lib/products';

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16 md:pt-0">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }} />
        </div>

        {/* Floating Shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-neon-cyan/10 rounded-full blur-3xl animate-[float_6s_ease-in-out_infinite]" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-neon-magenta/10 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]" style={{ animationDelay: '2s' }} />
        <div className="absolute top-40 right-20 w-24 h-24 bg-neon-yellow/10 rounded-full blur-3xl animate-[float_7s_ease-in-out_infinite]" style={{ animationDelay: '4s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          {/* Main Heading */}
          <div className="mb-8" style={{ animation: 'fade-in-up 0.8s ease-out' }}>
            <h1 className="pixel-font text-4xl sm:text-5xl md:text-7xl mb-6">
              <span className="text-neon-cyan neon-text">SUBE</span>
              <span className="text-text-primary"> DE </span>
              <span className="text-neon-magenta neon-text">NIVEL</span>
              <br />
              <span className="text-neon-yellow neon-text">TU COLECCIÓN</span>
            </h1>
            <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto font-bold tracking-wide" style={{ animation: 'fade-in-up 0.8s ease-out 0.2s both' }}>
              Mangas, cómics, figuras y merchandising exclusivo para verdaderos geeks
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16" style={{ animation: 'fade-in-up 0.8s ease-out 0.4s both' }}>
            <Link
              href="/shop"
              className="px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-magenta text-bg-dark font-bold uppercase tracking-wider rounded-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.6)] transition-all duration-300 transform hover:scale-105"
            >
              Explorar Tienda
            </Link>
            <Link
              href="/shop?category=mangas"
              className="px-8 py-4 border-2 border-neon-cyan text-neon-cyan font-bold uppercase tracking-wider rounded-lg hover:bg-neon-cyan/10 transition-all duration-300"
            >
              Ver Mangas
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto" style={{ animation: 'fade-in-up 0.8s ease-out 0.6s both' }}>
            <div className="p-6 bg-bg-card border border-neon-cyan/20 rounded-lg hover:border-neon-cyan/50 transition-all">
              <div className="text-3xl mb-2">📚</div>
              <div className="pixel-font text-2xl text-neon-cyan mb-1">500+</div>
              <div className="text-sm text-text-secondary">Títulos</div>
            </div>
            <div className="p-6 bg-bg-card border border-neon-magenta/20 rounded-lg hover:border-neon-magenta/50 transition-all">
              <div className="text-3xl mb-2">⚡</div>
              <div className="pixel-font text-2xl text-neon-magenta mb-1">24H</div>
              <div className="text-sm text-text-secondary">Envío</div>
            </div>
            <div className="p-6 bg-bg-card border border-neon-yellow/20 rounded-lg hover:border-neon-yellow/50 transition-all">
              <div className="text-3xl mb-2">🎮</div>
              <div className="pixel-font text-2xl text-neon-yellow mb-1">10K+</div>
              <div className="text-sm text-text-secondary">Coleccionistas</div>
            </div>
            <div className="p-6 bg-bg-card border border-accent-cyan/20 rounded-lg hover:border-accent-cyan/50 transition-all">
              <div className="text-3xl mb-2">⭐</div>
              <div className="pixel-font text-2xl text-accent-cyan mb-1">4.9</div>
              <div className="text-sm text-text-secondary">Calificación</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-neon-cyan rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-neon-cyan rounded-full" />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-bg-card/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="pixel-font text-3xl md:text-4xl text-center mb-12 text-neon-cyan">
            EXPLORA POR CATEGORÍA
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                href={category.id === 'all' ? '/shop' : `/shop?category=${category.id}`}
                className="group p-6 bg-bg-dark border-2 border-neon-cyan/20 rounded-xl hover:border-neon-cyan transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] text-center"
                style={{ animation: `fade-in-up 0.6s ease-out ${index * 0.1}s both` }}
              >
                <div className="text-5xl mb-3 transform group-hover:scale-125 transition-transform duration-300">
                  {category.icon}
                </div>
                <div className="font-bold text-text-primary group-hover:text-neon-cyan transition-colors uppercase tracking-wider text-sm">
                  {category.name}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="pixel-font text-3xl md:text-4xl mb-4">
              <span className="text-neon-magenta">PRODUCTOS</span>
              <span className="text-text-primary"> DESTACADOS</span>
            </h2>
            <p className="text-text-secondary text-lg">Tesoros seleccionados para verdaderos coleccionistas</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/shop"
              className="inline-block px-8 py-4 border-2 border-neon-cyan text-neon-cyan font-bold uppercase tracking-wider rounded-lg hover:bg-neon-cyan/10 transition-all duration-300 hover:scale-105"
            >
              Ver Todos los Productos
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-bg-card via-bg-dark to-bg-card border-y-2 border-neon-cyan/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-6">🎯</div>
          <h2 className="pixel-font text-2xl md:text-3xl mb-4 text-neon-cyan">
            ÚNETE AL GREMIO
          </h2>
          <p className="text-text-secondary mb-8 text-lg">
            Obtén ofertas exclusivas, acceso anticipado a artículos raros y noticias geek
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 px-6 py-4 bg-bg-dark border-2 border-neon-cyan/50 rounded-lg text-text-primary placeholder:text-text-secondary focus:border-neon-cyan focus:outline-none transition-colors"
            />
            <button className="px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-magenta text-bg-dark font-bold uppercase tracking-wider rounded-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.6)] transition-all duration-300">
              Suscribirse
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-bg-dark border-t-2 border-neon-cyan/30">
        <div className="max-w-7xl mx-auto text-center">
          <div className="pixel-font text-2xl mb-4">
            <span className="text-neon-cyan">GEEK</span>
            <span className="text-neon-magenta">SHOP</span>
          </div>
          <p className="text-text-secondary text-sm mb-6">
            Sube de Nivel Tu Colección © 2025
          </p>
          <div className="flex justify-center gap-6 text-text-secondary">
            <a href="#" className="hover:text-neon-cyan transition-colors">Twitter</a>
            <a href="#" className="hover:text-neon-magenta transition-colors">Instagram</a>
            <a href="#" className="hover:text-neon-yellow transition-colors">Discord</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
