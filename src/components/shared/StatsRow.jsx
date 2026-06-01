import { motion } from 'framer-motion';

const stats = [
  { value: '400+', label: 'Support Groups', sub: 'Across 25+ Counties' },
  { value: '40,000+', label: 'Members', sub: 'Voluntary Membership' },
  { value: '576', label: 'Peer Educators', sub: 'Trained Nationwide' },
  { value: '200,000+', label: 'People Reached', sub: 'Through Camps & Education' },
];

export default function StatsRow() {
  return (
    <div>
      {/* Diagonal slice in */}
      <div style={{ background: '#f3f0ff', lineHeight: 0 }}>
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '40px' }}>
          <polygon points="0,40 1440,0 1440,40" fill="#2514BC" />
        </svg>
      </div>

      <div className="bg-[#2514BC]">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Our Impact</h2>
            <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <div className="text-3xl md:text-4xl font-bold text-[#7ce856]">{stat.value}</div>
                <div className="text-white font-semibold mt-2 text-sm">{stat.label}</div>
                <div className="text-white/50 text-xs mt-1">{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Diagonal slice out */}
      <div style={{ background: '#2514BC', lineHeight: 0 }}>
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '40px' }}>
          <polygon points="0,0 1440,40 0,40" fill="#f3f0ff" />
        </svg>
      </div>
    </div>
  );
}
