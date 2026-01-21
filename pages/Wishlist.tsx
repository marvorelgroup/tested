
import React from 'react';
import { Heart, Trash2, ShoppingCart, Share2, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface WishlistProps {
  items: Product[];
  onRemove: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
  onNavigate: (page: string) => void;
}

const Wishlist: React.FC<WishlistProps> = ({ items, onRemove, onAddToCart, onProductClick, onNavigate }) => {
  const handleShare = () => {
    if (items.length === 0) return;
    const itemNames = items.map(i => `- ${i.name} (₦${i.price.toLocaleString()})`).join('%0A');
    const text = encodeURIComponent(`Check out my Marvorel Store Wishlist!%0A%0A${itemNames}%0A%0AView more at MarvorelStore.com`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2 flex items-center gap-3">
            My Wishlist <Heart className="w-8 h-8 text-red-500 fill-current" />
          </h1>
          <p className="text-slate-500 font-medium">Keep track of gadgets you're eyeing.</p>
        </div>

        {items.length > 0 && (
          <button 
            onClick={handleShare}
            className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-green-100"
          >
            <Share2 className="w-5 h-5" />
            Share via WhatsApp
          </button>
        )}
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((product) => (
            <div key={product.id} className="group bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-500">
              <div 
                className="relative aspect-[4/3] overflow-hidden cursor-pointer"
                onClick={() => onProductClick(product)}
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <button 
                  onClick={(e) => { e.stopPropagation(); onRemove(product.id); }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-slate-400 hover:text-red-500 shadow-sm transition-colors"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8">
                <p className="text-xs font-bold text-blue-600 mb-2 uppercase tracking-widest">{product.category}</p>
                <h3 className="text-xl font-bold text-slate-900 mb-4 truncate">{product.name}</h3>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-2xl font-black text-slate-900">₦{product.price.toLocaleString()}</span>
                  <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">In Stock</span>
                </div>
                <button 
                  onClick={() => onAddToCart(product)}
                  className="w-full bg-slate-900 hover:bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-[3rem] py-24 px-8 text-center border-2 border-dashed border-slate-100 max-w-2xl mx-auto shadow-sm">
          <div className="bg-red-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-red-300">
            <Heart className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Your wishlist is empty</h2>
          <p className="text-slate-500 mb-10 text-lg">Start exploring our gadgets and save your favorites here!</p>
          <button 
            onClick={() => onNavigate('shop')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 mx-auto transition-all shadow-xl shadow-blue-100"
          >
            Start Shopping <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
