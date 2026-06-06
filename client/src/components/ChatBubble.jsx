import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineSparkles, HiOutlineShoppingBag } from 'react-icons/hi';

const ChatBubble = ({ message }) => {
  const { role, content, recommendedProducts } = message;

  const isUser = role === 'user';

  return (
    <div className={`flex w-full items-start space-x-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {/* Stylist Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center text-white shadow-sm flex-shrink-0">
          <HiOutlineSparkles className="w-4 h-4 text-white" />
        </div>
      )}

      {/* Message content box */}
      <div className={`max-w-[75%] rounded-2xl p-4 shadow-sm flex flex-col space-y-3 ${
        isUser
          ? 'bg-brand-primary text-white rounded-tr-none'
          : 'bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 text-gray-900 dark:text-gray-100 rounded-tl-none'
      }`}>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>

        {/* Recommended Products nested inside Chat Bubble */}
        {!isUser && recommendedProducts && recommendedProducts.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800/80 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-primary flex items-center gap-1">
              <HiOutlineShoppingBag className="w-3.5 h-3.5" />
              Stylist Pick
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recommendedProducts.map((prod) => (
                <Link
                  key={prod._id || prod.id}
                  to={`/products/${prod._id || prod.id}`}
                  className="flex items-center p-2 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/40 dark:hover:bg-gray-800/80 transition-colors border border-gray-100 dark:border-gray-800"
                >
                  <img
                    src={prod.images?.[0]?.url || prod.images?.[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80'}
                    alt={prod.name}
                    className="w-10 h-12 object-cover rounded-md flex-shrink-0"
                  />
                  <div className="ml-2.5 overflow-hidden">
                    <p className="text-xs font-bold text-gray-950 dark:text-white line-clamp-1">{prod.name}</p>
                    <p className="text-[10px] text-brand-text-secondary mt-0.5">{prod.brand}</p>
                    <p className="text-xs font-bold text-brand-primary mt-1">₹{prod.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary flex-shrink-0 font-bold text-xs uppercase">
          me
        </div>
      )}
    </div>
  );
};

export default ChatBubble;
