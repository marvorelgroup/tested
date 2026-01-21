
import React, { useState } from 'react';
import { CreditCard, Landmark, Phone, Smartphone, ChevronLeft, CheckCircle2, ShoppingBag, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  onComplete: () => void;
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onComplete, onBack }) => {
  const [step, setStep] = useState<'details' | 'success'>('details');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    payment: 'paystack'
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = 2500;
  const total = subtotal + delivery;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    onComplete();
  };

  if (step === 'success') {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Order Received!</h1>
        <p className="text-slate-600 text-lg mb-10 leading-relaxed">
          Thank you for shopping with Marvorel Store. We've received your request and your Paystack transaction is being verified.
        </p>
        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-10 text-left">
          <h3 className="font-bold text-slate-900 mb-4">What's Next?</h3>
          <ul className="space-y-4 text-sm text-slate-600">
            <li className="flex gap-3"><div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] flex-shrink-0">1</div> <span>Our team will confirm your <strong>Paystack</strong> payment status.</span></li>
            <li className="flex gap-3"><div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] flex-shrink-0">2</div> <span>You will receive an automated receipt via email.</span></li>
            <li className="flex gap-3"><div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] flex-shrink-0">3</div> <span>An agent will contact you on WhatsApp (+234 812 345 6789) to finalize delivery.</span></li>
          </ul>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-2 mx-auto hover:bg-blue-600 transition-all shadow-xl active:scale-95"
        >
          <ShoppingBag className="w-5 h-5" />
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-8 group"
      >
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Return to Cart</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-8">Checkout Information</h2>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                  <input 
                    required
                    type="email" 
                    className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Phone</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Delivery Address (Nigeria)</label>
                <textarea 
                  required
                  rows={3}
                  className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                ></textarea>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900">Payment Gateway</h3>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">SECURED BY PAYSTACK</span>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <label className={`flex items-center gap-5 p-6 rounded-3xl border-2 cursor-pointer transition-all ${
                  formData.payment === 'paystack' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 hover:border-slate-200'
                }`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    className="sr-only"
                    checked={formData.payment === 'paystack'}
                    onChange={() => setFormData({...formData, payment: 'paystack'})}
                  />
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    formData.payment === 'paystack' ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Card, Bank, or USSD (Paystack)</p>
                    <p className="text-xs text-slate-500">Secure payment via Paystack API</p>
                  </div>
                </label>
                
                <label className={`flex items-center gap-5 p-6 rounded-3xl border-2 cursor-pointer transition-all ${
                  formData.payment === 'transfer' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 hover:border-slate-200'
                }`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    className="sr-only"
                    checked={formData.payment === 'transfer'}
                    onChange={() => setFormData({...formData, payment: 'transfer'})}
                  />
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    formData.payment === 'transfer' ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <Landmark className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Direct Bank Transfer</p>
                    <p className="text-xs text-slate-500">Manual confirmation via WhatsApp</p>
                  </div>
                </label>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-[2rem] font-bold text-xl transition-all shadow-2xl shadow-blue-100 mt-6 active:scale-[0.98]"
            >
              Securely Pay ₦{total.toLocaleString()}
            </button>
          </form>
        </div>

        <div>
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm sticky top-24">
            <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-2">
              Order Summary <div className="h-1 flex-grow bg-slate-50 ml-2" />
            </h3>
            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-5">
                  <div className="w-20 h-20 bg-slate-50 rounded-2xl overflow-hidden flex-shrink-0 border border-slate-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-bold text-slate-900 text-sm line-clamp-2 mb-1">{item.name}</h4>
                    <p className="text-xs text-slate-500">{item.quantity} Unit{item.quantity > 1 ? 's' : ''}</p>
                    <p className="text-sm font-bold text-blue-600 mt-1">₦{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-8 border-t border-slate-100">
              <div className="flex justify-between text-slate-500 text-sm">
                <span>Items Subtotal</span>
                <span className="font-medium text-slate-900">₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500 text-sm">
                <span>Nationwide Shipping</span>
                <span className="font-medium text-slate-900">₦{delivery.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pt-6 border-t border-slate-100">
                <span className="text-xl font-bold text-slate-900">Grand Total</span>
                <span className="text-3xl font-black text-blue-600">₦{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-10 p-5 bg-blue-50/50 rounded-2xl flex items-start gap-4 border border-blue-100">
              <ShieldCheck className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
              <p className="text-xs text-slate-600 leading-relaxed">
                Payments are processed through <strong>Paystack</strong>. Your card details are never stored on our servers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
