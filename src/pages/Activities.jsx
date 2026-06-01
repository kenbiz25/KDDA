import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Users, BookOpen, Tent, Stethoscope, Megaphone, GraduationCap, Heart, BarChart2, Home, Brain } from 'lucide-react';
import PageHero from '../components/shared/PageHero';
import CTABanner from '../components/shared/CTABanner';

export const departments = [
  { slug: 'community-screening-camps', title: 'Community Screening Camps', icon: Stethoscope, desc: 'Free medical camps in churches, schools, and community spaces — providing diabetes, blood pressure, and BMI checks alongside health education for all participants.' },
  { slug: 'support-group-meetings', title: 'Support Group Meetings', icon: Users, desc: 'Monthly gatherings of our 400+ patient support groups across 25+ counties — providing peer support, self-management education, and connection for people living with lifestyle conditions.' },
  { slug: 'peer-educator-training', title: 'Peer Educator Training', icon: BookOpen, desc: 'Training Trainers of Trainers (TOTs) and peer educators to multiply KDDA\'s reach — equipping community members to support one another on diabetes and hypertension management.' },
  { slug: 'world-diabetes-day', title: 'World Diabetes Day', icon: Globe, desc: 'Annual commemoration of World Diabetes Day on 14 November with public events, community walks, screenings, media campaigns, and county-wide awareness activations.' },
  { slug: 'diabetes-youth-camps', title: 'Diabetes Youth Camps', icon: Tent, desc: 'Annual residential camps for children and young adults living with diabetes — building peer support, life skills, self-management confidence, and lasting friendships.' },
  { slug: 'awareness-campaigns', title: 'Awareness Campaigns', icon: Megaphone, desc: 'Public education drives — radio shows, community barazas, social media campaigns, and print materials in English and Kiswahili to reduce undiagnosed diabetes in Kenya.' },
  { slug: 'school-awareness-screening', title: 'School Awareness & Screening', icon: GraduationCap, desc: 'Diabetes and healthy lifestyle awareness programmes in schools — screening students, training teachers, and encouraging healthy habits from a young age.' },
  { slug: 'home-visits', title: 'Home Visits', icon: Home, desc: 'Community health volunteers visit people living with diabetes who face challenges accessing clinic-based care — providing follow-up, education, and encouragement at home.' },
  { slug: 'beneficiary-forums', title: 'Beneficiary Forums', icon: Heart, desc: 'County and national forums bringing together people living with diabetes and hypertension, caregivers, and health professionals to share experiences and strengthen networks.' },
  { slug: 'psychosocial-support', title: 'Psychosocial Support', icon: Brain, desc: 'Counselling, support group sessions, and peer mentorship addressing the mental health, emotional, and social challenges of living with a chronic condition.' },
  { slug: 'monitoring-evaluation', title: 'Monitoring & Evaluation', icon: BarChart2, desc: 'Systematic data collection and analysis across all KDDA programmes to measure impact, maintain quality, and report transparently to members and partners.' },
  { slug: 'policy-advocacy', title: 'Policy Advocacy', icon: Megaphone, desc: 'Working with the Ministry of Health and county governments to lobby for better access to diabetes medicines, improved NCD policies, and community-centred health services.' },
];

export default function Activities() {
  return (
    <div>
      <PageHero title="Activities & Events" subtitle="Turning awareness into action — KDDA programmes across Kenya" />

      {/* Highlight — World Diabetes Day */}
      <section className="bg-[#f3f0ff] pt-10 pb-4">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden"
            style={{ backgroundImage: "url('/field5.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute inset-0 bg-[#2514BC]/82" />
            <div className="relative z-10 p-8 md:p-12 text-white">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-[#7ce856] rounded-full animate-pulse" />
                <span className="text-[#7ce856] text-xs font-semibold uppercase tracking-wider">Upcoming Event</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">World Diabetes Day 2025</h2>
              <p className="text-white/70 mt-3 max-w-2xl text-sm leading-relaxed">
                Join KDDA and communities across Kenya on 14 November — screening camps, awareness walks, media campaigns, and support group activations in every county.
              </p>
              <Link
                to="/Activities/world-diabetes-day"
                className="inline-flex items-center gap-2 mt-6 bg-[#b91317] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#9a0f12] transition-colors"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Screening Camp Highlight */}
      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-4">
            {['/field.jpeg', '/field2.jpg', '/field4.jpg'].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`rounded-2xl overflow-hidden ${i === 0 ? 'md:row-span-2' : ''}`}
                style={{ height: i === 0 ? '320px' : '152px' }}
              >
                <img src={src} alt="KDDA screening camp" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 relative rounded-2xl overflow-hidden"
            style={{ backgroundImage: "url('/field6.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute inset-0 bg-[#0d0870]/85" />
            <div className="relative z-10 p-8 md:flex md:items-center md:justify-between gap-8 text-white">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Stethoscope className="w-5 h-5 text-[#7ce856]" />
                  <span className="text-[#7ce856] text-xs font-semibold uppercase tracking-wider">Free Community Service</span>
                </div>
                <h3 className="text-xl font-bold">Community Screening Camps</h3>
                <p className="text-white/70 text-sm mt-2 max-w-lg leading-relaxed">
                  KDDA runs free diabetes, hypertension, and obesity screening camps in communities across Kenya — because early detection saves lives.
                </p>
              </div>
              <Link
                to="/Activities/community-screening-camps"
                className="mt-4 md:mt-0 inline-flex items-center gap-2 bg-[#7ce856] text-[#0d0870] px-5 py-2.5 rounded-lg text-sm font-bold hover:opacity-90 transition-opacity shrink-0"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Wave into grid */}
      <div style={{ background: '#ffffff', lineHeight: 0 }}>
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '40px' }}>
          <path d="M0,10 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" fill="#f3f0ff" />
        </svg>
      </div>

      {/* All Programmes */}
      <section className="bg-[#f3f0ff] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC]">All Programmes & Activities</h2>
            <p className="text-gray-500 text-sm mt-2">Click any activity to learn more</p>
            <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {departments.map((dept, i) => (
              <motion.div
                key={dept.slug}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <Link
                  to={`/Activities/${dept.slug}`}
                  className="group flex items-start gap-3 bg-white rounded-xl border p-5 hover:shadow-lg hover:border-[#2514BC]/30 transition-all h-full"
                >
                  <div className="p-2.5 bg-[#2514BC]/10 rounded-xl shrink-0 group-hover:bg-[#2514BC] transition-colors">
                    <dept.icon className="w-5 h-5 text-[#2514BC] group-hover:text-[#7ce856] transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#2514BC] text-sm leading-snug">{dept.title}</h3>
                    <p className="text-gray-400 text-xs mt-1 line-clamp-2 leading-relaxed">{dept.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#7ce856] shrink-0 mt-0.5 transition-colors" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
