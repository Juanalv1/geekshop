# GeekShop - E-Commerce Prototype

A modern, high-performance e-commerce prototype built with Next.js and TailwindCSS, featuring a distinctive **Neo-Arcade** aesthetic perfect for geek/nerd culture stores.

## Design Concept

**Neo-Arcade Marketplace** - A bold fusion of retro gaming aesthetics with modern brutalism:
- Neon cyan, magenta, and yellow color palette
- CRT scan line effects and glitch animations
- Retro-futuristic typography (Press Start 2P, Space Mono)
- Grid-breaking layouts with diagonal elements
- Glow effects and animated borders

## Features

### Core Functionality
- Product catalog with 15 sample geek products (mangas, comics, books, figures, merch)
- Category-based filtering system
- Search functionality
- Shopping cart with local storage persistence
- Product detail pages with dynamic routing
- Responsive design (mobile-first)
- Smooth animations and micro-interactions

### Pages
1. **Home** (`/`) - Hero section, category browser, featured products
2. **Shop** (`/shop`) - Full catalog with search and category filters
3. **Product Detail** (`/product/[id]`) - Individual product pages with related items
4. **Cart Sidebar** - Slide-in cart panel with quantity controls

### Tech Stack
- **Framework**: Next.js 16.1.1 (App Router)
- **Styling**: TailwindCSS 4.0
- **Language**: TypeScript
- **State Management**: React Context API
- **Storage**: LocalStorage for cart persistence

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with CartProvider
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles & animations
│   ├── shop/
│   │   └── page.tsx        # Shop catalog page
│   └── product/
│       └── [id]/
│           └── page.tsx    # Dynamic product detail page
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Cart.tsx            # Shopping cart sidebar
│   └── ProductCard.tsx     # Product card component
├── context/
│   └── CartContext.tsx     # Shopping cart state management
└── lib/
    └── products.ts         # Product data & utilities
```

## Customization Tips

### Changing Brand Name
The store uses the generic name "GeekShop". To customize:
- Update `app/layout.tsx` metadata
- Modify header branding in `components/Header.tsx`
- Adjust footer in `app/page.tsx`

### Adding Real Products
Edit `lib/products.ts`:
```typescript
{
  id: 'unique-id',
  name: 'Product Name',
  category: 'mangas' | 'comics' | 'books' | 'figures' | 'merch',
  price: 29.99,
  image: '/path/to/image.jpg',
  description: 'Product description',
  stock: 50,
  featured: true // optional
}
```

### Color Scheme
Modify CSS variables in `app/globals.css`:
```css
:root {
  --neon-cyan: #00ffff;
  --neon-magenta: #ff00ff;
  --neon-yellow: #ffff00;
  /* ... more colors */
}
```

## Performance

- Server-side rendering with Next.js App Router
- CSS-only animations (no JavaScript libraries needed)
- Optimized component loading
- Lazy loading for images (when real images are added)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Next Steps for Full Production

1. **Backend Integration**
   - Connect to real API/database
   - Implement user authentication
   - Add order management system

2. **Payment Integration**
   - Stripe/PayPal checkout
   - Order confirmation emails
   - Invoice generation

3. **Enhanced Features**
   - Wishlist functionality
   - Product reviews & ratings
   - Advanced filtering (price range, sorting)
   - Size/variant selection

4. **SEO & Analytics**
   - Meta tags optimization
   - Google Analytics
   - Sitemap generation

5. **Admin Dashboard**
   - Product management
   - Order tracking
   - Inventory control

## Demo Notes

This is a **functional prototype** designed to demonstrate:
- Professional UI/UX design
- Modern React patterns
- Responsive layout
- Interactive shopping experience

Perfect for presenting to clients to showcase capabilities before full development.

## License

Prototype built for demonstration purposes.
