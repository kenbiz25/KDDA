import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, Shield, Heart, Activity, TrendingUp,
  Info, ArrowRight, CheckCircle, Globe, Target
} from 'lucide-react';
import PageHero from '../components/shared/PageHero';
import CTABanner from '../components/shared/CTABanner';

const essentialFacts = [
  { icon: Info, text: 'Less than 1 in 4 family members have access to diabetes education programmes.' },
  { icon: Activity, text: '1 in 2 people currently living with diabetes is undiagnosed.' },
  { icon: Heart, text: 'Encourage each family member to be screened for diabetes and hypertension.' },
  { icon: TrendingUp, text: 'The disease raises blood sugar to dangerous levels, damaging organs over time.' },
  { icon: AlertTriangle, text: 'Diabetes can cause problems with kidneys, eyes, nerves, and the heart.' },
  { icon: Activity, text: 'A healthy, affordable local diet is one of the most powerful tools for management.' },
];

const kenyaStats = [
  { stat: '~1.5M', label: 'Kenyans living with diabetes' },
  { stat: '50%+', label: 'Cases remain undiagnosed' },
  { stat: '90%', label: 'Are Type 2 diabetes cases' },
  { stat: '#4', label: 'Leading cause of death in Kenya' },
];

const riskFactors = [
  { title: 'Unhealthy Diet', desc: 'Increased consumption of processed, high-sugar foods replacing traditional grain and vegetable-rich diets.' },
  { title: 'Physical Inactivity', desc: 'Motorized transport and urbanisation have drastically reduced daily physical activity levels.' },
  { title: 'Excess Body Weight', desc: 'Rising obesity rates, especially in urban areas, are a primary driver of Type 2 diabetes.' },
  { title: 'Tobacco & Alcohol', desc: 'Tobacco and alcohol use are important risk factors for NCDs including diabetes and hypertension.' },
  { title: 'Low Awareness', desc: 'Community awareness around diabetes remains low, leading to late diagnosis and complications.' },
  { title: 'Cost of Healthcare', desc: 'In lower-income communities, the cost of tests, drugs, and doctor visits is a key obstacle to treatment.' },
];

const complications = [
  'Heart disease and stroke',
  'Kidney damage (nephropathy)',
  'Eye damage and blindness (retinopathy)',
  'Nerve damage (neuropathy)',
  'Foot problems leading to amputation',
  'High blood pressure (hypertension)',
];

const prevention = [
  'Maintain a healthy weight',
  'Exercise regularly — at least 30 minutes per day',
  'Eat a balanced, nutritious, low-sugar diet',
  'Avoid tobacco and limit alcohol',
  'Get regular blood sugar and blood pressure screening',
  'Manage stress and prioritise mental wellness',
];

const whoGoals = [
  { goal: 'Halt the rise in obesity and diabetes globally by 2025.' },
  { goal: 'Achieve a 25% relative reduction in premature mortality from diabetes by 2025.' },
  { goal: 'Provide technical guidelines for diabetes prevention and care.' },
  { goal: 'Develop global standards for diabetes diagnosis and management.' },
];

