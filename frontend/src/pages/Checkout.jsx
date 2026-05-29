import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, CreditCard, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import { createOrder } from '../api/orderAPI';
import { toast } from 'react-hot-toast';

// Simplified checkout with steps
const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
  const [orderId, setOrderId] = useState(null);
  
  // Basic state for forms to avoid complexity of react-hook-form here
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '', address: '', city: '', postalCode: '', country: ''
  });

  const shipping = totalPrice > 500 ? 0 : 50;
  const tax = totalPrice * 0.1;
  const finalTotal = totalPrice + shipping + tax;

  if (items.length === 0 && step !== 3) {
    navigate('/cart');
    return null;
  }

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    try {
      const orderItems = items.map(i => ({
        name: i.name,
        qty: i.qty,
        image: i.image,
        price: i.price,
        product: i._id
      }));

      const res = await createOrder({
        orderItems,
        shippingAddress,
        paymentMethod: 'CreditCard',
        itemsPrice: totalPrice,
        taxPrice: tax,
        shippingPrice: shipping,
        totalPrice: finalTotal
      });
      
      setOrderId(res._id);
      clearCart();
      setStep(3);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create order');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 pb-20">
      {/* Progress Bar */}
      <div className="flex items-center justify-center mb-12">
        <div className={`flex flex-col items-center ${step >= 1 ? 'text-brand-600' : 'text-gray-400'}`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 ${step >= 1 ? 'bg-brand-600 text-white' : 'bg-gray-200'}`}>1</div>
          <span className="text-sm font-medium">Shipping</span>
        </div>
        <div className={`w-20 h-1 mx-4 rounded-full ${step >= 2 ? 'bg-brand-600' : 'bg-gray-200'}`}></div>
        <div className={`flex flex-col items-center ${step >= 2 ? 'text-brand-600' : 'text-gray-400'}`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 ${step >= 2 ? 'bg-brand-600 text-white' : 'bg-gray-200'}`}>2</div>
          <span className="text-sm font-medium">Payment</span>
        </div>
        <div className={`w-20 h-1 mx-4 rounded-full ${step >= 3 ? 'bg-brand-600' : 'bg-gray-200'}`}></div>
        <div className={`flex flex-col items-center ${step >= 3 ? 'text-brand-600' : 'text-gray-400'}`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 ${step >= 3 ? 'bg-brand-600 text-white' : 'bg-gray-200'}`}>3</div>
          <span className="text-sm font-medium">Confirm</span>
        </div>
      </div>

      {step === 1 && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping Information</h2>
          <form onSubmit={handleShippingSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="col-span-full">
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input required type="text" value={shippingAddress.fullName} onChange={e => setShippingAddress({...shippingAddress, fullName: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
              <div className="col-span-full">
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <input required type="text" value={shippingAddress.address} onChange={e => setShippingAddress({...shippingAddress, address: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <input required type="text" value={shippingAddress.city} onChange={e => setShippingAddress({...shippingAddress, city: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
                <input required type="text" value={shippingAddress.postalCode} onChange={e => setShippingAddress({...shippingAddress, postalCode: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
              <div className="col-span-full">
                <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                <input required type="text" value={shippingAddress.country} onChange={e => setShippingAddress({...shippingAddress, country: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
            </div>
            <button type="submit" className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold text-lg hover:bg-brand-700 transition-colors shadow-md">
              Continue to Payment
            </button>
          </form>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-2/3">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Payment Details</h2>
                <div className="flex space-x-2">
                  <CreditCard className="text-brand-600" />
                  <ShieldCheck className="text-green-500" />
                </div>
              </div>
              <form onSubmit={handlePaymentSubmit}>
                <div className="space-y-6 mb-8">
                  <div className="p-4 border-2 border-brand-500 bg-brand-50 rounded-xl flex items-center cursor-pointer">
                    <input type="radio" checked readOnly className="w-5 h-5 text-brand-600 border-gray-300 focus:ring-brand-500 mr-4" />
                    <span className="font-semibold text-gray-900">Credit Card</span>
                  </div>
                  
                  <div className="p-6 border border-gray-200 rounded-xl bg-gray-50 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                      <input required type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none font-mono" />
                    </div>
                    <div className="flex gap-4">
                      <div className="w-1/2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Expiry</label>
                        <input required type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none font-mono" />
                      </div>
                      <div className="w-1/2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">CVC</label>
                        <input required type="text" placeholder="123" className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none font-mono" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Name on Card</label>
                      <input required type="text" placeholder="John Doe" className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(1)} className="px-6 py-4 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                    Back
                  </button>
                  <button type="submit" className="flex-grow py-4 bg-brand-600 text-white rounded-xl font-bold text-lg hover:bg-brand-700 transition-colors shadow-md">
                    Place Order - {formatPrice(finalTotal)}
                  </button>
                </div>
              </form>
            </div>
          </div>
          
          <div className="w-full md:w-1/3">
             <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sticky top-28">
              <h3 className="font-bold text-lg mb-4 pb-4 border-b">Order Summary</h3>
              <div className="space-y-4 mb-4">
                {items.map(item => (
                  <div key={item._id} className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 truncate mr-2">{item.qty}x {item.name}</span>
                    <span className="font-medium">{formatPrice(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{formatPrice(totalPrice)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Tax</span><span>{formatPrice(tax)}</span></div>
              </div>
              <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-brand-600">{formatPrice(finalTotal)}</span>
              </div>
             </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 text-center max-w-2xl mx-auto">
          <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Order Placed Successfully!</h2>
          <p className="text-gray-500 mb-2">Thank you for shopping with ShopSphere.</p>
          <p className="text-gray-600 mb-8">Your order ID is <span className="font-mono font-bold bg-gray-100 px-2 py-1 rounded">{orderId || 'ORD-12345'}</span></p>
          
          <Link to="/dashboard" className="inline-block px-8 py-4 bg-brand-600 text-white rounded-full font-bold hover:bg-brand-700 transition-colors shadow-lg">
            Go to My Orders
          </Link>
        </div>
      )}
    </div>
  );
};

export default Checkout;
