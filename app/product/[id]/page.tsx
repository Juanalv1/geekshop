'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getProductById, products } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/ProductCard';

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const product = getProductById(params.id as string);

  useEffect(() => {
    if (!product) {
      router.push('/shop');
    }
  }, [product, router]);

  if (!product) {
    return null;
  }

  const handleAddToCart = () => {
    setIsAdding(true);
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setTimeout(() => {
      setIsAdding(false);
    }, 500);
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      mangas: 'from-neon-cyan to-accent-cyan',
      comics: 'from-neon-magenta to-accent-pink',
      books: 'from-neon-yellow to-neon-cyan',
      figures: 'from-accent-cyan to-neon-magenta',
      ropa: 'from-neon-magenta to-neon-yellow',
      merch: 'from-accent-pink to-neon-yellow',
    };
    return colors[category] || 'from-neon-cyan to-neon-magenta';
  };

  const getCategoryEmoji = (category: string): string => {
    const emojis: Record<string, string> = {
      mangas: '📚',
      comics: '💥',
      books: '📖',
      figures: '🤖',
      ropa: '👕',
      merch: '🛍️',
    };
    return emojis[category] || '🎮';
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-text-secondary">
          <Link href="/" className="hover:text-neon-cyan transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-neon-cyan transition-colors">
            Tienda
          </Link>
          <span>/</span>
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-neon-cyan transition-colors capitalize"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-text-primary">{product.name}</span>
        </div>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Product Image */}
          <div
            className="relative bg-bg-card border-2 border-neon-cyan/30 rounded-2xl p-12 flex items-center justify-center overflow-hidden"
            style={{ animation: 'fade-in-up 0.6s ease-out' }}
          >
            {/* Background Decorations */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `
                  linear-gradient(to right, rgba(0, 255, 255, 0.1) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: '30px 30px',
              }} />
            </div>

            {/* Large Product Emoji */}
            <div className={`relative w-80 h-80 bg-gradient-to-br ${getCategoryColor(product.category)} rounded-full flex items-center justify-center transform hover:scale-110 hover:rotate-12 transition-all duration-500 shadow-[0_0_50px_rgba(0,255,255,0.3)]`}>
              <span className="text-[200px]">{getCategoryEmoji(product.category)}</span>
            </div>

            {/* Featured Badge */}
            {product.featured && (
              <div className="absolute top-6 right-6 px-4 py-2 bg-gradient-to-r from-neon-magenta to-accent-pink rounded-full pixel-font text-sm text-bg-dark animate-pulse">
                FEATURED
              </div>
            )}
          </div>

          {/* Product Info */}
          <div style={{ animation: 'fade-in-up 0.6s ease-out 0.2s both' }}>
            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-bg-card border-2 border-neon-cyan rounded-full text-sm font-bold text-neon-cyan uppercase tracking-wider">
                {product.category}
              </span>
            </div>

            {/* Product Name */}
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mb-6">
              <span className="pixel-font text-5xl text-neon-cyan">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.stock > 0 ? (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-text-secondary">
                    {product.stock > 10 ? 'En Stock' : `¡Solo ${product.stock} disponibles!`}
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span className="text-red-500 font-bold">Agotado</span>
                </div>
              )}
            </div>

            {/* Description */}
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-text-primary mb-3 uppercase tracking-wider">
                Cantidad
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 bg-bg-card border-2 border-neon-cyan/50 hover:border-neon-cyan rounded-lg flex items-center justify-center text-neon-cyan hover:bg-neon-cyan/10 transition-all text-xl font-bold"
                >
                  -
                </button>
                <span className="w-16 text-center text-2xl font-bold text-text-primary">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="w-12 h-12 bg-bg-card border-2 border-neon-cyan/50 hover:border-neon-cyan rounded-lg flex items-center justify-center text-neon-cyan hover:bg-neon-cyan/10 transition-all text-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || isAdding}
                className={`flex-1 px-8 py-5 bg-gradient-to-r ${getCategoryColor(product.category)} text-bg-dark font-bold uppercase tracking-wider rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-lg ${
                  isAdding ? 'scale-110' : ''
                }`}
              >
                {isAdding ? '✓ ¡Agregado al Carrito!' : product.stock === 0 ? 'Agotado' : 'Agregar al Carrito'}
              </button>
              <Link
                href="/shop"
                className="px-8 py-5 border-2 border-neon-cyan text-neon-cyan font-bold uppercase tracking-wider rounded-xl hover:bg-neon-cyan/10 transition-all duration-300 text-center"
              >
                Seguir Comprando
              </Link>
            </div>

            {/* Product Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-bg-card border border-neon-cyan/20 rounded-lg">
                <div className="text-2xl mb-2">🚚</div>
                <div className="text-sm font-bold text-text-primary">Envío Rápido</div>
                <div className="text-xs text-text-secondary">Entrega en 2-3 días</div>
              </div>
              <div className="p-4 bg-bg-card border border-neon-magenta/20 rounded-lg">
                <div className="text-2xl mb-2">🔒</div>
                <div className="text-sm font-bold text-text-primary">Pago Seguro</div>
                <div className="text-xs text-text-secondary">100% protegido</div>
              </div>
              <div className="p-4 bg-bg-card border border-neon-yellow/20 rounded-lg">
                <div className="text-2xl mb-2">↩️</div>
                <div className="text-sm font-bold text-text-primary">Devoluciones Fáciles</div>
                <div className="text-xs text-text-secondary">Garantía de 30 días</div>
              </div>
              <div className="p-4 bg-bg-card border border-accent-cyan/20 rounded-lg">
                <div className="text-2xl mb-2">✨</div>
                <div className="text-sm font-bold text-text-primary">Auténtico</div>
                <div className="text-xs text-text-secondary">100% original</div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="pixel-font text-3xl text-center mb-12">
              <span className="text-neon-cyan">PRODUCTOS</span>
              <span className="text-text-primary"> RELACIONADOS</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
