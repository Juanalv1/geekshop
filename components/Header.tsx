'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Cart from './Cart';

export default function Header() {
  const { getTotalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-bg-card/80 backdrop-blur-xl border-b-2 border-neon-cyan/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-neon-cyan to-neon-magenta rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl">🎮</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="pixel-font text-lg text-neon-cyan group-hover:text-neon-magenta transition-colors duration-300">
                  GEEK<span className="text-neon-magenta group-hover:text-neon-cyan">SHOP</span>
                </h1>
                <p className="text-xs text-text-secondary -mt-1">Sube de Nivel Tu Colección</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className="text-sm font-bold uppercase tracking-wider text-text-secondary hover:text-neon-cyan transition-colors duration-300 relative group"
              >
                Inicio
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-cyan group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/shop"
                className="text-sm font-bold uppercase tracking-wider text-text-secondary hover:text-neon-cyan transition-colors duration-300 relative group"
              >
                Tienda
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-cyan group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/shop?category=mangas"
                className="text-sm font-bold uppercase tracking-wider text-text-secondary hover:text-neon-magenta transition-colors duration-300 relative group"
              >
                Mangas
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-magenta group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/shop?category=comics"
                className="text-sm font-bold uppercase tracking-wider text-text-secondary hover:text-neon-yellow transition-colors duration-300 relative group"
              >
                Cómics
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-yellow group-hover:w-full transition-all duration-300"></span>
              </Link>
            </nav>

            {/* Cart Button */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-3 bg-bg-dark border-2 border-neon-cyan hover:border-neon-magenta rounded-lg transition-all duration-300 hover:scale-110 group"
              >
                <svg
                  className="w-6 h-6 text-neon-cyan group-hover:text-neon-magenta transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-neon-magenta text-bg-dark rounded-full flex items-center justify-center text-xs font-bold pixel-font animate-pulse">
                    {getTotalItems()}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-3 bg-bg-dark border-2 border-neon-cyan rounded-lg"
              >
                <svg
                  className="w-6 h-6 text-neon-cyan"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3 border-t border-neon-cyan/30">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-bold uppercase tracking-wider text-text-secondary hover:text-neon-cyan transition-colors"
              >
                Inicio
              </Link>
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-bold uppercase tracking-wider text-text-secondary hover:text-neon-cyan transition-colors"
              >
                Tienda
              </Link>
              <Link
                href="/shop?category=mangas"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-bold uppercase tracking-wider text-text-secondary hover:text-neon-magenta transition-colors"
              >
                Mangas
              </Link>
              <Link
                href="/shop?category=comics"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-bold uppercase tracking-wider text-text-secondary hover:text-neon-yellow transition-colors"
              >
                Cómics
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Cart Sidebar */}
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
