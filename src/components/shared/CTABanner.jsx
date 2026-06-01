import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTABanner() {
  return (
    <div
      className="relative py-20"
      style={{ backgroundImage: "url('/field6.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#2514BC]/80" />

      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white">Ready to Join the Movement?</h2>
        <p className="text-white/70 mt-2 text-sm">Connect with a support group near you or volunteer with KDDA today</p>
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <a
            href="tel:+254743786560"
            className="inline-flex items-center gap-2 bg-[#b91317] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#9a0f12] transition-colors"
          >
            <Phone className="w-4 h-4" /> +254 743 786 560
          </a>
          <Link
            to="/Contact"
            className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-white hover:text-[#2514BC] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>

      {/* Concave bottom edge */}
      <div className="absolute bottom-0 left-0 right-0" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 48" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '48px' }}>
          <path d="M0,48 Q720,0 1440,48 L1440,48 L0,48 Z" fill="#f3f0ff" />
        </svg>
      </div>
    </div>
  );
}
