import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="card">
      <div className="h-64 bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
        <span className="text-white text-6xl">🧶</span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        <div className="flex justify-between items-center">
          <p className="text-2xl font-bold text-primary">${(product.price / 100).toFixed(2)}</p>
          {product.inStock ? (
            <button
              onClick={() => onAddToCart(product)}
              className="bg-primary hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
            >
              Add to Cart
            </button>
          ) : (
            <span className="text-gray-500 font-semibold">Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  );
}
