import Link from 'next/link';
import { products } from '@/data/products';

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-gradient-to-b from-pink-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6">
            Welcome to Fury Crochet
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8">
            Handcrafted with love, one stitch at a time
          </p>
          <p className="text-lg text-gray-600 mb-10">
            Discover unique, handmade crochet products or request a custom creation just for you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/catalog" className="btn-primary text-center">
              Browse Catalog
            </Link>
            <Link href="/custom-request" className="btn-secondary text-center">
              Request Custom Item
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="card">
              <div className="h-64 bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                <span className="text-white text-6xl">🧶</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                <p className="text-2xl font-bold text-primary">${(product.price / 100).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/catalog" className="btn-primary">
            View All Products
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-purple-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-primary mb-6">About Fury Crochet</h2>
            <p className="text-lg text-gray-700 mb-6">
              Each piece is lovingly handcrafted with attention to detail and quality. 
              From cozy blankets to adorable amigurumi, we create crochet items that bring 
              warmth and joy to your life.
            </p>
            <p className="text-lg text-gray-700">
              Can't find what you're looking for? We love custom requests! 
              Share your vision and let's create something special together.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Your Perfect Crochet Item?
          </h2>
          <p className="text-xl mb-8">
            Start shopping or request a custom piece today
          </p>
          <Link href="/catalog" className="bg-white text-primary hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition duration-200 inline-block">
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
