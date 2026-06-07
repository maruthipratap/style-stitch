import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import useCartStore from '../context/CartContext';
import useAuthStore from '../context/AuthContext';
import api from '../utils/api';

const Cart = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, totalAmount, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();

  const [name, setName] = useState(user?.name || '');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);

  // Recommendations from Stitch Design
  const recommendations = [
    {
      id: 'rec-1',
      name: 'Abstract Silk Scarf',
      price: 85,
      priceINR: 6500,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLtkrX9V_mRbodV03JoFgAJk7KMmnpXxQDkUXOIuxQ8XBCRM2VHm3ypVKyDEsT30GtXClf1BuhwtystgakzS-XCrCE8GQnBpLCj3MfI7xmF9JjBnYcuKX3DKJRTVwL65lfxRMvPlOsuxVQVyX4JPqUSsZ4oWDE3jbE_jeysCYayrCEsG9O8_U1ELyXtbCzucLCY6khTzhjFEkoXBvjb7Gg8vN-hlNbf3072foTthBzwDAoDgL4jMCEB9ka0'
    },
    {
      id: 'rec-2',
      name: 'Classic Leather Loafers',
      price: 195,
      priceINR: 14900,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLs2l8zzhSvGdqJRhh-6plRdKIN3Ud3kxwNh2ObIeqbNn6PoJa8cAKHUWhdld3GA9pJjwt5YFJVWHaNkD8lbvEPTnXbFpIYYtR_eJeADa1Kq-CgHDcdhQ4HE511YNztdh15uZp4OBEMW_sSzIqNPXshC7QPIj-_kJVs4e2aSLFWC6uEC0RmuZmQARvyqaTFsGLjAi1uerBEmizdAas-us4fpJDWxc3o0kLmiF3cHGXXnuQdTBQeXv2HTYA'
    },
    {
      id: 'rec-3',
      name: 'Gold Era Slim Watch',
      price: 310,
      priceINR: 23900,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLt_CJNYK4HK4_bqzfINgLQrAd52uzgvaB1zvUj9mWwfxNDo4NQAX1tm6HLvlDBKoCFf5YwQqVUyEz9XSQ7vElqsrx15UTQ0dbnEN-ILeuz1IJcf-_1wPJJr6A8HBTX3GpsPVWTtekmAfpnnczugwHzoj9vbZxkGPEOVF9sAzdqrufW6imRbsLft8VcplWQfsK53rWYtjz6klX0BckPmmiPcRMnOZYnvB1glqf3LqDIexUvzMGfqSKFyg5w'
    },
    {
      id: 'rec-4',
      name: 'Soft Cashmere Beanie',
      price: 55,
      priceINR: 4200,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLsotG5hhs7wkvLCg9-LSw9RgTVDvvueCLbKoKzYyTc_BJgT4FZ3BgVRqSMitIxY-IMO_GnZ3BlAfidkepYkMpNTH6Z-l4irE2wkb91mWVPsl6-2oUKJ49RNLYY9l3SK-cbdlOxJGAlO3eLTbCUZtuJTRBIvHNVE3v_97DyfO-xd4aLiuARh3o1usu28PpJu11e9Av99Eup2EmuJfMAEkxoo0wMX3Rbv7cYWfA8_47Xa4Ona2E-Y42zqCA'
    }
  ];

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please log in to checkout.');
      navigate('/login?redirect=/cart');
      return;
    }

    if (items.length === 0) {
      toast.error('Your wardrobe cart is empty.');
      return;
    }

    if (!street || !city || !postalCode || !phone) {
      toast.error('Please fill in all delivery details.');
      return;
    }

    setIsCheckoutLoading(true);

    try {
      const shippingAddress = { name, street, city, postalCode, phone };

      const { data } = await api.post('/orders', {
        items: items.map((i) => ({
          productId: i.productId || i._id,
          quantity: i.quantity,
          size: i.size || 'M',
          color: i.color || 'Emerald',
          price: i.price,
        })),
        shippingAddress,
      });

      const orderData = data.data;

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_test_placeholder',
        amount: orderData.totalAmount * 100,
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
              navigate(`/order-confirmed?orderId=${orderData._id}`);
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
          color: '#006a61',
        },
      };

      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        console.warn('Razorpay SDK not found, using simulation.');
        setTimeout(async () => {
          try {
            const verifyRes = await api.post('/orders/verify-payment', {
              razorpayOrderId: orderData.razorpayOrderId,
              razorpayPaymentId: 'pay_mock_' + Math.random().toString(36).substr(2, 9),
              razorpaySignature: 'sig_mock_pass',
              isMock: true
            });
            if (verifyRes.data.success) {
              toast.success('Mock Checkout Approved! Redirecting...');
              clearCart();
              navigate(`/order-confirmed?orderId=${orderData._id}`);
            } else {
              toast.error('Mock checkout verification failed.');
            }
          } catch (err) {
            toast.error('Payment simulation failed.');
          }
        }, 1500);
      }
    } catch (err) {
      console.error('Checkout failed:', err);
      toast.error(err.response?.data?.message || 'Checkout failed.');
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  const handleAddRecToCart = (item) => {
    // Add recommendation to cart store
    const { addItem } = useCartStore.getState();
    addItem({
      _id: item.id,
      productId: item.id,
      name: item.name,
      price: item.priceINR,
      image: item.image,
      size: 'M',
      color: 'Default',
      quantity: 1
    });
    toast.success(`${item.name} added to cart!`);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 py-32 flex items-center justify-center min-h-[70vh]">
        <div className="max-w-md mx-auto text-center space-y-6 glass-card p-12 rounded-[2rem] border shadow-lg" style={{ borderColor: 'rgba(108, 122, 119, 0.1)', background: 'var(--stitch-surface-container-low)' }}>
          <span className="material-symbols-outlined text-5xl" style={{ color: 'var(--brand-primary)' }}>shopping_bag</span>
          <div>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--stitch-on-surface)' }}>Your Cart is Empty</h2>
            <p className="text-body-md mt-2" style={{ color: 'var(--stitch-on-surface-variant)' }}>
              Explore the collections to find the perfect fit garments for your digital twin.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-block px-8 py-3.5 rounded-full text-white text-label-md font-bold hover:opacity-90 transition-opacity"
            style={{ background: 'var(--brand-primary)' }}
          >
            Browse Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20" style={{ background: 'var(--stitch-surface)' }}>
      <main className="max-w-[1440px] mx-auto px-5 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Cart Content & Checkout Forms */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: 'var(--stitch-on-surface)' }}>Your Selection</h2>
              <span className="text-on-surface-variant text-label-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>{items.length} {items.length === 1 ? 'Item' : 'Items'}</span>
            </div>

            {/* Cart Items List */}
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.productId || item._id}-${item.size}-${item.color}`}
                  className="bg-white dark:bg-brand-surface-dark rounded-2xl p-6 flex gap-6 border border-outline-variant/15 transition-all hover:shadow-[0_10px_20px_rgba(0,0,0,0.02)]"
                  style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}
                >
                  <div className="w-28 h-36 rounded-xl overflow-hidden flex-shrink-0 border border-outline-variant/10">
                    <img
                      src={item.image || item.images?.[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80'}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex flex-col flex-1 justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-semibold" style={{ color: 'var(--stitch-on-surface)' }}>{item.name}</h4>
                        <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                          <span className="capitalize">{item.color || 'Emerald'}</span> | Size {item.size || 'M'}
                        </p>
                      </div>
                      <p className="font-semibold text-lg" style={{ color: 'var(--stitch-on-surface)' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity Selector */}
                      <div className="flex items-center gap-4 bg-gray-50 dark:bg-gray-800/50 px-3 py-1.5 rounded-full border border-gray-100 dark:border-gray-700">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId || item._id, item.size || 'M', item.color || 'Emerald', item.quantity - 1)}
                          className="text-primary hover:opacity-70"
                          style={{ color: 'var(--brand-primary)' }}
                        >
                          <span className="material-symbols-outlined text-[18px]">remove</span>
                        </button>
                        <span className="text-label-md font-bold" style={{ color: 'var(--stitch-on-surface)' }}>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId || item._id, item.size || 'M', item.color || 'Emerald', item.quantity + 1)}
                          className="text-primary hover:opacity-70"
                          style={{ color: 'var(--brand-primary)' }}
                        >
                          <span className="material-symbols-outlined text-[18px]">add</span>
                        </button>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-4">
                        <Link to={`/products/${item.productId || item._id}`} className="text-primary hover:underline text-label-sm font-semibold" style={{ color: 'var(--brand-primary)' }}>
                          Try Again
                        </Link>
                        <span className="text-outline-variant opacity-30">|</span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId || item._id, item.size || 'M', item.color || 'Emerald')}
                          className="text-brand-accent hover:underline text-label-sm font-semibold"
                          style={{ color: 'var(--brand-accent)' }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sustainability Choices Banner */}
            <div className="bg-primary/5 rounded-2xl p-6 border flex gap-6 items-center" style={{ borderColor: 'rgba(0,106,97,0.1)', background: 'rgba(0,106,97,0.03)' }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--brand-primary)', color: '#ffffff' }}>
                <span className="material-symbols-outlined text-white">eco</span>
              </div>
              <div>
                <h5 className="text-label-md font-bold" style={{ color: 'var(--stitch-on-surface)' }}>Conscious Choice Impact</h5>
                <p className="text-label-sm mt-1" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  This order is 100% carbon-neutral. By choosing StyleStitch, you've saved approximately 4.2kg of CO2 emissions compared to traditional retail paths.
                </p>
              </div>
            </div>

            {/* Checkout Form */}
            <section className="space-y-6 pt-10">
              <h3 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: 'var(--stitch-on-surface)' }}>Checkout Details</h3>
              <form onSubmit={handleCheckout} className="space-y-6">
                
                {/* Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-label-sm uppercase tracking-widest" style={{ color: 'var(--stitch-on-surface-variant)' }}>Full Name</label>
                    <input
                      type="text"
                      placeholder="Sarah Mitchell"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-white dark:bg-brand-surface-dark border border-outline-variant/15 rounded-xl p-3 focus:ring-2 focus:ring-primary text-body-md w-full"
                      style={{ background: 'var(--stitch-surface-container-low)', borderColor: 'rgba(108,122,119,0.15)', color: 'var(--stitch-on-surface)' }}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-label-sm uppercase tracking-widest" style={{ color: 'var(--stitch-on-surface-variant)' }}>Contact Phone</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-white dark:bg-brand-surface-dark border border-outline-variant/15 rounded-xl p-3 focus:ring-2 focus:ring-primary text-body-md w-full"
                      style={{ background: 'var(--stitch-surface-container-low)', borderColor: 'rgba(108,122,119,0.15)', color: 'var(--stitch-on-surface)' }}
                      required
                    />
                  </div>

                  <div className="col-span-full flex flex-col gap-2">
                    <label className="text-label-sm uppercase tracking-widest" style={{ color: 'var(--stitch-on-surface-variant)' }}>Shipping Address</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="124 Fashion Ave, New York, NY"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        className="bg-white dark:bg-brand-surface-dark border border-outline-variant/15 rounded-xl p-3 pr-10 focus:ring-2 focus:ring-primary text-body-md w-full"
                        style={{ background: 'var(--stitch-surface-container-low)', borderColor: 'rgba(108,122,119,0.15)', color: 'var(--stitch-on-surface)' }}
                        required
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-primary/40" style={{ color: 'var(--brand-primary)', opacity: 0.5 }}>my_location</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-label-sm uppercase tracking-widest" style={{ color: 'var(--stitch-on-surface-variant)' }}>City</label>
                    <input
                      type="text"
                      placeholder="New York"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="bg-white dark:bg-brand-surface-dark border border-outline-variant/15 rounded-xl p-3 focus:ring-2 focus:ring-primary text-body-md w-full"
                      style={{ background: 'var(--stitch-surface-container-low)', borderColor: 'rgba(108,122,119,0.15)', color: 'var(--stitch-on-surface)' }}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-label-sm uppercase tracking-widest" style={{ color: 'var(--stitch-on-surface-variant)' }}>ZIP / Postal Code</label>
                    <input
                      type="text"
                      placeholder="10001"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="bg-white dark:bg-brand-surface-dark border border-outline-variant/15 rounded-xl p-3 focus:ring-2 focus:ring-primary text-body-md w-full"
                      style={{ background: 'var(--stitch-surface-container-low)', borderColor: 'rgba(108,122,119,0.15)', color: 'var(--stitch-on-surface)' }}
                      required
                    />
                  </div>
                </div>

                {/* Secure Note */}
                <div className="space-y-4">
                  <label className="text-label-sm uppercase tracking-widest" style={{ color: 'var(--stitch-on-surface-variant)' }}>Payment Method</label>
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest" style={{ color: 'var(--brand-primary)' }}>
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                    <span className="font-semibold">Safe & Secure checkout verified</span>
                  </div>
                  
                  {/* Payment Buttons Options */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      type="submit"
                      disabled={isCheckoutLoading}
                      className="flex items-center justify-center gap-3 p-4 border-2 rounded-2xl transition-all group border-brand-primary bg-primary/5 hover:bg-primary/10"
                      style={{ borderColor: 'var(--brand-primary)' }}
                    >
                      <span className="material-symbols-outlined text-primary group-hover:scale-105 transition-transform" style={{ color: 'var(--brand-primary)' }}>contactless</span>
                      <span className="font-bold" style={{ color: 'var(--stitch-on-surface)' }}>UPI / Razorpay Gateway</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toast('Direct Credit Card checkout is simulated via the Gateway button.')}
                      className="flex items-center justify-center gap-3 p-4 border-2 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all group"
                      style={{ borderColor: 'rgba(108, 122, 119, 0.2)' }}
                    >
                      <span className="material-symbols-outlined text-secondary group-hover:scale-105 transition-transform" style={{ color: 'var(--brand-accent)' }}>credit_card</span>
                      <span className="font-bold" style={{ color: 'var(--stitch-on-surface)' }}>Credit Card</span>
                    </button>
                  </div>
                </div>
              </form>
            </section>
          </div>

          {/* Right Column: Mirror Preview & Order Summary */}
          <div className="lg:col-span-4 space-y-8 sticky top-28">
            
            {/* Mirror Preview Desktop */}
            <section className="glass-card rounded-[2rem] p-6 relative overflow-hidden shadow-xl" style={{ background: 'var(--stitch-surface-container)', border: '1px solid rgba(108, 122, 119, 0.15)' }}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary" style={{ color: 'var(--brand-primary)', fontVariationSettings: "'FILL' 1" }}>flare</span>
                  <h3 className="font-bold text-label-md uppercase tracking-widest" style={{ color: 'var(--brand-primary)' }}>Mirror Preview</h3>
                </div>
                <span className="bg-primary/10 text-primary text-[10px] px-2.5 py-1 rounded-full font-bold" style={{ color: 'var(--brand-primary)', background: 'rgba(0, 106, 97, 0.1)' }}>AI ACTIVE</span>
              </div>

              {/* Mirror Image */}
              <div className="aspect-[3/4] rounded-2xl overflow-hidden relative group border border-outline-variant/10">
                <img
                  alt="Desktop Virtual Mirror"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida/AP1WRLsz7GKOtgnykWBDm2QddVhitjZSlieIue3FM8b7xwZbtplfVzWxfbiY5WWtRLWgFunOpIXJdM4dR3P3TGd8A-GTpT1mgkvj8NtUjQuEwyw4yEbFg3FacyLXxPLTbJipLei9CXOMCFttXMqRTKTCE5k8gESJadHljx9IQDwyvFSau7g0RUAJXMC5ZnvTg1TR5GcGB_E2yyKAyugTnMQvlmzpmAaABv7ftgIa_nRyvgp9uBgAzulqo5XFZIs"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[10px] uppercase tracking-tighter opacity-80">Current Fit Confidence</p>
                  <p className="text-xl font-bold">98% Match</p>
                </div>
              </div>

              {/* Order Summary Pricing Breakdown */}
              <div className="mt-8 space-y-4 pt-4" style={{ borderTop: '1px solid rgba(108,122,119,0.15)' }}>
                <div className="flex justify-between text-body-md">
                  <span className="text-on-surface-variant" style={{ color: 'var(--stitch-on-surface-variant)' }}>Subtotal</span>
                  <span className="font-semibold" style={{ color: 'var(--stitch-on-surface)' }}>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-body-md">
                  <span className="text-on-surface-variant" style={{ color: 'var(--stitch-on-surface-variant)' }}>Shipping</span>
                  <span className="text-primary font-bold" style={{ color: 'var(--brand-primary)' }}>FREE</span>
                </div>
                <div className="pt-4 flex justify-between items-baseline" style={{ borderTop: '1px solid rgba(108,122,119,0.1)' }}>
                  <span className="font-bold text-lg" style={{ color: 'var(--stitch-on-surface)' }}>Total</span>
                  <span className="font-bold text-2xl" style={{ color: 'var(--brand-primary)' }}>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>

                {/* Checkout Action CTA */}
                <button
                  onClick={handleCheckout}
                  disabled={isCheckoutLoading}
                  className="w-full text-white py-4 rounded-full font-bold text-lg shadow-lg hover:scale-[1.02] active:scale-95 transition-all mt-4 flex items-center justify-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #00b8a9 0%, #fc695c 100%)', boxShadow: '0 8px 24px rgba(0, 106, 97, 0.2)' }}
                >
                  {isCheckoutLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Complete Purchase</span>
                      <span className="material-symbols-outlined">chevron_right</span>
                    </>
                  )}
                </button>

                {/* Confidence Guarantee Badge */}
                <div className="flex items-center justify-center gap-2 pt-4 opacity-75">
                  <div className="flex items-center justify-center gap-1.5 py-1.5 px-4 rounded-full bg-surface-container-low border border-outline-variant/15" style={{ background: 'var(--stitch-surface-container-low)' }}>
                    <span className="material-symbols-outlined text-primary text-[18px]" style={{ color: 'var(--brand-primary)', fontVariationSettings: "'FILL' 1" }}>verified</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-on-surface-variant" style={{ color: 'var(--stitch-on-surface-variant)' }}>Stitch Confidence Guarantee</span>
                  </div>
                </div>
              </div>
            </section>
          </div>

        </div>

        {/* Style Recommendations Carousel */}
        <section className="mt-24 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: 'var(--stitch-on-surface)' }}>Complete the Look</h3>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-surface-container transition-colors" style={{ borderColor: 'rgba(108,122,119,0.2)' }}>
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-surface-container transition-colors" style={{ borderColor: 'rgba(108,122,119,0.2)' }}>
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>

          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 snap-x">
            {recommendations.map((item) => (
              <div
                key={item.id}
                className="min-w-[280px] w-[280px] bg-white dark:bg-brand-surface-dark rounded-2xl overflow-hidden group border border-outline-variant/10 transition-all duration-300 hover:shadow-lg snap-start"
                style={{ borderColor: 'rgba(108, 122, 119, 0.08)' }}
              >
                <div className="h-[340px] relative overflow-hidden bg-gray-50 border-b border-gray-100 dark:border-gray-800">
                  <img
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={item.image}
                  />
                  <button
                    onClick={() => handleAddRecToCart(item)}
                    className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-primary shadow-lg hover:scale-110 active:scale-90 transition-all border border-gray-150"
                    style={{ color: 'var(--brand-primary)' }}
                  >
                    <span className="material-symbols-outlined">add_shopping_cart</span>
                  </button>
                </div>
                <div className="p-5 space-y-1">
                  <h4 className="font-bold text-body-md" style={{ color: 'var(--stitch-on-surface)' }}>{item.name}</h4>
                  <p className="text-primary font-bold text-label-md" style={{ color: 'var(--brand-primary)' }}>₹{item.priceINR.toLocaleString('en-IN')}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Cart;

