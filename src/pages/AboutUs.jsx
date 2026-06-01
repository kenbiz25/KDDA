import { motion } from 'framer-motion';
import { Target, Eye, CheckCircle } from 'lucide-react';
import PageHero from '../components/shared/PageHero';
import StatsRow from '../components/shared/StatsRow';
import Achievements from '../components/about/Achievements';
import Directors from '../components/about/Directors';
import StaffTeam from '../components/about/StaffTeam';
import Volunteers from '../components/about/Volunteers';

const objectives = [
  'Make diabetes, hypertension, and obesity a community agenda in Kenya',
  'Empower people living with lifestyle conditions and their families through peer support and education',
  'Mobilise communities through awareness camps, support groups, and advocacy',
  'Bridge patients with healthcare professionals and facilities for better disease management',
  'Advocate for improved access to diabetes medicines and care at county and national level',
];

const nest = [
  { letter: 'N', value: 'Nutrition' },
  { letter: 'E', value: 'Exercise' },
  { letter: 'S', value: 'Stress Control' },
  { letter: 'T', value: 'Treatment' },
];

const coreValues = [
  { letter: 'P', value: 'Patient-Centered' },
  { letter: 'E', value: 'Empowerment' },
  { letter: 'C', value: 'Collaboration' },
  { letter: 'A', value: 'Accessibility' },
  { letter: 'V', value: 'Volunteerism' },
];

const partners = [
  'Ministry of Health, Kenya',
  'World Diabetes Foundation (WDF)',
  'NCD Alliance Kenya (NCDAK)',
  'Meru County Government',
  'Machakos County Government',
  'County Health Departments',
  'Community Health Volunteers',
];

export default function AboutUs() {
  return (
    <div>
      <PageHero title="About KDDA" subtitle="Get to know who we are — a patient-led movement defeating diabetes since 2012" />

      {/* Who We Are */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-xs font-semibold text-[#b91317] uppercase tracking-wider">Our Story</span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2 mb-6">Who We Are</h2>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>
                  The <strong>Kenya Defeat Diabetes Association (KDDA)</strong> is a patient-led, charitable, not-for-profit NGO registered on <strong>21 June 2012</strong>. KDDA is an initiative of the people living with diabetes and hypertension, their families, friends, supporters, and carers.
                </p>
                <p>
                  KDDA was founded by <strong>Reuben Magoko Carlo</strong> following his Type 2 diabetes diagnosis. He met the World Diabetes Foundation's Hanne Strandgaard in 2008 while volunteering at diabetes camps. After Kenya's National Diabetes Strategy was launched, Reuben identified a gap in community awareness and patient empowerment — and KDDA was born to fill it.
                </p>
                <p>
                  Our mandate is to make Diabetes, Hypertension, and Obesity a community agenda in Kenya. We bring together people living with lifestyle conditions, their families, friends, supporters, and carers — and together we turn awareness into action.
                </p>
                <p>
                  KDDA remains grassroots and family-involved. From a small patient voice, KDDA has grown into a national network of over <strong>400 support groups across 25+ counties</strong>, collaborating with the Ministry of Health, county governments, the World Diabetes Foundation, and the NCD Alliance Kenya.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Mission */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-[#2514BC] rounded-2xl p-7 text-white"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#7ce856]/20 rounded-lg">
                    <Target className="w-5 h-5 text-[#7ce856]" />
                  </div>
                  <h3 className="font-bold text-lg">Our Mission</h3>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">
                  Community mobilization, awareness, empowerment, support, advocacy, and bridging patients with health professionals — making diabetes, hypertension, and obesity a community agenda in Kenya.
                </p>
              </motion.div>

              {/* Vision */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-[#f3f0ff] rounded-2xl p-7 border"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#2514BC]/10 rounded-lg">
                    <Eye className="w-5 h-5 text-[#2514BC]" />
                  </div>
                  <h3 className="font-bold text-[#2514BC] text-lg">Our Vision</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  A Kenya where diabetes, hypertension, and obesity are prevented and managed early — and no one faces them alone.
                </p>
              </motion.div>

              {/* Objectives */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="bg-[#f3f0ff] rounded-2xl p-7 border"
              >
                <h3 className="font-bold text-[#2514BC] mb-4">What We Pursue</h3>
                <ul className="space-y-3">
                  {objectives.map((o, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-[#7ce856] shrink-0 mt-0.5" />
                      {o}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* NEST & Core Values */}
      <section className="bg-[#f3f0ff] border-y">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-12">
            {/* NEST */}
            <div>
              <span className="text-xs font-semibold text-[#b91317] uppercase tracking-wider">Self-Management Framework</span>
              <h2 className="text-xl font-bold text-[#2514BC] mt-1 mb-6">NEST Approach</h2>
              <div className="space-y-3">
                {nest.map((v) => (
                  <div key={v.value} className="flex items-center gap-4 bg-white rounded-xl px-5 py-4 border">
                    <div className="w-9 h-9 bg-[#2514BC] rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-[#7ce856] font-bold">{v.letter}</span>
                    </div>
                    <span className="font-semibold text-[#2514BC] text-sm">{v.value}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Core Values */}
            <div>
              <span className="text-xs font-semibold text-[#b91317] uppercase tracking-wider">Core Values</span>
              <h2 className="text-xl font-bold text-[#2514BC] mt-1 mb-6">What Guides Us</h2>
              <div className="space-y-3">
                {coreValues.map((v) => (
                  <div key={v.value} className="flex items-center gap-4 bg-white rounded-xl px-5 py-4 border">
                    <div className="w-9 h-9 bg-[#7ce856]/20 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-[#2514BC] font-bold">{v.letter}</span>
                    </div>
                    <span className="font-semibold text-[#2514BC] text-sm">{v.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements accordion */}
      <Achievements />

      <StatsRow />

      {/* Partners */}
      <section className="bg-white border-y">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <h2 className="text-xl font-bold text-[#2514BC]">Our Partners & Collaborators</h2>
            <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {partners.map((p) => (
              <span
                key={p}
                className="px-4 py-2 bg-[#f3f0ff] border border-gray-200 rounded-full text-sm text-gray-700 font-medium"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Directors */}
      <Directors />

      {/* Staff */}
      <StaffTeam />

      {/* Volunteers */}
      <Volunteers />

    </div>
  );
}
