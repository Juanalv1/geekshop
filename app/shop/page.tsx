'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { products, categories, Category } from '@/lib/products';

function ShopContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') as Category | null;

  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>(
    categoryParam || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="pixel-font text-4xl md:text-5xl mb-4">
            <span className="text-neon-cyan">TIENDA</span>
            <span className="text-text-primary"> COMPLETA</span>
          </h1>
          <p className="text-text-secondary text-lg">
            Descubre {filteredProducts.length} productos increíbles
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 max-w-2xl mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 pl-14 bg-bg-card border-2 border-neon-cyan/50 rounded-xl text-text-primary placeholder:text-text-secondary focus:border-neon-cyan focus:outline-none transition-all"
            />
            <svg
              className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neon-cyan"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id as Category | 'all')}
                  className={`px-6 py-3 rounded-lg font-bold uppercase tracking-wider transition-all duration-300 border-2 ${
                    isActive
                      ? 'bg-gradient-to-r from-neon-cyan to-neon-magenta text-bg-dark border-transparent shadow-[0_0_20px_rgba(0,255,255,0.5)]'
                      : 'bg-bg-card border-neon-cyan/30 text-text-secondary hover:border-neon-cyan hover:text-neon-cyan'
                  }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-8xl mb-6 opacity-30">🔍</div>
            <h3 className="text-2xl font-bold text-text-primary mb-2">
              No se encontraron productos
            </h3>
            <p className="text-text-secondary mb-6">
              Intenta ajustar tu búsqueda o filtros
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-magenta text-bg-dark font-bold rounded-lg hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all duration-300"
            >
              Limpiar Filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-neon-cyan text-2xl pixel-font">CARGANDO...</div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
