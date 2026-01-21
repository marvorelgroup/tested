
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Wishlist from './pages/Wishlist';
import { Product, CartItem, AiPersona, UserPreferences } from './types';
import { X, Trash2, Plus, Minus, Smartphone, Sparkles, Send, Heart, Camera, Settings, Upload, Wand2, Download, Image as ImageIcon } from 'lucide-react';
import { getGadgetAdvice, analyzeImage, generateProductVisual } from './services/geminiService';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // AI Assistant State
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiView, setAiView] = useState<'chat' | 'lens' | 'studio' | 'settings'>('chat');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Consulting Marvorel Intelligence...');
  
  // AI Preferences
  const [preferences, setPreferences] = useState<UserPreferences>({
    aiPersona: 'helpful',
    customInstructions: ''
  });

  // Lens State
  const [selectedFile, setSelectedFile] = useState<{data: string, type: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('details');
    window.scrollTo(0, 0);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const isExist = prev.find(p => p.id === product.id);
      if (isExist) return prev.filter(p => p.id !== product.id);
      return [...prev, product];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setSelectedFile({ data: base64String, type: file.type });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiAction = async () => {
    setIsAiLoading(true);
    
    if (aiView === 'studio') {
      setLoadingMessage('Crafting professional product visual...');
      const imgUrl = await generateProductVisual(aiPrompt);
      setGeneratedImageUrl(imgUrl);
      setIsAiLoading(false);
      return;
    }

    let responseText = "";
    const personaInstruction = {
      helpful: "Be friendly and encouraging. Mention local Aba stores if possible.",
      expert: "Focus on technical specifications, chipsets, and long-term durability metrics.",
      bargain: "Focus heavily on price-to-performance ratio and getting the best value for money.",
      concise: "Keep responses under 50 words. Bullet points only."
    }[preferences.aiPersona];

    const systemInstruction = `You are an AI for Marvorel Store. ${personaInstruction} ${preferences.customInstructions}`;

    if (aiView === 'lens' && selectedFile) {
      setLoadingMessage('Analyzing gadget details...');
      const prompt = aiPrompt || "Explain what this is and how it relates to gadgets. Extract any text like serial numbers, prices, or specs.";
      const res = await analyzeImage(selectedFile.data, selectedFile.type, prompt);
      responseText = res || "I couldn't analyze the image.";
    } else {
      if (!aiPrompt.trim()) {
        setIsAiLoading(false);
        return;
      }
      setLoadingMessage('Searching knowledge base...');
      const res = await getGadgetAdvice(aiPrompt, systemInstruction);
      responseText = res || "I couldn't generate advice right now.";
    }
    
    setAiResponse(responseText);
    setIsAiLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-blue-600 selection:text-white">
      <Header 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
        wishlistCount={wishlist.length}
        onCartToggle={() => setIsCartOpen(!isCartOpen)} 
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />

      <main className="flex-grow">
        {currentPage === 'home' && (
          <Home onNavigate={handleNavigate} onProductClick={handleProductClick} onAddToCart={addToCart} onToggleWishlist={toggleWishlist} wishlist={wishlist} />
        )}
        {currentPage === 'shop' && (
          <Shop onProductClick={handleProductClick} onAddToCart={addToCart} onToggleWishlist={toggleWishlist} wishlist={wishlist} />
        )}
        {currentPage === 'wishlist' && (
          <Wishlist 
            items={wishlist} 
            onRemove={(id) => setWishlist(p => p.filter(x => x.id !== id))} 
            onAddToCart={addToCart}
            onProductClick={handleProductClick}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'details' && selectedProduct && (
          <ProductDetails product={selectedProduct} onBack={() => handleNavigate('shop')} onAddToCart={addToCart} />
        )}
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
        {currentPage === 'faq' && <FAQ />}
        {currentPage === 'checkout' && (
          <Checkout cart={cart} onComplete={() => setCart([])} onBack={() => handleNavigate('shop')} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppButton />

      {/* AI Assistant Floating Button */}
      <div className="fixed bottom-24 right-6 z-40 flex flex-col gap-3">
        <button 
          onClick={() => {
            setIsAiOpen(true);
            setAiView('chat');
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center gap-2 group"
        >
          <Sparkles className="w-7 h-7" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-bold pr-0 group-hover:pr-2">Ask AI Advisor</span>
        </button>
      </div>

      {/* AI Assistant Modal */}
      {isAiOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in duration-300">
            {/* AI Modal Header */}
            <div className="bg-slate-900 p-8 flex flex-col gap-6 text-white">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-600 p-2 rounded-xl">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">Marvorel AI Studio</h3>
                    <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Intelligent Gadget Support</p>
                  </div>
                </div>
                <button onClick={() => setIsAiOpen(false)} className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* AI Navigation Tabs */}
              <div className="flex bg-white/5 p-1.5 rounded-2xl overflow-x-auto no-scrollbar">
                <button 
                  onClick={() => { setAiView('chat'); setAiResponse(null); setGeneratedImageUrl(null); }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all min-w-fit ${aiView === 'chat' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                >
                  <Send className="w-4 h-4" /> Chat
                </button>
                <button 
                  onClick={() => { setAiView('lens'); setAiResponse(null); setGeneratedImageUrl(null); }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all min-w-fit ${aiView === 'lens' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                >
                  <Camera className="w-4 h-4" /> Lens
                </button>
                <button 
                  onClick={() => { setAiView('studio'); setAiResponse(null); setGeneratedImageUrl(null); }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all min-w-fit ${aiView === 'studio' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                >
                  <Wand2 className="w-4 h-4" /> Studio
                </button>
                <button 
                  onClick={() => { setAiView('settings'); setAiResponse(null); setGeneratedImageUrl(null); }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all min-w-fit ${aiView === 'settings' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                >
                  <Settings className="w-4 h-4" /> Config
                </button>
              </div>
            </div>

            {/* AI Modal Content */}
            <div className="p-10 flex-grow space-y-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {aiView === 'chat' && (
                <>
                  {aiResponse ? (
                    <div className="space-y-6">
                      <div className="bg-blue-50/50 p-8 rounded-3xl border border-blue-100 animate-in slide-in-from-bottom-2">
                        <div className="prose prose-blue text-slate-700 leading-relaxed text-base italic">
                          {aiResponse}
                        </div>
                      </div>
                      <button 
                        onClick={() => {setAiResponse(null); setAiPrompt('');}}
                        className="text-blue-600 font-bold hover:underline"
                      >
                        Ask another question...
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <p className="text-slate-500 font-medium">Ask me anything about gadgets, specs, or what's trending in Aba right now.</p>
                      <div className="relative group">
                        <textarea 
                          value={aiPrompt}
                          onChange={(e) => setAiPrompt(e.target.value)}
                          placeholder="e.g., Which iPhone has the best battery for long journeys?"
                          className="w-full p-6 bg-slate-50 border border-slate-200 rounded-3xl h-40 focus:ring-4 focus:ring-blue-100 focus:bg-white outline-none transition-all resize-none text-slate-700 font-medium placeholder:text-slate-400"
                        />
                        <button 
                          onClick={handleAiAction}
                          disabled={isAiLoading || !aiPrompt.trim()}
                          className="absolute bottom-4 right-4 bg-blue-600 text-white px-6 py-3 rounded-2xl disabled:bg-slate-300 transition-all shadow-lg hover:shadow-blue-200 font-bold flex items-center gap-2"
                        >
                          {isAiLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Send <Send className="w-4 h-4" /></>}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {aiView === 'lens' && (
                <div className="space-y-8">
                  {aiResponse ? (
                    <div className="space-y-6">
                      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 animate-in slide-in-from-bottom-2">
                        <p className="text-slate-700 leading-relaxed">{aiResponse}</p>
                      </div>
                      <button onClick={() => {setAiResponse(null); setSelectedFile(null);}} className="text-blue-600 font-bold">Try another scan</button>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-900">Marvorel Lens</h4>
                        <p className="text-sm text-slate-500">Upload a receipt, menu, or gadget box for instant analysis.</p>
                      </div>
                      
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileUpload} 
                        accept="image/*" 
                        className="hidden" 
                      />

                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-[2rem] p-12 text-center cursor-pointer transition-all ${selectedFile ? 'border-blue-600 bg-blue-50/20' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'}`}
                      >
                        {selectedFile ? (
                          <div className="space-y-4">
                            <img 
                              src={`data:${selectedFile.type};base64,${selectedFile.data}`} 
                              alt="Upload preview" 
                              className="max-h-48 mx-auto rounded-xl shadow-lg"
                            />
                            <p className="text-sm font-bold text-blue-600">Image loaded! Click to change.</p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-slate-400">
                              <Upload className="w-8 h-8" />
                            </div>
                            <p className="font-bold text-slate-600">Click to upload or drag & drop</p>
                            <p className="text-xs text-slate-400">JPG, PNG or WEBP (max 5MB)</p>
                          </div>
                        )}
                      </div>

                      {selectedFile && (
                        <div className="relative">
                          <textarea 
                            value={aiPrompt}
                            onChange={(e) => setAiPrompt(e.target.value)}
                            placeholder="What should I do with this image? (e.g. Extract prices, Translate text, Summarize specs)"
                            className="w-full p-6 bg-slate-50 border border-slate-200 rounded-3xl h-32 outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                          />
                          <button 
                            onClick={handleAiAction}
                            disabled={isAiLoading}
                            className="w-full mt-4 bg-blue-600 text-white py-4 rounded-2xl font-bold transition-all shadow-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                          >
                            {isAiLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Analyze Image'}
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {aiView === 'studio' && (
                <div className="space-y-8">
                  {generatedImageUrl ? (
                    <div className="space-y-6">
                      <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 animate-in zoom-in-95">
                        <img src={generatedImageUrl} alt="Generated Gadget" className="w-full h-auto rounded-2xl shadow-xl" />
                      </div>
                      <div className="flex gap-4">
                        <a 
                          href={generatedImageUrl} 
                          download="marvorel-design.jpg"
                          className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
                        >
                          <Download className="w-5 h-5" /> Download Design
                        </a>
                        <button 
                          onClick={() => {setGeneratedImageUrl(null); setAiPrompt('');}}
                          className="flex-1 border-2 border-slate-200 py-4 rounded-2xl font-bold"
                        >
                          New Concept
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-900 flex items-center gap-2">
                          <ImageIcon className="w-5 h-5 text-blue-600" />
                          Creative Image Studio
                        </h4>
                        <p className="text-sm text-slate-500">Generate professional product photos or futuristic tech concepts using Imagen 4.0.</p>
                      </div>
                      <div className="relative group">
                        <textarea 
                          value={aiPrompt}
                          onChange={(e) => setAiPrompt(e.target.value)}
                          placeholder="Describe your vision (e.g. A transparent glass smartphone on a minimalist wood table, neon blue accents, ultra-realistic...)"
                          className="w-full p-6 bg-slate-50 border border-slate-200 rounded-3xl h-40 focus:ring-4 focus:ring-blue-100 focus:bg-white outline-none transition-all resize-none text-slate-700 font-medium"
                        />
                        <button 
                          onClick={handleAiAction}
                          disabled={isAiLoading || !aiPrompt.trim()}
                          className="absolute bottom-4 right-4 bg-blue-600 text-white px-8 py-3 rounded-2xl disabled:bg-slate-300 transition-all shadow-lg hover:shadow-blue-200 font-bold flex items-center gap-2"
                        >
                          {isAiLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Generate <Wand2 className="w-4 h-4" /></>}
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          "Futuristic gaming laptop with RGB smoke",
                          "Minimalist earbud charging case design",
                          "Smartphone with holographic display",
                          "High-end titanium smartwatch concept"
                        ].map((suggestion, i) => (
                          <button 
                            key={i}
                            onClick={() => setAiPrompt(suggestion)}
                            className="text-[10px] text-slate-400 bg-slate-50 hover:bg-slate-100 p-3 rounded-xl border border-slate-100 text-left transition-colors font-medium"
                          >
                            "{suggestion}"
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {aiView === 'settings' && (
                <div className="space-y-10">
                  <div className="space-y-6">
                    <h4 className="font-bold text-slate-900 text-lg">AI Persona</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {(['helpful', 'expert', 'bargain', 'concise'] as AiPersona[]).map((p) => (
                        <button
                          key={p}
                          onClick={() => setPreferences({ ...preferences, aiPersona: p })}
                          className={`p-5 rounded-2xl border-2 text-left transition-all ${preferences.aiPersona === p ? 'border-blue-600 bg-blue-50' : 'border-slate-100 hover:border-slate-200'}`}
                        >
                          <p className="font-bold text-slate-900 capitalize">{p}</p>
                          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">
                            {p === 'helpful' ? 'Friendly & Local' : p === 'expert' ? 'Technical Spec Focus' : p === 'bargain' ? 'Price Warrior' : 'Fast & Short'}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-900 text-lg">Custom Instructions</h4>
                    <textarea 
                      value={preferences.customInstructions}
                      onChange={(e) => setPreferences({...preferences, customInstructions: e.target.value})}
                      placeholder="e.g. Always compare items to the iPhone 13 Pro. Prefer Android over iOS. Speak in Pidgin English sometimes."
                      className="w-full p-6 bg-slate-50 border border-slate-200 rounded-3xl h-40 outline-none focus:ring-4 focus:ring-blue-100 transition-all resize-none"
                    />
                  </div>
                  
                  <div className="bg-blue-600 p-6 rounded-3xl text-white flex items-center gap-4">
                    <Sparkles className="w-8 h-8" />
                    <div>
                      <p className="font-bold">Preferences Saved!</p>
                      <p className="text-sm text-blue-100">AI responses will now follow your custom style.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Loading Overlay */}
            {isAiLoading && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
                <div className="relative mb-6">
                  <div className="w-20 h-20 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
                  <Sparkles className="w-8 h-8 text-blue-600 absolute inset-0 m-auto animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{loadingMessage}</h3>
                <p className="text-sm text-slate-500 max-w-xs">Marvorel's advanced intelligence is processing your request. One moment...</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="w-screen max-w-md flex flex-col bg-white shadow-2xl animate-in slide-in-from-right duration-300">
              <div className="flex items-center justify-between p-8 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                  Cart
                  <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    {cart.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="bg-slate-200/50 p-2 rounded-full hover:bg-slate-200 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-8 space-y-8 custom-scrollbar">
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-6 group">
                      <div className="w-24 h-24 bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-slate-900 text-base truncate">{item.name}</h4>
                          <button onClick={() => removeFromCart(item.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-blue-600 font-extrabold text-lg mb-4">₦{item.price.toLocaleString()}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-2">
                            <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white hover:text-blue-600 transition-all"><Minus className="w-4 h-4" /></button>
                            <span className="w-8 text-center text-sm font-bold text-slate-900">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white hover:text-blue-600 transition-all"><Plus className="w-4 h-4" /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <div className="bg-slate-50 p-8 rounded-full mb-8">
                      <Smartphone className="w-16 h-16 text-slate-200" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2 text-xl">Your cart is empty</h3>
                    <p className="text-sm text-slate-400 mb-10 max-w-[200px]">Time to find your next favorite tech gadget!</p>
                    <button 
                      onClick={() => {setIsCartOpen(false); handleNavigate('shop');}}
                      className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-blue-100 transition-all active:scale-95"
                    >
                      Browse Store
                    </button>
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-8 border-t border-slate-100 space-y-6 bg-slate-50/50">
                  <div className="flex justify-between items-center text-slate-500 font-medium">
                    <span>Subtotal</span>
                    <span className="font-bold text-slate-900">₦{cart.reduce((sum, i) => sum + (i.price * i.quantity), 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-slate-900">Total</span>
                    <span className="text-3xl font-black text-blue-600">₦{cart.reduce((sum, i) => sum + (i.price * i.quantity), 0).toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => {setIsCartOpen(false); setCurrentPage('checkout');}}
                    className="w-full bg-slate-900 hover:bg-blue-600 text-white py-5 rounded-2xl font-bold text-xl transition-all shadow-2xl active:scale-95"
                  >
                    Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
