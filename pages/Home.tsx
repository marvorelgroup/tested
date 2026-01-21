
import React from 'react';
import { 
  ArrowRight, Truck, ShieldCheck, BadgeCheck, Zap, Star, Heart, 
  Smartphone, Laptop, Headphones, Tablet, Watch, MousePointer2, 
  Keyboard, Power, BatteryCharging, Cable, HardDrive, Speaker, 
  Gamepad2, Camera, Shield, Box, Monitor
} from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface HomeProps {
  onNavigate: (page: string) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: Product[];
}

const Home: React.FC<HomeProps> = ({ onNavigate, onProductClick, onAddToCart, onToggleWishlist, wishlist }) => {
  const featuredProducts = PRODUCTS.slice(0, 4);
  const isInWishlist = (id: string) => wishlist.some(p => p.id === id);

  const quickOptions = [
    { name: 'iPhones', icon: Smartphone },
    { name: 'Used iPhones', icon: Smartphone },
    { name: 'Samsung', icon: Tablet },
    { name: 'Androids', icon: Smartphone },
    { name: 'MacBooks', icon: Laptop },
    { name: 'Business Laptops', icon: Monitor },
    { name: 'Used Laptops', icon: Shield },
    { name: 'Chargers', icon: BatteryCharging },
    { name: 'Power Banks', icon: Power },
    { name: 'Earbuds', icon: Headphones },
    { name: 'Speakers', icon: Speaker },
    { name: 'Smart Watches', icon: Watch },
    { name: 'Keyboard/Mouse', icon: Keyboard },
    { name: 'Docks/Hubs', icon: HardDrive },
    { name: 'Storage', icon: Box },
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 py-20 sm:py-32">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 px-3 py-1 rounded-full text-blue-400 text-sm font-medium mb-6 mx-auto md:mx-0">
              <Zap className="w-4 h-4" />
              <span>Free Delivery within Aba!</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Quality Laptops & <br />
              <span className="text-blue-500">Premium Tech.</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 mb-10 leading-relaxed">
              Find high-performance UK Used laptops, the latest iPhones, and Marvorel computer accessories. Affordable and authentic tech for everyone.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button onClick={() => onNavigate('shop')} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg flex items-center gap-2">
                Shop Gadgets <ArrowRight className="w-5 h-5" />
              </button>
              <button onClick={() => onNavigate('about')} className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold transition-all">
                About Marvorel
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 15 Icons Quick Nav Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 md:-mt-20 relative z-20">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-slate-200 border border-slate-100">
          <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-center mb-10">Department Quick Explore</h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-y-12 gap-x-6">
            {quickOptions.map((opt, i) => (
              <button 
                key={i}
                onClick={() => onNavigate('shop')}
                className="flex flex-col items-center gap-4 group"
              >
                <div className="bg-slate-50 w-14 h-14 md:w-20 md:h-20 rounded-3xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-xl group-hover:shadow-blue-200 transition-all duration-300 active:scale-95">
                  <opt.icon className="w-6 h-6 md:w-10 md:h-10" />
                </div>
                <span className="text-[9px] md:text-xs font-bold text-slate-600 text-center uppercase tracking-tight">{opt.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-5 hover:shadow-md transition-shadow">
            <div className="bg-blue-50 p-4 rounded-2xl"><ShieldCheck className="w-7 h-7 text-blue-600" /></div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Secure via Paystack</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Fast and secure payments processed by Paystack API.</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-5 hover:shadow-md transition-shadow">
            <div className="bg-green-50 p-4 rounded-2xl"><Truck className="w-7 h-7 text-green-600" /></div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Swift Delivery</h3>
              <p className="text-xs text-slate-500 leading-relaxed">24-hour delivery within Aba city limits and nationwide coverage.</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-5 hover:shadow-md transition-shadow">
            <div className="bg-purple-50 p-4 rounded-2xl"><BadgeCheck className="w-7 h-7 text-purple-600" /></div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Authentic Gear</h3>
              <p className="text-xs text-slate-500 leading-relaxed">100% genuine products with store and manufacturer warranties.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Trending in Aba</h2>
            <p className="text-sm text-slate-500">Most requested gadgets this week.</p>
          </div>
          <button onClick={() => onNavigate('shop')} className="text-blue-600 font-bold hover:text-blue-700 flex items-center gap-2 group">
            All Products <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col relative">
              <button 
                onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
                className={`absolute top-4 right-4 z-10 p-2.5 rounded-full backdrop-blur-md transition-all ${
                  isInWishlist(product.id) ? 'bg-red-500 text-white shadow-lg' : 'bg-white/80 text-slate-400 hover:text-red-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
              </button>
              
              <div className="relative aspect-square overflow-hidden cursor-pointer" onClick={() => onProductClick(product)}>
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">{product.condition}</div>
              </div>
              <div className="p-7 flex flex-col flex-grow">
                <span className="text-[10px] font-bold text-blue-600 mb-2 uppercase tracking-widest">{product.category}</span>
                <h3 className="font-bold text-slate-900 text-lg mb-3 line-clamp-1 hover:text-blue-600 transition-colors cursor-pointer" onClick={() => onProductClick(product)}>
                  {product.name}
                </h3>
                <div className="mt-auto">
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-2xl font-black text-slate-900">₦{product.price.toLocaleString()}</span>
                    {product.oldPrice && <span className="text-sm text-slate-400 line-through">₦{product.oldPrice.toLocaleString()}</span>}
                  </div>
                  <button onClick={() => onAddToCart(product)} className="w-full bg-slate-900 hover:bg-blue-600 text-white py-4 rounded-2xl font-bold transition-all active:scale-95">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
