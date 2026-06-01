import { motion } from 'framer-motion';

const staff = [
  { name: 'Reuben Magoko', role: 'National Chairman & Founder' },
  { name: 'Catherine Wairimu', role: 'Volunteer Coordinator' },
  { name: 'Programme Officer', role: 'Community Outreach & Support Groups' },
  { name: 'M&E Officer', role: 'Monitoring & Evaluation' },
  { name: 'Finance Officer', role: 'Finance & Administration' },
  { name: 'Comms Officer', role: 'Communications & Social Media' },
  { name: 'County Coordinator', role: 'Field Coordination' },
  { name: 'Data Officer', role: 'Data Management & Reporting' },
];

/** @param {string} name */
function avatar(name) {
  const initials = name.split(' ').slice(0, 2).map(/** @param {string} n */ n => n[0]).join('');
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=2514BC&color=ffffff&size=200&bold=true`;
}

export default function StaffTeam() {
  return (
    <section className="bg-[#f3f0ff] border-y">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-[#b91317] uppercase tracking-wider">The Team</span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">Our Team</h2>
          <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {staff.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl border p-5 text-center hover:shadow-md transition-shadow"
            >
              <img
                src={avatar(s.name)}
                alt={s.name}
                className="w-16 h-16 rounded-full mx-auto object-cover border-4 border-white shadow"
              />
              <h3 className="font-semibold text-[#2514BC] text-xs mt-3 leading-snug">{s.name}</h3>
              <p className="text-gray-400 text-[10px] mt-1 leading-snug">{s.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
