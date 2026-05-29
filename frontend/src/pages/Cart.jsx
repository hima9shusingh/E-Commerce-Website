import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

const Cart = () => {
  const { items, updateQty, removeFromCart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  const shipping = totalPrice > 500 ? 0 : 50;
  const tax = totalPrice * 0.1; // 10%
  const finalTotal = totalPrice + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-32 h-32 bg-brand-50 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={64} className="text-brand-300" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">Looks like you haven't added anything to your cart yet. Explore our top categories and find something you love!</p>
        <Link to="/shop" className="px-8 py-4 bg-brand-600 text-white rounded-full font-bold text-lg hover:bg-brand-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8 pb-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart ({totalItems} items)</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="w-full lg:w-2/3 space-y-4">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header hidden on mobile */}
            <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b border-gray-100 bg-gray-50/50 text-sm font-semibold text-gray-500 uppercase tracking-wider">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-3 text-right">Subtotal</div>
              <div className="col-span-1"></div>
            </div>

            <div className="divide-y divide-gray-100">
              {items.map((item) => (
                <div key={item._id} className="p-6 flex flex-col md:grid md:grid-cols-12 gap-4 items-center group transition-colors hover:bg-gray-50/30">
                  {/* Product Info */}
                  <div className="col-span-6 flex items-center w-full">
                    <Link to={`/product/${item._id}`} className="flex-shrink-0 mr-4">
                      <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
                        <img src={item.image || 'https://via.placeholder.com/150'} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                    </Link>
                    <div className="flex-grow">
                      <Link to={`/product/${item._id}`}>
                        <h3 className="font-semibold text-gray-900 hover:text-brand-600 transition-colors line-clamp-2 leading-snug">{item.name}</h3>
                      </Link>
                      <p className="text-gray-500 mt-1 font-medium">{formatPrice(item.price)}</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="col-span-2 flex items-center justify-between md:justify-center w-full md:w-auto mt-4 md:mt-0">
                    <span className="md:hidden text-gray-500 text-sm">Quantity:</span>
                    <div className="flex items-center border border-gray-200 rounded-lg bg-white h-10">
                      <button
                        onClick={() => updateQty(item._id, item.qty - 1)}
                        className="px-3 text-gray-500 hover:text-brand-600 transition-colors h-full flex items-center"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center font-medium text-sm">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item._id, item.qty + 1)}
                        className="px-3 text-gray-500 hover:text-brand-600 transition-colors h-full flex items-center"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="col-span-3 flex justify-between md:justify-end w-full md:w-auto mt-2 md:mt-0">
                    <span className="md:hidden text-gray-500 text-sm">Subtotal:</span>
                    <span className="font-bold text-gray-900 text-lg">{formatPrice(item.price * item.qty)}</span>
                  </div>

                  {/* Remove */}
                  <div className="col-span-1 flex justify-end w-full md:w-auto mt-4 md:mt-0">
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-2 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100"
                      title="Remove item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <Link to="/shop" className="inline-flex items-center text-brand-600 hover:text-brand-700 font-medium transition-colors ml-2 mt-4">
            <ArrowLeft size={18} className="mr-2" /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-28">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-gray-900">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (10%)</span>
                <span className="font-medium text-gray-900">{formatPrice(tax)}</span>
              </div>
              <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                <span className="font-bold text-gray-900 text-lg">Total</span>
                <span className="font-extrabold text-brand-600 text-2xl">{formatPrice(finalTotal)}</span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Promo Code</label>
              <div className="flex space-x-2">
                <input type="text" placeholder="Enter code" className="flex-grow px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-gray-50" />
                <button className="px-4 py-2 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors">Apply</button>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full flex items-center justify-center bg-brand-600 text-white py-4 rounded-full font-bold text-lg hover:bg-brand-700 transition-all shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] hover:-translate-y-0.5"
            >
              Proceed to Checkout <ArrowRight size={20} className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
