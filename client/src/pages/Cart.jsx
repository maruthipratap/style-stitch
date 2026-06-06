import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { HiOutlineShoppingBag, HiTrash, HiMinus, HiPlus, HiCreditCard, HiArrowRight } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import useCartStore from '../context/CartContext';
import useAuthStore from '../context/AuthContext';
import api from '../utils/api';

const Cart = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, totalAmount, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();

  // Address forms
  const [name, setName] = useState(user?.name || '');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please log in to purchase garments.');
      navigate('/login?redirect=/cart');
      return;
    }

    if (items.length === 0) {
      toast.error('Your cart is empty.');
      return;
    }

    if (!street || !city || !postalCode || !phone) {
      toast.error('Please fill in all shipping details.');
      return;
    }

    setIsCheckoutLoading(true);

    try {
      const shippingAddress = { name, street, city, postalCode, phone };

      // 1. Create order on backend (which registers it in DB and initializes Razorpay)
      const { data } = await api.post('/orders', {
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          size: i.size,
          color: i.color,
          price: i.price,
        })),
        shippingAddress,
      });

      const orderData = data.data;

      // 2. Load Razorpay and process payment
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_test_placeholder',
        amount: orderData.totalAmount * 100, // paise
        currency: 'INR',
        name: 'StyleStitch Checkout',
        description: `Order ${orderData._id}`,
        order_id: orderData.razorpayOrderId,
        handler: async function (response) {
          try {
            const verifyRes = await api.post('/orders/verify-payment', {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            if (verifyRes.data.success) {
              toast.success('Payment completed successfully!');
              clearCart();
              navigate('/profile'); // Go to orders list in profile
            } else {
              toast.error('Payment verification failed.');
            }
          } catch (err) {
            toast.error('Failed to verify payment server-side.');
          }
        },
        prefill: {
          name: name,
          email: user?.email,
          contact: phone,
        },
        theme: {
          color: '#00B8A9',
        },
      };

      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        toast.error('Razorpay SDK not found. Please refresh page.');
      }
    } catch (err) {
      console.error('Checkout failed:', err);
      toast.error(err.response?.data?.message || 'Checkout failed.');
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-md mx-auto text-center space-y-6 bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-8 rounded-3xl shadow-lg">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto text-gray-400">
            <HiOutlineShoppingBag className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Your Shopping Cart is Empty</h2>
            <p className="text-xs text-brand-text-secondary mt-1 max-w-[280px] mx-auto leading-relaxed">
              Explore our digital catalog to add garments to your cart.
            </p>
          </div>
          <Link to="/shop" className="btn-primary py-2.5 px-6 text-sm font-bold inline-block shadow-md">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-black font-heading text-gray-950 dark:text-white">Shopping Cart</h1>
        <p className="text-sm text-brand-text-secondary mt-0.5">
          Verify selected garments and input delivery address below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cart Items list */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm space-y-6">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.color}`}
                className="flex py-5 border-b border-gray-100 dark:border-gray-800 last:border-0"
              >
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80'}
                  alt={item.name}
                  className="h-24 w-20 object-cover rounded-xl border border-gray-150 dark:border-gray-800"
                />

                <div className="ml-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <h3 className="font-bold text-sm text-gray-950 dark:text-white">{item.name}</h3>
                      <p className="text-sm font-black text-brand-primary">₹{item.price * item.quantity}</p>
                    </div>
                    <p className="text-[10px] text-brand-text-secondary flex gap-3">
                      <span>Size: <strong className="text-gray-700 dark:text-gray-300">{item.size}</strong></span>
                      <span>Color: <strong className="text-gray-700 dark:text-gray-300 capitalize">{item.color}</strong></span>
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-xs mt-4">
                    {/* Controls */}
                    <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-brand-bg-dark">
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                        className="p-2 text-gray-500 hover:bg-gray-150 dark:hover:bg-gray-800 rounded-l-xl"
                      >
                        <HiMinus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 font-bold text-gray-900 dark:text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                        className="p-2 text-gray-500 hover:bg-gray-150 dark:hover:bg-gray-800 rounded-r-xl"
                      >
                        <HiPlus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Delete */}
                    <button
                      onClick={() => removeItem(item.productId, item.size, item.color)}
                      className="text-brand-accent font-bold hover:underline flex items-center gap-1"
                    >
                      <HiTrash className="w-4 h-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Address and summary */}
        <div className="lg:col-span-5 space-y-6">
          <form
            onSubmit={handleCheckout}
            className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-xl space-y-4"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-1.5 border-b border-gray-100 dark:border-gray-800 pb-3">
              <HiCreditCard className="text-brand-primary" />
              Delivery Details & Summary
            </h2>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Contact Name</label>
                <input
                  type="text"
                  placeholder="Recipient Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field text-xs py-2 px-3"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Street Address</label>
                <input
                  type="text"
                  placeholder="e.g. 456 Park Avenue, Apt 4"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="input-field text-xs py-2 px-3"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-brand-text-secondary uppercase">City</label>
                  <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="input-field text-xs py-2 px-3"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Postal ZIP</label>
                  <input
                    type="text"
                    placeholder="e.g. 560001"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="input-field text-xs py-2 px-3"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Phone Contact</label>
                <input
                  type="tel"
                  placeholder="Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input-field text-xs py-2 px-3"
                  required
                />
              </div>
            </div>

            {/* Price totals breakdown */}
            <div className="border-t border-gray-100 dark:border-gray-800 pt-4 space-y-2 text-xs font-semibold text-brand-text-secondary">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span>₹{totalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="text-green-500 font-bold">FREE</span>
              </div>
              <hr className="border-gray-150 dark:border-gray-800" />
              <div className="flex justify-between text-sm font-black text-gray-900 dark:text-white">
                <span>Grand Total</span>
                <span className="text-brand-primary text-base">₹{totalAmount}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isCheckoutLoading}
              className="w-full btn-primary py-3.5 rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-md shadow-brand-primary/25"
            >
              {isCheckoutLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Connecting Secure Gateway...</span>
                </>
              ) : (
                <>
                  <span>Pay with Razorpay</span>
                  <HiArrowRight className="w-4 h-4 text-white" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Cart;
