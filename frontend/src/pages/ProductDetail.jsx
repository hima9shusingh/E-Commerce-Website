import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingCart, Heart, ArrowLeft, Truck, ShieldCheck, CheckCircle, XCircle } from 'lucide-react';
import { getProductById } from '../api/productAPI';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import StarRating from '../components/StarRating';
import { ProductSkeleton } from '../components/Skeleton';
import ProductCard from '../components/ProductCard';
import { formatDate } from '../utils/formatDate';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProductById(id);
        setProduct(data);
        setMainImage(data.image);
        // fetch related products in real app...
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="py-12">
        <div className="flex flex-col md:flex-row gap-12 mb-16">
          <div className="w-full md:w-1/2">
            <div className="animate-pulse bg-gray-200 aspect-square rounded-3xl mb-4"></div>
            <div className="flex space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse bg-gray-200 aspect-square w-1/4 rounded-xl"></div>
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-6">
            <div className="animate-pulse bg-gray-200 h-10 w-3/4 rounded"></div>
            <div className="animate-pulse bg-gray-200 h-6 w-1/4 rounded"></div>
            <div className="animate-pulse bg-gray-200 h-8 w-1/3 rounded"></div>
            <div className="animate-pulse bg-gray-200 h-24 w-full rounded"></div>
            <div className="animate-pulse bg-gray-200 h-12 w-full rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <XCircle size={64} className="text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
        <p className="text-gray-500 mb-6">{error || "The product you're looking for doesn't exist."}</p>
        <button onClick={() => navigate('/shop')} className="px-6 py-3 bg-brand-600 text-white rounded-full font-medium hover:bg-brand-700 transition-colors">
          Back to Shop
        </button>
      </div>
    );
  }

  const handleQtyChange = (newQty) => {
    if (newQty >= 1 && newQty <= product.countInStock) {
      setQty(newQty);
    }
  };

  const images = [product.image, product.image, product.image, product.image]; // Mock multiple images

  return (
    <div className="py-8 pb-16">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-brand-600 mb-8 transition-colors">
        <ArrowLeft size={18} className="mr-2" /> Back
      </button>

      <div className="flex flex-col md:flex-row gap-12 mb-16">
        {/* Left: Images */}
        <div className="w-full md:w-1/2">
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 aspect-square mb-4 p-4 flex items-center justify-center">
            <img src={mainImage || 'https://via.placeholder.com/600'} alt={product.name} className="max-w-full max-h-full object-contain" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setMainImage(img)}
                className={`bg-white rounded-xl overflow-hidden shadow-sm border-2 aspect-square p-2 flex items-center justify-center transition-all ${
                  mainImage === img ? 'border-brand-500 ring-2 ring-brand-200' : 'border-gray-100 hover:border-gray-300'
                }`}
              >
                <img src={img || 'https://via.placeholder.com/150'} alt={`Thumbnail ${idx}`} className="max-w-full max-h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="w-full md:w-1/2 flex flex-col">
          <span className="inline-block py-1 px-3 rounded-full bg-brand-50 text-brand-600 text-xs font-semibold self-start mb-4 uppercase tracking-wider">
            {product.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">{product.name}</h1>
          
          <div className="flex items-center space-x-4 mb-6">
            <StarRating rating={product.rating} showNumber />
            <span className="text-gray-300">|</span>
            <span className="text-sm text-gray-500">{product.numReviews} Reviews</span>
          </div>

          <div className="flex items-end mb-6">
            <span className="text-3xl font-extrabold text-gray-900">{formatPrice(product.price)}</span>
            {product.comparePrice && (
              <span className="text-lg text-gray-400 line-through ml-3 mb-1">{formatPrice(product.comparePrice)}</span>
            )}
          </div>

          <div className="mb-6 flex items-center">
            {product.countInStock > 0 ? (
              <span className="flex items-center text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm font-medium">
                <CheckCircle size={16} className="mr-1" /> In Stock ({product.countInStock} available)
              </span>
            ) : (
              <span className="flex items-center text-red-600 bg-red-50 px-3 py-1 rounded-full text-sm font-medium">
                <XCircle size={16} className="mr-1" /> Out of Stock
              </span>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed mb-8 border-b border-gray-100 pb-8 line-clamp-3">
            {product.description}
          </p>

          {/* Actions */}
          {product.countInStock > 0 && (
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
              <div className="flex items-center border border-gray-200 rounded-full bg-white h-14 w-full sm:w-auto">
                <button onClick={() => handleQtyChange(qty - 1)} className="p-4 text-gray-500 hover:text-brand-600 transition-colors">
                  <Minus size={18} />
                </button>
                <span className="w-12 text-center font-semibold text-lg">{qty}</span>
                <button onClick={() => handleQtyChange(qty + 1)} className="p-4 text-gray-500 hover:text-brand-600 transition-colors">
                  <Plus size={18} />
                </button>
              </div>

              <button
                onClick={() => addToCart(product, qty)}
                className="flex-1 flex items-center justify-center h-14 bg-brand-600 text-white rounded-full font-bold text-lg hover:bg-brand-700 transition-all shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] hover:-translate-y-0.5"
              >
                <ShoppingCart size={22} className="mr-2" /> Add to Cart
              </button>

              <button className="h-14 w-14 flex items-center justify-center border border-gray-200 rounded-full text-gray-500 hover:text-red-500 hover:bg-red-50 hover:border-red-100 transition-colors bg-white">
                <Heart size={24} />
              </button>
            </div>
          )}

          {/* Delivery Info */}
          <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
            <div className="flex items-start">
              <Truck size={24} className="text-brand-600 mr-4 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900">Free Delivery</h4>
                <p className="text-sm text-gray-500">Enter your postal code for Delivery Availability</p>
              </div>
            </div>
            <div className="flex items-start">
              <ShieldCheck size={24} className="text-brand-600 mr-4 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900">Return Delivery</h4>
                <p className="text-sm text-gray-500">Free 30 Days Delivery Returns. Details</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-16">
        <div className="flex border-b border-gray-200 mb-8 space-x-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('description')}
            className={`pb-4 text-lg font-medium whitespace-nowrap transition-colors relative ${
              activeTab === 'description' ? 'text-brand-600' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Description
            {activeTab === 'description' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-600 rounded-t-full"></span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 text-lg font-medium whitespace-nowrap transition-colors relative ${
              activeTab === 'reviews' ? 'text-brand-600' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Reviews ({product.numReviews})
            {activeTab === 'reviews' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-600 rounded-t-full"></span>
            )}
          </button>
        </div>

        <div>
          {activeTab === 'description' && (
            <div className="prose max-w-none text-gray-600">
              <p className="whitespace-pre-line leading-relaxed text-lg">{product.description}</p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">
              {product.reviews?.length > 0 ? (
                product.reviews.map((review) => (
                  <div key={review._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold text-lg">
                          {review.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{review.name}</h4>
                          <StarRating rating={review.rating} />
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">{formatDate(review.createdAt)}</span>
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 italic">No reviews yet. Be the first to review this product!</p>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Related (mock) */}
      {relatedProducts.length > 0 && (
         <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(rp => <ProductCard key={rp._id} product={rp} />)}
          </div>
         </section>
      )}
    </div>
  );
};

export default ProductDetail;
