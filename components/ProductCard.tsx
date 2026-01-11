'use client';

import Link from 'next/link';
import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 500);
  };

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
    <Link href={`/product/${product.id}`}>
      <div
        className="group relative bg-bg-card border-2 border-neon-cyan/20 rounded-xl overflow-hidden hover:border-neon-cyan transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] cursor-pointer"
        style={{
          animation: `fade-in-up 0.6s ease-out ${index * 0.1}s both`,
        }}
      >
        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-3 left-3 z-10 px-3 py-1 bg-gradient-to-r from-neon-magenta to-accent-pink rounded-full pixel-font text-xs text-bg-dark animate-pulse">
            HOT
          </div>
        )}

        {/* Stock Badge */}
        {product.stock < 10 && product.stock > 0 && (
          <div className="absolute top-3 right-3 z-10 px-3 py-1 bg-neon-yellow/90 rounded-full text-xs font-bold text-bg-dark">
            ¡Solo {product.stock} disponibles!
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute top-3 right-3 z-10 px-3 py-1 bg-red-500 rounded-full text-xs font-bold text-white">
            Agotado
          </div>
        )}

        {/* Image Container */}
        <div className="relative h-64 bg-gradient-to-br from-bg-dark to-bg-card overflow-hidden">
          {/* Placeholder with emoji - in real app would use actual images */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-32 h-32 bg-gradient-to-br ${getCategoryColor(product.category)} rounded-full flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
              <span className="text-7xl">{getCategoryEmoji(product.category)}</span>
            </div>
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Diagonal Lines Decoration */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-neon-cyan/20 to-transparent transform rotate-45 translate-x-10 -translate-y-10 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-300" />
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Category Tag */}
          <div className="mb-2">
            <span className="inline-block px-3 py-1 bg-bg-dark border border-neon-cyan/50 rounded-full text-xs font-bold text-neon-cyan uppercase tracking-wider">
              {product.category}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-lg text-text-primary mb-2 line-clamp-2 group-hover:text-neon-cyan transition-colors">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-text-secondary mb-4 line-clamp-2">
            {product.description}
          </p>

          {/* Price and Action */}
          <div className="flex items-center justify-between">
            <div>
              <span className="pixel-font text-2xl text-neon-cyan">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0 || isAdding}
              className={`px-5 py-2 bg-gradient-to-r ${getCategoryColor(product.category)} text-bg-dark font-bold rounded-lg transition-all duration-300 transform hover:scale-110 hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                isAdding ? 'scale-125' : ''
              }`}
            >
              {isAdding ? '✓' : product.stock === 0 ? 'Agotado' : 'Agregar'}
            </button>
          </div>
        </div>

        {/* Corner Accent */}
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-neon-magenta/20 to-transparent transform -rotate-45 -translate-x-8 translate-y-8 group-hover:-translate-x-6 group-hover:translate-y-6 transition-transform duration-300" />
      </div>
    </Link>
  );
}
