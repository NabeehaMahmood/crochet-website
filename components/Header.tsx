'use client';

import Link from 'next/link';
import { useCart } from '@/store/cart';

export default function Header() {
  const items = useCart((state) => state.items);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl md:text-3xl font-bold text-primary">
            🧶 Fury Crochet
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-primary font-semibold transition">
              Home
            </Link>
            <Link href="/catalog" className="text-gray-700 hover:text-primary font-semibold transition">
              Catalog
            </Link>
            <Link href="/custom-request" className="text-gray-700 hover:text-primary font-semibold transition">
              Custom Request
            </Link>
            <a 
              href="https://www.instagram.com/fury_crochet/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-primary font-semibold transition"
            >
              Instagram
            </a>
            <Link href="/cart" className="relative">
              <span className="text-2xl">🛒</span>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link href="/cart" className="relative">
              <span className="text-2xl">🛒</span>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden mt-4 flex flex-col gap-3">
          <Link href="/" className="text-gray-700 hover:text-primary font-semibold transition">
            Home
          </Link>
          <Link href="/catalog" className="text-gray-700 hover:text-primary font-semibold transition">
            Catalog
          </Link>
          <Link href="/custom-request" className="text-gray-700 hover:text-primary font-semibold transition">
            Custom Request
          </Link>
          <a 
            href="https://www.instagram.com/fury_crochet/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-primary font-semibold transition"
          >
            Instagram
          </a>
        </div>
      </nav>
    </header>
  );
}
