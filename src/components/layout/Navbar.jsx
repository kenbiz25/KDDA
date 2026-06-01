import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';

const KDDA_LOGO = "/kdda_logo.png";

const navLinks = [
  { label: 'Home', path: '/Home' },
  { label: 'About Us', path: '/AboutUs' },
  { label: 'Activities & Events', path: '/Activities' },
  { label: 'About Diabetes', path: '/AboutDiabetes' },
  { label: 'Projects', path: '/Projects' },
  { label: 'Tender', path: '/Tender' },
  { label: 'Opportunities', path: '/Opportunities' },
  { label: 'Contact', path: '/Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0d0870] text-white/80 text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <a href="tel:+254743786560" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3 h-3" /> +254 743 786 560
            </a>
            <a href="mailto:kenyaddassociation@gmail.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3 h-3" /> kenyaddassociation@gmail.com
            </a>
            <span className="hidden sm:flex items-center gap-1.5">
              <MapPin className="w-3 h-3" /> Nairobi, Kenya
            </span>
          </div>
          <span className="text-white/60">Official Site of KDDA</span>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-[#2514BC] sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/Home" className="flex items-center gap-3 shrink-0">
              <img src={KDDA_LOGO} alt="KDDA" className="h-10 w-10 object-contain bg-white rounded-full p-0.5" />
              <div className="hidden sm:block">
                <span className="text-white font-bold text-sm tracking-wide" style={{fontFamily:'Montserrat,sans-serif'}}>KDDA</span>
                <span className="block text-white/60 text-[10px] leading-tight">Kenya Defeat Diabetes<br/>Association</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 text-[13px] font-medium transition-colors rounded ${
                    location.pathname === link.path
                      ? 'text-[#7ce856] bg-white/10'
                      : 'text-white/90 hover:text-[#7ce856] hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#2514BC] border-t border-white/10 pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-6 py-3 text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-[#7ce856] bg-white/10'
                    : 'text-white/90 hover:text-[#7ce856] hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}
