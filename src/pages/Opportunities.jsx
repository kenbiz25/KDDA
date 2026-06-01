/**
 * @typedef {{ id: number, title: string, type: string, location: string, department: string, posted: string, deadline: string, icon: import('react').ElementType, description: string, requirements: string[], tag: string }} Opportunity
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock, ChevronRight, Search, Building2, GraduationCap, Heart } from 'lucide-react';
import PageHero from '../components/shared/PageHero';

const opportunities = [
  {
    id: 1,
    title: 'Programme Officer – Community Outreach & Support Groups',
    type: 'Full-time',
    location: 'Nairobi, Kenya',
    department: 'Programmes',
    posted: '10 Mar 2026',
    deadline: '31 Mar 2026',
    icon: Heart,
    description: 'KDDA seeks a dynamic Programme Officer to support implementation of community outreach and support group strengthening across 25+ counties. The role involves coordination of county activities, data management, and stakeholder engagement.',
    requirements: ['Degree in Public Health or related field', 'Minimum 3 years experience in health programming', 'Strong project management skills', 'Proficiency in MS Office and data tools'],
    tag: 'Health',
  },
  {
    id: 2,
    title: 'Monitoring & Evaluation Officer',
    type: 'Full-time',
    location: 'Nairobi, Kenya',
    department: 'M&E',
    posted: '8 Mar 2026',
    deadline: '28 Mar 2026',
    icon: GraduationCap,
    description: 'Responsible for designing and implementing M&E systems, collecting and analysing programme data, and preparing reports for donors and internal management across KDDA\'s programmes.',
    requirements: ['Degree in Statistics, Public Health, or Social Sciences', 'Proficiency in SPSS, STATA, or R', 'Experience with donor reporting (WDF, MoH preferred)', 'Knowledge of diabetes or NCD programmes'],
    tag: 'M&E',
  },
  {
    id: 3,
    title: 'Finance & Administration Officer',
    type: 'Full-time',
    location: 'Nairobi, Kenya',
    department: 'Finance',
    posted: '5 Mar 2026',
    deadline: '25 Mar 2026',
    icon: Briefcase,
    description: 'Manage day-to-day financial operations, maintain accurate records, support budget monitoring, and ensure compliance with donor and statutory regulations for KDDA.',
    requirements: ['CPA (K) or equivalent', 'Minimum 2 years NGO finance experience', 'Proficiency in QuickBooks or similar', 'Understanding of Kenya tax regulations'],
    tag: 'Finance',
  },
  {
    id: 4,
    title: 'Communications & Social Media Officer',
    type: 'Full-time',
    location: 'Nairobi, Kenya',
    department: 'Communications',
    posted: '1 Mar 2026',
    deadline: '20 Mar 2026',
    icon: Building2,
    description: 'Lead KDDA\'s communications strategy, manage social media and Facebook community, produce content for awareness campaigns, and coordinate media relations.',
    requirements: ['Degree in Communications, Journalism, or Marketing', 'Proven social media management experience', 'Excellent writing and editing skills in English and Kiswahili', 'Experience in health communications is an asset'],
    tag: 'Comms',
  },
  {
    id: 5,
    title: 'Volunteer – Peer Educator & Outreach',
    type: 'Volunteer',
    location: 'Multiple Counties, Kenya',
    department: 'Outreach',
    posted: '28 Feb 2026',
    deadline: 'Rolling',
    icon: Heart,
    description: 'KDDA is recruiting passionate volunteers to support community diabetes and hypertension screening, peer education sessions, and awareness events across Kenya.',
    requirements: ['Interest in public health or diabetes management', 'Good communication and interpersonal skills', 'Availability to travel to assigned counties', 'Self-driven and able to work independently'],
    tag: 'Volunteer',
  },
  {
    id: 6,
    title: 'Internship – Research & Data Analysis',
    type: 'Internship',
    location: 'Nairobi, Kenya',
    department: 'Research',
    posted: '25 Feb 2026',
    deadline: '15 Mar 2026',
    icon: GraduationCap,
    description: 'A 3-month paid internship for graduates interested in health research. Support the research team with data collection, cleaning, analysis, and report writing for KDDA programmes.',
    requirements: ['Pursuing or completed a degree in Public Health, Statistics, or related', 'Basic knowledge of data analysis tools', 'Eagerness to learn and contribute', 'Attention to detail'],
    tag: 'Internship',
  },
];

const typeColor = /** @type {Record<string, string>} */ ({
  'Full-time': 'bg-[#2514BC] text-white',
  'Volunteer': 'bg-[#7ce856]/20 text-[#2514BC]',
  'Internship': 'bg-[#b91317]/10 text-[#b91317]',
});

