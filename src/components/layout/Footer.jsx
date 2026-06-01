import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ExternalLink, Facebook } from 'lucide-react';

const KDDA_LOGO = "/kdda_logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#0d0870] text-white/80">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={KDDA_LOGO} alt="KDDA" className="h-12 w-12 object-contain bg-white rounded-full p-0.5" />
              <div>
                <h3 className="text-white font-bold text-sm">KDDA</h3>
                <p className="text-[10px] text-white/50">Kenya Defeat Diabetes<br/>Association</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              KDDA is a patient-led, charitable, not-for-profit NGO registered on 21 June 2012, making diabetes, hypertension, and obesity a community agenda in Kenya.
            </p>
            <a
              href="https://www.facebook.com/groups/KenyaDefeatDiabetesAssociationKDDA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-[#7ce856] hover:text-white text-xs font-medium transition-colors"
            >
              <Facebook className="w-4 h-4" /> Follow us on Facebook
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', path: '/AboutUs' },
                { label: 'About Diabetes', path: '/AboutDiabetes' },
                { label: 'Projects', path: '/Projects' },
                { label: 'Activities & Events', path: '/Activities' },
                { label: 'Opportunities', path: '/Opportunities' },
                { label: 'Contact Us', path: '/Contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm hover:text-[#7ce856] transition-colors flex items-center gap-1.5">
                    <ExternalLink className="w-3 h-3" /> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-[#7ce856] shrink-0" />
                Nairobi, Kenya
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Phone className="w-4 h-4 text-[#7ce856] shrink-0" />
                <a href="tel:+254743786560" className="hover:text-white transition-colors">+254 743 786 560</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Mail className="w-4 h-4 text-[#7ce856] shrink-0" />
                <a href="mailto:kenyaddassociation@gmail.com" className="hover:text-white transition-colors">kenyaddassociation@gmail.com</a>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <Clock className="w-4 h-4 mt-0.5 text-[#7ce856] shrink-0" />
                Mon – Fri: 8:00 AM – 5:00 PM
              </li>
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Our Partners</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>World Diabetes Foundation (WDF)</li>
              <li>Ministry of Health, Kenya</li>
              <li>NCD Alliance Kenya (NCDAK)</li>
              <li>County Governments</li>
              <li>Meru County Health</li>
              <li>Machakos County Health</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-2 text-xs text-white/40">
          <span>© 2025 Kenya Defeat Diabetes Association (KDDA). Registered NGO – 21 June 2012. All rights reserved.</span>
          <span>Empowering communities to defeat diabetes</span>
        </div>
      </div>
    </footer>
  );
}
