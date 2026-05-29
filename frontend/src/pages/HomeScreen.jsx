import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

const mockProducts = [
  {
    _id: '1',
    name: 'Airpods Wireless Bluetooth Headphones',
    image: 'https://images.unsplash.com/photo-1606220588913-b3eea2b5a191?auto=format&fit=crop&w=500&q=60',
    brand: 'Apple',
    category: 'Electronics',
    price: 89.99,
    rating: 4.5,
    numReviews: 12,
  },
  {
    _id: '2',
    name: 'iPhone 13 Pro 256GB Memory',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=60',
    brand: 'Apple',
    category: 'Electronics',
    price: 999.99,
    rating: 4.0,
    numReviews: 8,
  },
  {
    _id: '3',
    name: 'Cannon EOS 80D DSLR Camera',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=60',
    brand: 'Cannon',
    category: 'Electronics',
    price: 929.99,
    rating: 3.5,
    numReviews: 12,
  },
  {
    _id: '4',
    name: 'Sony Playstation 5',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=500&q=60',
    brand: 'Sony',
    category: 'Electronics',
    price: 399.99,
    rating: 5,
    numReviews: 12,
  }
];

const HomeScreen = () => {
  const [products, setProducts] = useState(mockProducts);
  const [loading, setLoading] = useState(false);

  return (
    <div>
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Latest Products</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Discover our premium selection of the latest gadgets and accessories. Built for the modern user.</p>
      </div>

      {loading ? (
        <div className="flex justify-center my-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomeScreen;
