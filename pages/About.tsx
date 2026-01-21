
import React from 'react';
import { Target, Users, Landmark, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      <section className="bg-slate-900 text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-5xl font-extrabold mb-6 tracking-tight">Our Story</h1>
          <p className="text-xl text-slate-400 leading-relaxed">
            From Aba to the rest of Nigeria, Marvorel Store is redefining the gadget shopping experience.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">Premium Tech for Every Nigerian</h2>
            <p className="text-slate-600 leading-relaxed">
              Marvorel Store is a premium Nigerian online gadget and electronics store owned by **Marvorel International Limited**. Established with a focus on affordability and authenticity, we provide top-tier smartphones, mobile accessories, and smart gadgets to the bustling city of Aba and across Nigeria.
            </p>
            <p className="text-slate-600 leading-relaxed">
              In a market often saturated with counterfeit items, Marvorel Store stands out as a beacon of trust. We source our products directly from manufacturers and certified distributors to ensure that every device you purchase from us is 100% genuine.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div>
                <h4 className="text-4xl font-extrabold text-blue-600 mb-1">50k+</h4>
                <p className="text-sm text-slate-500 font-medium">Gadgets Sold</p>
              </div>
              <div>
                <h4 className="text-4xl font-extrabold text-blue-600 mb-1">10k+</h4>
                <p className="text-sm text-slate-500 font-medium">Happy Customers</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-100 rounded-[2rem] -rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&q=80&w=1000" 
              alt="Our Story" 
              className="relative w-full h-auto rounded-[2rem] shadow-xl"
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
              <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-blue-100">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To democratize access to high-quality gadgets and technology for all Nigerians, starting from our base in Aba.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
              <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-blue-100">
                <Landmark className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Core Values</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Trust, integrity, and efficiency are the pillars of Marvorel. We don't just sell gadgets; we build long-term relationships.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
              <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-blue-100">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Our Team</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                A dedicated group of tech enthusiasts and customer service experts committed to helping you find your perfect device.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
