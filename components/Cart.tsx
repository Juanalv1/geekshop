'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Cart Sidebar */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-96 bg-bg-card border-l-2 border-neon-cyan z-50 flex flex-col overflow-hidden animate-[slide-in-right_0.3s_ease-out]">
        {/* Header */}
        <div className="p-6 border-b-2 border-neon-cyan/30 bg-bg-dark">
          <div className="flex justify-between items-center">
            <h2 className="pixel-font text-lg text-neon-cyan">CARRITO</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-neon-cyan/10 rounded-lg transition-colors"
            >
              <svg
                className="w-6 h-6 text-text-secondary hover:text-neon-cyan transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-text-secondary text-lg mb-2">Tu carrito está vacío</p>
              <p className="text-sm text-text-secondary/60">¡Agrega algunos productos para comenzar!</p>
              <div className="mt-8 text-6xl opacity-30">🛒</div>
            </div>
          ) : (
            <>
              {cart.map((item, index) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-bg-dark rounded-lg border border-neon-cyan/20 hover:border-neon-cyan/50 transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-neon-cyan/20 to-neon-magenta/20 rounded-lg flex items-center justify-center overflow-hidden">
                    <span className="text-3xl">{getCategoryEmoji(item.category)}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm text-text-primary truncate mb-1">
                      {item.name}
                    </h3>
                    <p className="text-neon-cyan font-bold text-sm mb-2">
                      ${item.price.toFixed(2)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 bg-bg-card border border-neon-cyan/50 hover:border-neon-cyan rounded flex items-center justify-center text-neon-cyan hover:bg-neon-cyan/10 transition-all"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-bold text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 bg-bg-card border border-neon-cyan/50 hover:border-neon-cyan rounded flex items-center justify-center text-neon-cyan hover:bg-neon-cyan/10 transition-all"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-text-secondary hover:text-neon-magenta transition-colors p-2"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="w-full py-2 text-sm text-text-secondary hover:text-neon-magenta transition-colors"
              >
                Vaciar Carrito
              </button>
            </>
          )}
        </div>

        {/* Footer - Total & Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t-2 border-neon-cyan/30 bg-bg-dark space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary font-bold">TOTAL</span>
              <span className="pixel-font text-xl text-neon-cyan">
                ${getTotalPrice().toFixed(2)}
              </span>
            </div>

            <button className="w-full py-4 bg-gradient-to-r from-neon-cyan to-neon-magenta text-bg-dark font-bold uppercase tracking-wider rounded-lg hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all duration-300 transform hover:scale-105">
              Finalizar Compra
            </button>

            <button
              onClick={onClose}
              className="w-full py-3 border-2 border-neon-cyan/50 text-neon-cyan font-bold uppercase tracking-wider rounded-lg hover:bg-neon-cyan/10 transition-all duration-300"
            >
              Seguir Comprando
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    mangas: '📚',
    comics: '💥',
    books: '📖',
    figures: '🤖',
    ropa: '👕',
    merch: '🛍️',
  };
  return emojis[category] || '🎮';
}