export default function Opportunities() {
  const [selected, setSelected] = useState(/** @type {typeof opportunities[0] | null} */(null));
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const typeFilters = ['All', 'Full-time', 'Volunteer', 'Internship'];

  const filtered = opportunities.filter((o) => {
    const matchSearch = o.title.toLowerCase().includes(search.toLowerCase()) || o.department.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || o.type === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <PageHero title="Opportunities" subtitle="Join our mission — career openings, volunteer roles, and internships at KDDA" />

      <section className="bg-[#f3f0ff] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search opportunities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2514BC]"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {typeFilters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                    filter === f
                      ? 'bg-[#2514BC] text-white border-[#2514BC]'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-[#2514BC]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Left: Job list */}
            <div className="lg:col-span-2 space-y-3">
              {filtered.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-10">No opportunities found.</p>
              )}
              {filtered.map((opp, i) => (
                <motion.div
                  key={opp.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelected(opp)}
                  className={`cursor-pointer bg-white rounded-xl border p-5 hover:shadow-md transition-all ${
                    selected?.id === opp.id ? 'border-[#2514BC] shadow-md' : 'border-gray-100'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 bg-[#2514BC]/10 rounded-xl shrink-0">
                      <opp.icon className="w-5 h-5 text-[#2514BC]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#2514BC] text-sm leading-snug">{opp.title}</h3>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeColor[opp.type]}`}>
                          {opp.type}
                        </span>
                        <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                          <MapPin className="w-3 h-3" /> {opp.location.split(',')[0]}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-400">
                        <Clock className="w-3 h-3" /> Deadline: {opp.deadline}
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 mt-1 transition-colors ${selected?.id === opp.id ? 'text-[#2514BC]' : 'text-gray-300'}`} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right: Detail panel */}
            <div className="lg:col-span-3">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl border p-8 sticky top-24"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-[#2514BC]/10 rounded-xl">
                      <selected.icon className="w-7 h-7 text-[#2514BC]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[#2514BC]">{selected.title}</h2>
                      <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Building2 className="w-3 h-3" /> KDDA – {selected.department}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {selected.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Posted {selected.posted}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${typeColor[selected.type]}`}>{selected.type}</span>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#7ce856]/10 text-[#2514BC]">
                      Deadline: {selected.deadline}
                    </span>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-[#2514BC] text-sm mb-3">About the Role</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{selected.description}</p>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-semibold text-[#2514BC] text-sm mb-3">Requirements</h3>
                    <ul className="space-y-2">
                      {selected.requirements.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-[#7ce856] rounded-full mt-2 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t pt-6">
                    <h3 className="font-semibold text-[#2514BC] text-sm mb-2">How to Apply</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Send your CV and cover letter to <a href="mailto:kenyaddassociation@gmail.com" className="text-[#2514BC] font-medium hover:underline">kenyaddassociation@gmail.com</a> with the subject line: <em>"{selected.title}"</em>. Applications close on <strong>{selected.deadline}</strong>.
                    </p>
                    <a
                      href="mailto:kenyaddassociation@gmail.com"
                      className="inline-flex items-center gap-2 mt-4 bg-[#b91317] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#9a0f12] transition-colors"
                    >
                      Apply Now <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-white rounded-xl border border-dashed border-gray-200 p-12 text-center text-gray-400">
                  <Briefcase className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Select an opportunity to view details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
