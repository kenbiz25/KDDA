import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, CheckCircle } from 'lucide-react';

const achievements = [
  {
    heading: 'Community Awareness & Screening Campaigns',
    items: [
      'Over 200,000 community members reached through awareness camps, outreach programmes, and health forums across Kenya',
      'Free diabetes, hypertension, and obesity screening provided at churches, schools, and community spaces in 25+ counties',
      'School pupils, students, teachers, and parents sensitised on diabetes, healthy living, and non-communicable disease prevention',
      'Radio shows, community barazas, and social media campaigns in English and Kiswahili reaching thousands of households',
    ],
  },
  {
    heading: 'Peer Education & Support Group Network',
    items: [
      '400+ patient support groups established and strengthened across 25+ counties — providing ongoing peer support and self-management education',
      '576 peer educators trained nationwide through the WDF14-0863 project',
      '60 Trainers of Trainers (TOTs) trained to multiply KDDA\'s reach at county level',
      'Patient education manuals developed in collaboration with the Ministry of Health and adopted in multiple counties',
      'Funding received: World Diabetes Foundation (WDF), Ministry of Health Kenya, NCD Alliance Kenya',
    ],
  },
  {
    heading: 'Advocacy & Policy Impact',
    items: [
      'Collaborated with Ministry of Health on Kenya\'s National Diabetes Strategy and NCD policy frameworks',
      'Advocated for improved access to diabetes and hypertension medicines at county and national level',
      'Partnered with county governments in Meru, Machakos, and other counties to integrate KDDA programmes into county health plans',
      'Represented patient voices in NCD policy forums and health system strengthening initiatives',
    ],
  },
  {
    heading: 'Psychosocial & Youth Support',
    items: [
      'Annual diabetes youth camps for children and young adults living with diabetes — building peer support, life skills, and self-management confidence',
      'Individual and group counselling addressing psychological aspects of living with diabetes and hypertension',
      'Youth empowerment programmes engaging young people as peer educators and community champions',
      'Home visits supporting persons who face challenges accessing clinic-based care',
    ],
  },
];

function AchievementCard({ item, index }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className="border rounded-xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 px-6 py-5 text-left hover:bg-[#f3f0ff] transition-colors"
      >
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-[#2514BC] flex items-center justify-center shrink-0 mt-0.5">
            <span className="text-[#7ce856] text-xs font-bold">{index + 1}</span>
          </div>
          <span className="font-semibold text-[#2514BC] text-sm">{item.heading}</span>
        </div>
        <div className="shrink-0 p-1 rounded-full bg-[#2514BC]/5">
          {open ? <Minus className="w-4 h-4 text-[#2514BC]" /> : <Plus className="w-4 h-4 text-[#2514BC]" />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-6 pb-5 border-t bg-[#f3f0ff]">
              <ul className="mt-4 space-y-3">
                {item.items.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#7ce856] shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-600 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Achievements() {
  return (
    <section className="bg-[#f3f0ff] border-y">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-[#b91317] uppercase tracking-wider">Impact</span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">Key Achievements of KDDA</h2>
          <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
        </div>
        <div className="max-w-4xl mx-auto space-y-3">
          {achievements.map((item, i) => (
            <AchievementCard key={item.heading} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
