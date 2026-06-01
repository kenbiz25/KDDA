import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Heart, Clock, Calendar, ArrowRight, Users, BookOpen, Megaphone } from 'lucide-react';
import StatsRow from '../components/shared/StatsRow';
import CTABanner from '../components/shared/CTABanner';

const heroImages = ['/field3.jpg', '/field1.jpeg'];

const services = [
  { icon: Users, title: 'Support Groups', desc: 'Over 400 patient support groups across 25+ counties providing peer support, education, and self-management guidance.' },
  { icon: Megaphone, title: 'Awareness Camps', desc: 'Free community screening camps for diabetes, hypertension, and obesity in churches, schools, and community spaces.' },
  { icon: BookOpen, title: 'Peer Education', desc: 'Training peer educators and Trainers of Trainers (TOTs) to spread diabetes management knowledge in their communities.' },
  { icon: Heart, title: 'Advocacy', desc: 'Lobbying for better access to diabetes medicines and care, and partnering with county governments and the Ministry of Health.' },
];

function WorkHoursBar() {
  const [timeLeft, setTimeLeft] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const day = now.getDay();
      const totalSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
      const openSec = 8 * 3600;
      const closeSec = 17 * 3600;

      if (day === 0 || day === 6) {
        setStatus('closed'); setTimeLeft('');
      } else if (totalSec >= openSec && totalSec < closeSec) {
        setStatus('open');
        const diff = closeSec - totalSec;
        setTimeLeft(`${Math.floor(diff / 3600)}h ${Math.floor((diff % 3600) / 60)}m ${diff % 60}s`);
      } else {
        setStatus('closed'); setTimeLeft('');
      }
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-4 flex-wrap py-8 px-4">
      <div className="flex items-center gap-3 text-white">
        <div className="p-2.5 bg-[#0d0870]/70 rounded-xl border border-white/10">
          <Clock className="w-5 h-5 text-[#7ce856]" />
        </div>
        <div>
          <h3 className="font-bold text-base leading-tight">Office Hours</h3>
          <p className="text-white/55 text-xs">Nairobi, Kenya</p>
        </div>
      </div>

      <div className="hidden md:block w-px h-10 bg-white/20" />

      <div className="bg-[#0d0870]/80 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-3 text-center">
        <div className="text-white/55 text-xs uppercase tracking-wider">Mon – Fri</div>
        <div className="text-white font-bold text-sm mt-0.5">8:00 AM – 5:00 PM</div>
      </div>

      <div className="bg-[#0d0870]/80 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-3 text-center">
        <div className="text-white/55 text-xs uppercase tracking-wider">Sat – Sun</div>
        <div className="text-white/45 font-bold text-sm mt-0.5">Closed</div>
      </div>

      <div className={`rounded-xl px-5 py-3 text-center border backdrop-blur-sm ${
        status === 'open'
          ? 'bg-emerald-900/70 border-emerald-500/30'
          : 'bg-rose-900/70 border-rose-500/30'
      }`}>
        <div className="text-white/55 text-xs uppercase tracking-wider">
          {status === 'open' ? 'Closes in' : 'Today'}
        </div>
        <div className={`font-bold text-sm mt-0.5 font-mono ${status === 'open' ? 'text-emerald-300' : 'text-rose-300'}`}>
          {status === 'open' ? timeLeft : 'Closed Now'}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setImgIndex(i => (i + 1) % heroImages.length), 20000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      {/* ── HERO + WORK HOURS ── */}
      <section className="relative overflow-hidden min-h-screen flex flex-col">
        {heroImages.map((src, i) => (
          <div
            key={src}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${src}')`,
              opacity: i === imgIndex ? 1 : 0,
              transition: 'opacity 1.4s ease-in-out',
            }}
          />
        ))}
        <div className="absolute inset-0 bg-[#050320]/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050320]/55 via-[#050320]/20 to-[#050320]/45" />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 85% 65% at 50% 44%, rgba(5,3,32,0.40) 0%, rgba(5,3,32,0.15) 60%, transparent 100%)',
          }}
        />

        <div className="relative flex-1 max-w-7xl mx-auto px-4 pt-8 md:pt-10 pb-4 w-full flex items-center justify-center">
          <div className="max-w-2xl w-full text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center gap-4 mb-6"
            >
              <img src="/kdda_logo.png" alt="KDDA" className="h-16 w-16 object-contain bg-white rounded-full p-1 shadow-xl" />
              <div>
                <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">KDDA</h1>
                <p className="text-[#7ce856] text-sm md:text-base font-medium mt-1">Kenya Defeat Diabetes Association</p>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-white/90 text-base md:text-lg leading-relaxed"
            >
              Empowering communities to defeat diabetes, hypertension, and obesity in Kenya
              through awareness, support groups, peer education, and advocacy.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.6 }}
              className="flex flex-wrap gap-4 mt-8 justify-center"
            >
              <Link
                to="/AboutUs"
                className="inline-flex items-center gap-2 bg-[#b91317] text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-[#9a0f12] transition-colors shadow-lg"
              >
                Join a Support Group <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/AboutDiabetes"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-white/20 transition-colors shadow-lg"
              >
                Learn About Diabetes
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-6 mt-10 text-white/45 text-xs justify-center"
            >
              <span>Est. 2012</span><span>•</span>
              <span>World Diabetes Foundation Partner</span><span>•</span>
              <span>Patient-Led NGO</span>
            </motion.div>
          </div>
        </div>

        <div className="relative mb-10">
          <div className="max-w-7xl mx-auto px-4">
            <div className="border-t border-[#7ce856]/30" />
          </div>
          <WorkHoursBar />
        </div>

        <div className="relative" style={{ lineHeight: 0 }}>
          <svg viewBox="0 0 1440 56" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '56px' }}>
            <path d="M0,56 Q720,0 1440,56 L1440,56 L0,56 Z" fill="#f3f0ff" />
          </svg>
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section className="bg-[#f3f0ff] pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC]">What We Do</h2>
            <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">A patient-driven movement turning awareness into action across Kenya</p>
            <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg hover:border-[#2514BC]/30 transition-all group"
              >
                <div className="p-3 bg-[#2514BC]/10 rounded-xl w-fit group-hover:bg-[#2514BC] transition-colors">
                  <s.icon className="w-5 h-5 text-[#2514BC] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-[#2514BC] mt-4 text-sm">{s.title}</h3>
                <p className="text-gray-500 text-xs mt-2 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY STRIP ── */}
      <div>
        <div style={{ background: '#f3f0ff', lineHeight: 0 }}>
          <svg viewBox="0 0 1440 32" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '32px' }}>
            <polygon points="0,32 1440,0 1440,32" fill="#ffffff" />
          </svg>
        </div>
        <section className="bg-white py-4 overflow-x-auto">
          <div className="flex gap-3 px-4 min-w-max">
            {['/field.jpeg','/field2.jpg','/field4.jpg','/field5.jpg','/field6.jpg'].map((src, i) => (
              <div key={i} className="w-48 h-32 md:w-64 md:h-44 rounded-xl overflow-hidden shadow-md">
                <img src={src} alt="KDDA community activity" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </section>
        <div style={{ background: '#ffffff', lineHeight: 0 }}>
          <svg viewBox="0 0 1440 32" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '32px' }}>
            <polygon points="0,0 1440,32 0,32" fill="#f3f0ff" />
          </svg>
        </div>
      </div>

      {/* ── CTA BANNER ── */}
      <CTABanner />

      {/* ── FEATURED SECTION ── */}
      <section className="bg-[#f3f0ff] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-semibold text-[#b91317] uppercase tracking-wider">Our Story</span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">A Patient-Led Movement</h2>
              <p className="text-gray-600 mt-4 leading-relaxed text-sm">
                KDDA was founded by <strong>Reuben Magoko Carlo</strong> after his Type 2 diabetes diagnosis. From a small patient voice, KDDA has grown into a national network of over 400 support groups across 25+ counties, collaborating with the Ministry of Health, county governments, and the World Diabetes Foundation.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-[#2514BC]/10 text-[#2514BC] text-xs font-medium rounded-full">#DefeatDiabetes</span>
                <span className="px-3 py-1 bg-[#2514BC]/10 text-[#2514BC] text-xs font-medium rounded-full">#KDDAKenya</span>
              </div>
              <Link to="/AboutUs" className="inline-flex items-center gap-2 mt-6 text-[#2514BC] text-sm font-semibold hover:underline">
                Our Full Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-[#2514BC] rounded-2xl p-8 text-white shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-[#7ce856]" />
                <span className="text-[#7ce856] font-semibold text-sm">Upcoming Event</span>
              </div>
              <h3 className="text-xl font-bold">World Diabetes Day 2025</h3>
              <p className="text-white/60 text-sm mt-2">14 November 2025 • Across Kenya</p>
              <p className="text-white/70 text-sm mt-4 leading-relaxed">
                Join KDDA for nationwide events commemorating World Diabetes Day — community walks, screenings, and awareness campaigns in every county.
              </p>
              <Link to="/Activities" className="inline-flex items-center gap-2 mt-6 text-[#7ce856] text-sm font-semibold hover:underline">
                View All Events <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <StatsRow />

      {/* ── NEST PRINCIPLES ── */}
      <section className="bg-[#f3f0ff] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src="/field4.jpg" alt="KDDA community camp" className="w-full h-64 object-cover" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#b91317] uppercase tracking-wider">Self-Management</span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">The NEST Approach</h2>
              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                KDDA empowers people living with diabetes and hypertension through the NEST self-management framework — a practical, community-centred approach to healthy living.
              </p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                {[
                  { letter: 'N', label: 'Nutrition', desc: 'Healthy, affordable Kenyan foods' },
                  { letter: 'E', label: 'Exercise', desc: 'Daily physical activity tips' },
                  { letter: 'S', label: 'Stress Control', desc: 'Mental wellness and support' },
                  { letter: 'T', label: 'Treatment', desc: 'Medication and clinic follow-up' },
                ].map((item) => (
                  <div key={item.letter} className="flex items-start gap-3 bg-white rounded-xl p-4 border">
                    <div className="w-9 h-9 bg-[#2514BC] rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-[#7ce856] font-bold text-sm">{item.letter}</span>
                    </div>
                    <div>
                      <p className="font-bold text-[#2514BC] text-xs">{item.label}</p>
                      <p className="text-gray-400 text-[11px] mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a
                href="tel:+254743786560"
                className="inline-flex items-center gap-2 mt-6 bg-[#b91317] text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-[#9a0f12] transition-colors"
              >
                <Phone className="w-4 h-4" /> Call Us Today
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
