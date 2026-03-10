import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const UserLayout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <header className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-slate-100 shadow-sm">
        <nav className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-slate-900">
            The Gentleman's <span className="text-[#ED1C24]">Quarter</span>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-slate-600 hover:text-[#ED1C24] font-medium transition-colors">Services</a>
            <Link to="/queue" className="text-slate-600 hover:text-[#ED1C24] font-medium transition-colors">Live Queue</Link>
            <Link to="/book" className="bg-[#ED1C24] text-white px-6 py-2.5 rounded-md font-medium hover:bg-opacity-90 transition-all shadow-md">
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-[#ED1C24] text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 p-4 space-y-4 flex flex-col">
            <a href="#services" className="py-2 font-medium" onClick={() => setIsMenuOpen(false)}>Services</a>
            <Link to="/queue" className="py-2 font-medium" onClick={() => setIsMenuOpen(false)}>Live Queue</Link>
            <Link to="/book" className="bg-[#ED1C24] text-white px-6 py-3 rounded-md font-medium text-center" onClick={() => setIsMenuOpen(false)}>
              Book Now
            </Link>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">The Gentleman's Quarter</h3>
            <p className="text-slate-400">Precision grooming for the modern gentleman. Established excellence since 2010.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <ul className="text-slate-400 space-y-2">
              <li>Mon - Fri: 9am - 8pm</li>
              <li>Saturday: 8am - 6pm</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-slate-400">123 Barber Street, London</p>
            <p className="text-slate-400">+44 20 7123 4567</p>
          </div>
        </div>
      </footer>
    </div>
  );
};