export default function AboutDiabetes() {
  return (
    <div>
      <PageHero
        title="About Diabetes"
        subtitle="Understanding diabetes, hypertension & obesity — their impact in Kenya and how to prevent and manage them"
      />

      {/* Overview */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-xs font-semibold text-[#2514BC] uppercase tracking-wider">Overview</span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2 mb-6">What is Diabetes?</h2>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>
                  Diabetes is a chronic condition in which blood glucose (sugar) is too high. The blood always has some glucose because the body needs it for energy — and glucose comes from the food we eat.
                </p>
                <p>
                  The pancreas produces the hormone <strong className="text-[#2514BC]">insulin</strong>, which helps glucose get from the blood into body cells to be converted into energy. When this process fails, diabetes develops.
                </p>
                <p>
                  Most people living with diabetes in Kenya are diagnosed too late — when preventing complications is no longer possible. KDDA's community awareness and screening camps exist to change this: to find people early and connect them to care before complications set in.
                </p>
                <p>
                  Treatment involves lowering blood sugar through a healthy diet, regular physical activity, and medication when necessary. KDDA's NEST framework (Nutrition, Exercise, Stress control, Treatment) provides a practical community-centred approach to self-management.
                </p>
              </div>
            </div>

            {/* Kenya Stats */}
            <div className="space-y-4">
              <div className="bg-[#2514BC] rounded-2xl p-8 text-white">
                <h3 className="font-bold text-lg mb-6 text-[#7ce856]">Diabetes in Kenya — At a Glance</h3>
                <div className="grid grid-cols-2 gap-4">
                  {kenyaStats.map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="bg-white/5 rounded-xl p-5 border border-white/10 text-center"
                    >
                      <div className="text-3xl font-bold text-[#7ce856]">{s.stat}</div>
                      <div className="text-white/60 text-xs mt-1 leading-snug">{s.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="bg-[#f3f0ff] rounded-xl border border-[#2514BC]/20 p-6">
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  "Of the estimated 1.5 million global diabetes deaths, more than <strong>80% occurred in low- and middle-income countries</strong>. More than half the occupancy of hospital beds in Kenya is due to non-communicable diseases including diabetes."
                </p>
                <p className="text-xs text-[#2514BC] mt-3 font-semibold">— World Health Organization (WHO)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Diabetes */}
      <section className="bg-[#f3f0ff] border-y">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-[#2514BC] uppercase tracking-wider">Classification</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">Types of Diabetes</h2>
            <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl border-t-4 border-[#2514BC] p-7 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl bg-[#2514BC] flex items-center justify-center mb-4">
                <span className="text-white font-bold text-sm">T1</span>
              </div>
              <h3 className="font-bold text-[#2514BC] text-lg mb-3">Type 1 Diabetes</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                An autoimmune condition where the body attacks and destroys insulin-producing cells in the pancreas. <strong>The cause is unknown and it cannot be prevented.</strong> People with Type 1 require daily insulin injections to survive — it most commonly develops in childhood or early adulthood.
              </p>
              <div className="mt-4 pt-4 border-t">
                <span className="text-xs font-semibold text-[#2514BC] uppercase tracking-wider">Key fact</span>
                <p className="text-xs text-gray-500 mt-1">Insulin-dependent — daily injections are essential for survival.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border-t-4 border-[#7ce856] p-7 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl bg-[#7ce856] flex items-center justify-center mb-4">
                <span className="text-[#2514BC] font-bold text-sm">T2</span>
              </div>
              <h3 className="font-bold text-[#2514BC] text-lg mb-3">Type 2 Diabetes</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The most common form — accounting for about <strong>90% of all diabetes worldwide</strong>. The body does not use insulin effectively (insulin resistance). It results largely from excess body weight and physical inactivity. Often preventable and manageable through lifestyle changes and medication.
              </p>
              <div className="mt-4 pt-4 border-t">
                <span className="text-xs font-semibold text-[#7ce856] uppercase tracking-wider">Key fact</span>
                <p className="text-xs text-gray-500 mt-1">Often preventable — lifestyle changes can delay or reverse onset.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border-t-4 border-[#b91317] p-7 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl bg-[#b91317] flex items-center justify-center mb-4">
                <span className="text-white font-bold text-sm">GD</span>
              </div>
              <h3 className="font-bold text-[#2514BC] text-lg mb-3">Gestational Diabetes</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Develops during pregnancy and usually resolves after delivery. However, it significantly increases the risk of developing Type 2 diabetes later in life — for both the mother and child. Regular monitoring during and after pregnancy is essential.
              </p>
              <div className="mt-4 pt-4 border-t">
                <span className="text-xs font-semibold text-[#b91317] uppercase tracking-wider">Key fact</span>
                <p className="text-xs text-gray-500 mt-1">Increases Type 2 diabetes risk for both mother and child long-term.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Kenya Context */}
      <section className="bg-[#2514BC]">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-[#7ce856] uppercase tracking-wider">Local Context</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">The Kenyan Reality</h2>
            <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 gap-10 text-white/80 text-sm leading-relaxed">
            <div className="space-y-4">
              <p>
                Across Kenya, community awareness around diabetes is critically low. People are often diagnosed through medical outreach camps or when they arrive at hospital with advanced complications such as extreme thirst, vision changes, fatigue, and constant hunger.
              </p>
              <p>
                For many Kenyans, <strong className="text-white">the cost of healthcare is a key obstacle</strong> to treatment. In lower-income communities, people do not have money to buy drugs, see a doctor, or get tests done. This is why KDDA's free community screening camps are vital.
              </p>
              <p>
                Once seen as a disease of affluent societies, diabetes has become a growing problem in developing countries — driven largely by a rise in obesity and changing diets.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                Traditionally, Kenyans depended on healthy foods rich in grains and vegetables. Today, processed foods are available in markets all over the country and have replaced traditional diets in many households.
              </p>
              <p>
                At the same time, physical activity is declining as more people depend on motorised transport. And as buildings replace playgrounds, children are left with fewer spaces to engage in sports.
              </p>
              <p>
                Currently, <strong className="text-white">more than half the occupancy of hospital beds is due to NCDs</strong>. KDDA exists to change this — through early detection, community education, and peer support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Risk Factors */}
      <section className="bg-[#f3f0ff] border-y">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-[#2514BC] uppercase tracking-wider">Risk Factors</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">What Increases the Risk?</h2>
            <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {riskFactors.map((rf, i) => (
              <motion.div
                key={rf.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md hover:border-[#2514BC]/20 transition-all"
              >
                <div className="w-2 h-8 bg-[#2514BC] rounded-full mb-4" />
                <h3 className="font-bold text-[#2514BC] text-sm mb-2">{rf.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{rf.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Complications & Prevention */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-[#2514BC] uppercase tracking-wider">Health Impact</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">Prevent Complications</h2>
            <p className="text-gray-500 text-sm mt-2 max-w-xl mx-auto">
              Early diagnosis and treatment are key to preventing complications. Diabetes affects people from all walks of life — from the very young to the very old.
            </p>
            <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-red-50 rounded-2xl border border-red-100 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-red-100 rounded-xl">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-red-700">Complications of Unmanaged Diabetes</h3>
              </div>
              <ul className="space-y-3">
                {complications.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#f3f0ff] rounded-2xl border border-[#2514BC]/20 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-[#2514BC]/10 rounded-xl">
                  <Shield className="w-5 h-5 text-[#2514BC]" />
                </div>
                <h3 className="text-lg font-bold text-[#2514BC]">Prevention & Management</h3>
              </div>
              <ul className="space-y-3">
                {prevention.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-[#7ce856] mt-0.5 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Essential Facts */}
      <section className="bg-[#2514BC]">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-[#7ce856] uppercase tracking-wider">Did You Know?</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">Essential Facts</h2>
            <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {essentialFacts.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors"
              >
                <div className="p-2.5 bg-[#7ce856]/20 rounded-xl w-fit mb-4">
                  <f.icon className="w-5 h-5 text-[#7ce856]" />
                </div>
                <p className="text-white/80 text-sm leading-relaxed">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO Action Plan */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-xs font-semibold text-[#2514BC] uppercase tracking-wider">Global Action</span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">WHO Global Action Plan</h2>
              <div className="w-12 h-0.5 bg-[#7ce856] mt-4 mb-6" />
              <p className="text-gray-600 text-sm leading-relaxed">
                The <strong className="text-[#2514BC]">WHO Global Action Plan for the Prevention and Control of NCDs (2013–2020)</strong>, endorsed by the World Health Assembly, includes a road map for countries and development partners to attain nine global targets.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mt-4">
                KDDA aligns its work with WHO and Kenya's national NCD strategy — supporting community-level implementation through peer education, screening camps, and advocacy.
              </p>
            </div>

            <div className="bg-[#f3f0ff] rounded-2xl border border-[#2514BC]/20 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-[#2514BC]/10 rounded-xl">
                  <Globe className="w-5 h-5 text-[#2514BC]" />
                </div>
                <h3 className="font-bold text-[#2514BC]">Action Plan Key Goals</h3>
              </div>
              <ul className="space-y-4">
                {whoGoals.map((g, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#2514BC] flex items-center justify-center shrink-0 mt-0.5">
                      <Target className="w-3 h-3 text-white" />
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{g.goal}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Get Screened CTA */}
      <section className="bg-[#f3f0ff] border-b">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <span className="text-xs font-semibold text-[#2514BC] uppercase tracking-wider">Take Action</span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">Know Your Status</h2>
          <p className="text-gray-500 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Early diagnosis saves lives. Attend one of KDDA's free community screening camps or contact us to find the nearest support group. Encourage every family member to be screened.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link
              to="/Contact"
              className="inline-flex items-center gap-2 bg-[#b91317] text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-[#9a0f12] transition-colors"
            >
              Get Screened <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/Activities"
              className="inline-flex items-center gap-2 border-2 border-[#2514BC] text-[#2514BC] px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#2514BC] hover:text-white transition-colors"
            >
              View Upcoming Events
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
