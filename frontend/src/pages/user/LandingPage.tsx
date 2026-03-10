import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Clock, ShieldCheck, Star } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 bg-slate-50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <span className="text-[#ED1C24] font-bold tracking-wider uppercase text-sm mb-4 block">Established Excellence</span>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Precision Grooming for the <span className="text-[#ED1C24]">Modern Gentleman.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg">
              Experience the perfect blend of traditional barbering and contemporary style. From classic fades to hot towel shaves.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/book" className="bg-[#ED1C24] text-white px-8 py-4 rounded-md font-bold text-center hover:bg-opacity-90 transition-all shadow-lg">
                Book Appointment
              </Link>
              <Link to="/queue" className="bg-white border-2 border-slate-200 text-slate-900 px-8 py-4 rounded-md font-bold text-center hover:border-[#ED1C24] transition-all">
                Join Walk-in Queue
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="w-full h-[400px] md:h-[500px] bg-slate-200 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800" 
                alt="Barber Shop" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Scissors, title: "Expert Barbers", desc: "Master craftsmen with years of experience." },
              { icon: Clock, title: "Sms Reminders", desc: "Never miss a cut with our automated alerts." },
              { icon: ShieldCheck, title: "Premium Products", desc: "We use only the finest grooming supplies." },
              { icon: Star, title: "Top Rated", desc: "5-star service guaranteed every visit." }
            ].map((feature, i) => (
              <div key={i} className="text-center p-6 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-12 h-12 bg-red-50 text-[#ED1C24] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};