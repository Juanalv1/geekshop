export type Category = 'books' | 'mangas' | 'comics' | 'figures' | 'merch' | 'ropa';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  description: string;
  stock: number;
  featured?: boolean;
}

export const products: Product[] = [
  // Mangas
  {
    id: 'manga-1',
    name: 'Cyberpunk Chronicles Vol. 1',
    category: 'mangas',
    price: 14.99,
    image: '/images/manga-1.jpg',
    description: 'A dystopian future where hackers battle mega-corporations in neon-lit cities. Follow Kai as they uncover a conspiracy that threatens reality itself.',
    stock: 25,
    featured: true,
  },
  {
    id: 'manga-2',
    name: 'Quantum Warriors Complete Set',
    category: 'mangas',
    price: 89.99,
    image: '/images/manga-2.jpg',
    description: 'All 12 volumes of the legendary sci-fi manga series. Warriors who can phase between dimensions fight to save the multiverse.',
    stock: 8,
    featured: true,
  },
  {
    id: 'manga-3',
    name: 'Neon Genesis: Reloaded',
    category: 'mangas',
    price: 18.99,
    image: '/images/manga-3.jpg',
    description: 'A modern reimagining of mecha battles and existential philosophy. Stunning artwork meets deep storytelling.',
    stock: 15,
  },

  // Comics
  {
    id: 'comic-1',
    name: 'The Infinite Crisis Saga',
    category: 'comics',
    price: 24.99,
    image: '/images/comic-1.jpg',
    description: 'The complete crossover event that shook the superhero universe. Heroes face their darkest timeline.',
    stock: 12,
    featured: true,
  },
  {
    id: 'comic-2',
    name: 'Cosmic Guardians Annual #1',
    category: 'comics',
    price: 12.99,
    image: '/images/comic-2.jpg',
    description: 'First appearance of the reality-warping villain Paradox. A must-have for collectors.',
    stock: 5,
  },
  {
    id: 'comic-3',
    name: 'Dark Knight Returns Deluxe',
    category: 'comics',
    price: 34.99,
    image: '/images/comic-3.jpg',
    description: 'The legendary graphic novel that redefined superhero comics. Premium hardcover edition.',
    stock: 18,
  },

  // Books
  {
    id: 'book-1',
    name: 'The Quantum Thief Trilogy',
    category: 'books',
    price: 45.99,
    image: '/images/book-1.jpg',
    description: 'Award-winning hard sci-fi about memory, identity, and post-human society. Mind-bending and beautiful.',
    stock: 20,
    featured: true,
  },
  {
    id: 'book-2',
    name: 'Dragons of the Digital Age',
    category: 'books',
    price: 16.99,
    image: '/images/book-2.jpg',
    description: 'What if dragons adapted to our modern world? A fantasy-cyberpunk fusion that\'ll blow your mind.',
    stock: 30,
  },
  {
    id: 'book-3',
    name: 'The Hacker\'s Grimoire',
    category: 'books',
    price: 22.99,
    image: '/images/book-3.jpg',
    description: 'Cyberpunk meets magic in this techno-fantasy epic. Spells are code, and reality is just another system to hack.',
    stock: 14,
  },

  // Figures
  {
    id: 'figure-1',
    name: 'Mecha Pilot Kai - Limited Edition',
    category: 'figures',
    price: 89.99,
    image: '/images/figure-1.jpg',
    description: '1/8 scale figure with LED lights and interchangeable parts. Only 500 made worldwide.',
    stock: 3,
    featured: true,
  },
  {
    id: 'figure-2',
    name: 'Cyberpunk Samurai Statue',
    category: 'figures',
    price: 124.99,
    image: '/images/figure-2.jpg',
    description: 'Hand-painted resin statue. Neon katana glows in the dark. A centerpiece for any collection.',
    stock: 6,
  },
  {
    id: 'figure-3',
    name: 'Pixel Hero Collection (Set of 4)',
    category: 'figures',
    price: 49.99,
    image: '/images/figure-3.jpg',
    description: 'Retro 8-bit style figures of iconic video game heroes. Nostalgic and adorable.',
    stock: 22,
  },

  // Merch
  {
    id: 'merch-1',
    name: 'Hacker Manifesto T-Shirt',
    category: 'merch',
    price: 29.99,
    image: '/images/merch-1.jpg',
    description: 'Premium cotton tee with glow-in-the-dark print. Binary code spells out "The future is now".',
    stock: 45,
  },
  {
    id: 'merch-2',
    name: 'Neon Dreams Poster Set',
    category: 'merch',
    price: 19.99,
    image: '/images/merch-2.jpg',
    description: '3 high-quality posters featuring cyberpunk cityscapes. Perfect for your gaming setup.',
    stock: 35,
  },
  {
    id: 'merch-3',
    name: 'Quantum Coffee Mug',
    category: 'merch',
    price: 15.99,
    image: '/images/merch-3.jpg',
    description: 'Heat-sensitive mug reveals hidden equations when filled with hot liquid. For the science-loving caffeine addict.',
    stock: 50,
    featured: true,
  },

  // Ropa
  {
    id: 'ropa-1',
    name: 'Sudadera Cyberpunk Edition',
    category: 'ropa',
    price: 49.99,
    image: '/images/ropa-1.jpg',
    description: 'Sudadera con capucha de edición limitada. Diseño reflectante que brilla en la oscuridad. Material premium ultra suave.',
    stock: 28,
    featured: true,
  },
  {
    id: 'ropa-2',
    name: 'Camiseta Retro Gaming',
    category: 'ropa',
    price: 24.99,
    image: '/images/ropa-2.jpg',
    description: 'Camiseta de algodón 100% con diseño pixel art de consolas clásicas. Perfecta para los nostálgicos del gaming.',
    stock: 42,
  },
  {
    id: 'ropa-3',
    name: 'Chaqueta Bomber Neon',
    category: 'ropa',
    price: 89.99,
    image: '/images/ropa-3.jpg',
    description: 'Chaqueta bomber con detalles en neón. Bordados japoneses y parches removibles. Estilo urbano futurista.',
    stock: 15,
  },
  {
    id: 'ropa-4',
    name: 'Gorra Snapback Geek',
    category: 'ropa',
    price: 19.99,
    image: '/images/ropa-4.jpg',
    description: 'Gorra ajustable con bordado 3D. Logo holográfico que cambia de color. Edición limitada.',
    stock: 35,
  },
];

export const categories = [
  { id: 'all', name: 'Todo', icon: '🎮' },
  { id: 'mangas', name: 'Mangas', icon: '📚' },
  { id: 'comics', name: 'Cómics', icon: '💥' },
  { id: 'books', name: 'Libros', icon: '📖' },
  { id: 'figures', name: 'Figuras', icon: '🤖' },
  { id: 'ropa', name: 'Ropa', icon: '👕' },
  { id: 'merch', name: 'Merch', icon: '🛍️' },
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: Category | 'all'): Product[] {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured);
}
