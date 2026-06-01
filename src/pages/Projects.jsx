import { motion } from 'framer-motion';
import { Folder, FolderOpen } from 'lucide-react';
import PageHero from '../components/shared/PageHero';
import StatsRow from '../components/shared/StatsRow';
import CTABanner from '../components/shared/CTABanner';

const currentProjects = [
  {
    title: 'Community Screening & Support Group Strengthening',
    partner: 'Self-funded & County Governments',
    desc: 'Ongoing community diabetes, hypertension, and obesity screening camps across 25+ counties, combined with strengthening existing support groups and establishing new ones in underserved areas.',
  },
  {
    title: 'Peer Educator Network Expansion',
    partner: 'NCD Alliance Kenya (NCDAK)',
    desc: 'Recruiting and training additional peer educators and Trainers of Trainers (TOTs) to extend KDDA\'s reach in counties, enabling community members to support each other on self-management.',
  },
  {
    title: 'Policy Advocacy – Medicines Access',
    partner: 'Ministry of Health, Kenya',
    desc: 'Lobbying for improved access to diabetes and hypertension medicines at community level, working with county governments to ensure medicines are available and affordable in all facilities.',
  },
  {
    title: 'Youth & Schools Outreach',
    partner: 'County Education Departments',
    desc: 'Reaching young people in schools with diabetes and healthy lifestyle awareness, training teachers to support students living with diabetes, and encouraging youth volunteerism in KDDA programmes.',
  },
];

const pastProjects = [
  {
    title: 'WDF14-0863: Diabetes Awareness & Peer Education',
    period: '2015 – 2018',
    partner: 'World Diabetes Foundation (WDF)',
    desc: 'Flagship WDF project that established 30+ new support groups, strengthened 400+ existing ones, trained 60 Trainers of Trainers and 576 peer educators, ran 11 awareness camps and 63 outreach camps — reaching over 200,000 people with diabetes education across Kenya.',
  },
  {
    title: 'Patient Education Manuals Development',
    period: '2014 – 2016',
    partner: 'Ministry of Health, Kenya',
    desc: 'Developed comprehensive patient empowerment manuals adopted by the Ministry of Health, covering self-management, nutrition, exercise, foot care, and medication adherence for people living with diabetes.',
  },
  {
    title: 'CISU-NCDAK Capacity Building',
    period: '2018 – 2020',
    partner: 'NCDAK',
    desc: 'Enhancing the capacity of NCD Alliance Kenya and groups of people living with NCDs (including youth) based on democratic and inclusive principles in priority counties.',
  },
  {
    title: 'NCDI – COVID-19 NCD Response',
    period: '2020 – 2021',
    partner: 'AIHD',
    desc: 'Responding to adolescents and young persons living with Type 1 diabetes during the COVID-19 outbreak — ensuring continuity of care and support during lockdowns and healthcare disruptions.',
  },
];

const wdfHighlights = [
  { value: '30+', label: 'New support groups established' },
  { value: '400+', label: 'Existing support groups strengthened' },
  { value: '60', label: 'Trainers of Trainers (TOTs) trained' },
  { value: '576', label: 'Peer educators trained' },
  { value: '200,000+', label: 'People educated on diabetes management' },
  { value: '74', label: 'Awareness and outreach camps conducted' },
];

export default function Projects() {
  return (
    <div>
      <PageHero title="Our Projects" subtitle="Current and past initiatives building a diabetes-aware Kenya" />

      {/* WDF Flagship Highlight */}
      <section className="bg-[#2514BC] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-[#7ce856] uppercase tracking-wider">Flagship Project</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">WDF14-0863: Diabetes Awareness & Peer Education</h2>
            <p className="text-white/60 text-sm mt-3 max-w-2xl mx-auto">
              2015–2018 · World Diabetes Foundation · Kenya
            </p>
            <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {wdfHighlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white/5 border border-white/10 rounded-xl p-4 text-center"
              >
                <div className="text-2xl font-bold text-[#7ce856]">{h.value}</div>
                <div className="text-white/60 text-xs mt-1 leading-snug">{h.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Projects */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-[#2514BC] rounded-xl">
              <FolderOpen className="w-5 h-5 text-[#7ce856]" />
            </div>
            <h2 className="text-2xl font-bold text-[#2514BC]">Current Initiatives</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {currentProjects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#f3f0ff] rounded-xl p-6 border hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-bold text-[#2514BC] text-sm">{p.title}</h3>
                  <span className="text-[10px] font-semibold bg-[#2514BC] text-[#7ce856] px-2.5 py-1 rounded-full shrink-0">Active</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">{p.desc}</p>
                <div className="mt-4 pt-3 border-t text-xs text-gray-400">
                  Partner: <span className="text-[#2514BC] font-medium">{p.partner}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Projects */}
      <section className="bg-[#f3f0ff] border-y">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-gray-200 rounded-xl">
              <Folder className="w-5 h-5 text-gray-500" />
            </div>
            <h2 className="text-2xl font-bold text-[#2514BC]">Past Projects</h2>
          </div>
          <div className="space-y-4">
            {pastProjects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl p-6 border"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-[#2514BC] text-sm">{p.title}</h3>
                  <span className="text-xs text-gray-400 font-medium">{p.period}</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">{p.desc}</p>
                <div className="mt-3 text-xs text-gray-400">
                  Partner: <span className="text-gray-600 font-medium">{p.partner}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StatsRow />
      <CTABanner />
    </div>
  );
}
