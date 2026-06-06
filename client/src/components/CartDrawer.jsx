import React from 'react';
import { Link } from 'react-router-dom';
import { HiX, HiMinus, HiPlus, HiTrash, HiOutlineShoppingBag } from 'react-icons/hi';
import useCartStore from '../context/CartContext';

const CartDrawer = () => {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, totalAmount } = useCartStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md transform transition-all duration-500 ease-in-out">
          <div className="h-full flex flex-col bg-white dark:bg-brand-surface-dark shadow-2xl border-l border-gray-100 dark:border-gray-800">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-gray-800">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <HiOutlineShoppingBag className="w-5 h-5 text-brand-primary" />
                Shopping Cart
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              >
                <HiX className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 py-6 overflow-y-auto px-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                    <HiOutlineShoppingBag className="w-8 h-8 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">Your cart is empty</h3>
                    <p className="text-sm text-brand-text-secondary mt-1">
                      Looks like you haven't added anything to your cart yet.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="btn-primary text-sm font-semibold"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex py-4 border-b border-gray-100 dark:border-gray-800 last:border-0"
                  >
                    <div className="h-20 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover object-center"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                          <HiOutlineShoppingBag className="text-gray-400 w-6 h-6" />
                        </div>
                      )}
                    </div>

                    <div className="ml-4 flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between text-base font-medium text-gray-900 dark:text-white">
                          <h3 className="line-clamp-1 font-bold text-sm">{item.name}</h3>
                          <p className="ml-4 font-bold text-sm text-brand-primary">₹{item.price}</p>
                        </div>
                        <p className="mt-1 text-xs text-brand-text-secondary flex gap-2">
                          <span>Size: <strong className="text-gray-700 dark:text-gray-300">{item.size}</strong></span>
                          <span>Color: <strong className="text-gray-700 dark:text-gray-300">{item.color}</strong></span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                            className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
                          >
                            <HiMinus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 font-bold text-sm text-gray-900 dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                            className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
                          >
                            <HiPlus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Remove button */}
                        <button
                          onClick={() => removeItem(item.productId, item.size, item.color)}
                          className="flex items-center text-xs font-semibold text-brand-accent hover:text-red-700 gap-1"
                        >
                          <HiTrash className="w-4 h-4" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 dark:border-gray-800 px-6 py-6 space-y-4">
                <div className="flex justify-between text-base font-bold text-gray-900 dark:text-white">
                  <span>Subtotal</span>
                  <span className="text-lg text-brand-primary">₹{totalAmount}</span>
                </div>
                <p className="text-xs text-brand-text-secondary">
                  Shipping and taxes calculated at checkout.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="flex-1 btn-outline py-2.5 text-center text-sm font-semibold rounded-xl"
                  >
                    Close
                  </button>
                  <Link
                    to="/cart"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 btn-primary py-2.5 text-center text-sm font-semibold rounded-xl flex items-center justify-center"
                  >
                    View Cart & Checkout
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
