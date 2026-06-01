import { motion } from 'framer-motion';

const directors = [
  { name: 'Reuben Magoko Carlo', role: 'Founder', title: 'National Chairman, KDDA' },
  { name: 'Catherine Wairimu', role: 'Volunteer Coordinator', title: 'Director, KDDA Board' },
  { name: 'County Coordinator', role: 'NCD Advocate', title: 'Director, KDDA Board' },
  { name: 'Community Champion', role: 'Peer Education Lead', title: 'Director, KDDA Board' },
];

/** @param {string} name */
function avatar(name) {
  const initials = name.split(' ').slice(0, 2).map(/** @param {string} n */ n => n[0]).join('');
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=2514BC&color=7ce856&size=200&bold=true`;
}

export default function Directors() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-[#b91317] uppercase tracking-wider">Leadership</span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">Our Leadership</h2>
          <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {directors.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-[#f3f0ff] rounded-xl border p-5 text-center hover:shadow-md transition-shadow"
            >
              <img
                src={avatar(d.name)}
                alt={d.name}
                className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-white shadow"
              />
              <h3 className="font-bold text-[#2514BC] text-sm mt-4 leading-snug">{d.name}</h3>
              {d.role && <p className="text-gray-500 text-xs mt-1 leading-snug">{d.role}</p>}
              <span className="inline-block mt-2 text-[10px] font-semibold text-[#7ce856] bg-[#2514BC]/5 px-2.5 py-0.5 rounded-full">
                {d.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
