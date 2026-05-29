import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Shirt, Home as HomeIcon, Trophy, ArrowRight, Truck, ShieldCheck, Clock, CreditCard } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { ProductSkeleton } from '../components/Skeleton';
import { getProducts } from '../api/productAPI';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getProducts({ limit: 8 });
        setFeaturedProducts(data.products || []);
      } catch (error) {
        console.error('Failed to fetch featured products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const categories = [
    { name: 'Electronics', icon: Monitor, color: 'bg-blue-100 text-blue-600' },
    { name: 'Fashion', icon: Shirt, color: 'bg-pink-100 text-pink-600' },
    { name: 'Home', icon: HomeIcon, color: 'bg-orange-100 text-orange-600' },
    { name: 'Sports', icon: Trophy, color: 'bg-green-100 text-green-600' },
  ];

  const features = [
    { title: 'Free Shipping', desc: 'On orders over $500', icon: Truck },
    { title: 'Easy Returns', desc: '30-day return policy', icon: ShieldCheck },
    { title: '24/7 Support', desc: 'Dedicated support', icon: Clock },
    { title: 'Secure Payment', desc: '100% secure checkout', icon: CreditCard },
  ];

  return (
    <div className="space-y-16 pb-16 pt-4">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-900 via-brand-800 to-purple-900 rounded-3xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative px-8 py-20 md:py-32 flex flex-col items-center text-center max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-brand-100 text-sm font-medium mb-6 backdrop-blur-sm border border-white/20">
            Welcome to ShopSphere
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
            Shop Everything, <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-yellow-300">Delivered Fast</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-100 mb-10 max-w-2xl font-light">
            Discover a world of premium products tailored to your lifestyle. Unbeatable prices, exceptional quality, and lightning-fast delivery.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full justify-center">
            <Link to="/shop" className="px-8 py-4 bg-white text-brand-900 rounded-full font-bold text-lg hover:bg-brand-50 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Shop Now
            </Link>
            <Link to="/shop?sort=discount" className="px-8 py-4 bg-white/10 text-white border border-white/30 rounded-full font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm">
              View Deals
            </Link>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
              <feature.icon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{feature.title}</h3>
              <p className="text-sm text-gray-500">{feature.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Featured Categories */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Shop by Category</h2>
            <p className="text-gray-500 mt-2">Find exactly what you are looking for</p>
          </div>
          <Link to="/shop" className="hidden sm:flex items-center text-brand-600 font-medium hover:text-brand-700 group">
            View All <ArrowRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <Link key={idx} to={`/shop?category=${cat.name}`} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center transform hover:-translate-y-1">
              <div className={`w-20 h-20 rounded-2xl ${cat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <cat.icon size={36} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{cat.name}</h3>
              <span className="text-sm text-gray-500 group-hover:text-brand-600 transition-colors">Explore Category →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Trending Now</h2>
            <p className="text-gray-500 mt-2">Top products loved by our customers</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)
            : featuredProducts.map((product) => <ProductCard key={product._id} product={product} />)
          }
          {!loading && featuredProducts.length === 0 && (
             <div className="col-span-full py-12 text-center text-gray-500">No products found. Start by adding some from the admin panel!</div>
          )}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-brand-50 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between border border-brand-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-brand-200/50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-accent-200/50 blur-3xl"></div>
        
        <div className="md:w-1/2 relative z-10 mb-8 md:mb-0 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4">Get 20% off your first order</h2>
          <p className="text-brand-700 text-lg mb-0">Subscribe to our newsletter and get exclusive deals and early access to sales.</p>
        </div>
        
        <div className="md:w-5/12 w-full relative z-10">
          <form className="flex w-full bg-white rounded-full shadow-lg p-2 overflow-hidden" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-grow px-4 py-3 outline-none text-gray-700 bg-transparent"
              required
            />
            <button className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-full font-medium transition-colors whitespace-nowrap shadow-md">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
