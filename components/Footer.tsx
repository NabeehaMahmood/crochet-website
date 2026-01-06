import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">Fury Crochet</h3>
            <p className="text-gray-300">
              Handcrafted crochet items made with love. Each piece is unique and created with attention to detail.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="text-gray-300 hover:text-white transition">
                  Catalog
                </Link>
              </li>
              <li>
                <Link href="/custom-request" className="text-gray-300 hover:text-white transition">
                  Custom Request
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-gray-300 hover:text-white transition">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
            <div className="space-y-3">
              <a 
                href="https://www.instagram.com/fury_crochet/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition"
              >
                <span className="text-2xl">📷</span>
                <span>@fury_crochet</span>
              </a>
              <p className="text-gray-300">
                Follow us on Instagram for the latest creations and updates!
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Fury Crochet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
