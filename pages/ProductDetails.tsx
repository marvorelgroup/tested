
import React, { useState } from 'react';
import { ChevronLeft, ShoppingCart, MessageCircle, Truck, ShieldCheck, BadgeCheck } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product, onBack, onAddToCart }) => {
  const [activeImage, setActiveImage] = useState(product.image);

  const handleWhatsAppInquiry = () => {
    const text = encodeURIComponent(`Hi Marvorel Store, I'm interested in the ${product.name} priced at ₦${product.price.toLocaleString()}. Is it still in stock?`);
    window.open(`https://wa.me/2348123456789?text=${text}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-8 group"
      >
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Back to Shop</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Gallery */}
        <div className="space-y-6">
          <div className="aspect-square bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
            <img 
              src={activeImage} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                  activeImage === img ? 'border-blue-600 p-0.5' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover rounded-lg" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-blue-600/10 text-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                {product.category}
              </span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
                product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-4">{product.name}</h1>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-slate-900">₦{product.price.toLocaleString()}</span>
              {product.oldPrice && (
                <span className="text-xl text-slate-400 line-through">₦{product.oldPrice.toLocaleString()}</span>
              )}
            </div>
          </div>

          <div className="prose prose-slate mb-8 max-w-none">
            <p className="text-slate-600 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 mb-10 border border-slate-100">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Specifications</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {product.specs.map((spec, i) => (
                <li key={i} className="flex items-center gap-2 text-slate-600 text-sm">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <button 
              onClick={() => onAddToCart(product)}
              disabled={!product.inStock}
              className="flex-grow bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white h-14 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-200"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
            <button 
              onClick={handleWhatsAppInquiry}
              className="flex-grow sm:flex-grow-0 sm:w-1/3 border-2 border-green-500 text-green-600 hover:bg-green-50 h-14 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs font-bold text-slate-900">Fast Delivery</p>
                <p className="text-[10px] text-slate-500">24h within Aba</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs font-bold text-slate-900">Full Warranty</p>
                <p className="text-[10px] text-slate-500">Genuine items</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <BadgeCheck className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs font-bold text-slate-900">Authentic</p>
                <p className="text-[10px] text-slate-500">100% Original</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
