
import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Grid, List, Check, Smartphone, Heart } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../constants';
import { Product } from '../types';

interface ShopProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: Product[];
}

const Shop: React.FC<ShopProps> = ({ onProductClick, onAddToCart, onToggleWishlist, wishlist }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const isInWishlist = (id: string) => wishlist.some(p => p.id === id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Our Store</h1>
          <p className="text-slate-500">Showing {filteredProducts.length} premium gadgets</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative flex-grow sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search gadgets..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Sort by: Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 space-y-10">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6">Categories</h3>
            <div className="space-y-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between group ${
                    selectedCategory === cat 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="font-medium">{cat}</span>
                  {selectedCategory === cat && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-blue-600 p-6 rounded-3xl text-white relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="font-bold text-xl mb-3">Marvorel Deal</h4>
              <p className="text-blue-100 text-sm mb-6">Get 5% off when you pay with Marvorel Pay Wallet!</p>
              <button className="bg-white text-blue-600 px-4 py-2 rounded-lg text-sm font-bold w-full">Learn More</button>
            </div>
            <Smartphone className="absolute -bottom-6 -right-6 w-32 h-32 text-blue-500/30 rotate-12" />
          </div>
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 relative">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
                    className={`absolute top-4 right-4 z-10 p-2.5 rounded-full backdrop-blur-md shadow-sm transition-all ${
                      isInWishlist(product.id) ? 'bg-red-500 text-white' : 'bg-white/80 text-slate-400 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                  </button>

                  <div 
                    className="relative aspect-square overflow-hidden cursor-pointer"
                    onClick={() => onProductClick(product)}
                  >
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {product.condition === 'Fairly Used' && (
                      <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                        Fairly Used
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-[10px] font-bold text-blue-600 mb-1 uppercase tracking-wider">{product.category}</p>
                    <h3 
                      className="font-bold text-slate-900 mb-2 truncate hover:text-blue-600 transition-colors cursor-pointer"
                      onClick={() => onProductClick(product)}
                    >
                      {product.name}
                    </h3>
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-xl font-extrabold text-slate-900">₦{product.price.toLocaleString()}</span>
                      {product.oldPrice && (
                        <span className="text-sm text-slate-400 line-through font-medium">₦{product.oldPrice.toLocaleString()}</span>
                      )}
                    </div>
                    <button 
                      onClick={() => onAddToCart(product)}
                      className="w-full bg-slate-50 border border-slate-200 hover:bg-blue-600 hover:text-white text-slate-900 py-3 rounded-xl font-bold transition-all active:scale-95"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-16 text-center border border-dashed border-slate-200">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                <Search className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">No gadgets found</h2>
              <p className="text-slate-500 mb-8">We couldn't find anything matching your search. Try another term!</p>
              <button 
                onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
