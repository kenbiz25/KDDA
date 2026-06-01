import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const volunteers = [
  'George Mugweru', 'Stephene Nguku', 'Christine Zindoli', 'Peter Ngatia',
  'Ezan Muthungu', 'George Achuka', 'James Nduati', 'Charter Otieno',
];

/** @param {string} name */
function avatar(name) {
  const initials = name.split(' ').slice(0, 2).map(/** @param {string} n */ n => n[0]).join('');
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=2514BC&color=7ce856&size=200&bold=true`;
}

export default function Volunteers() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-[#b91317] uppercase tracking-wider">Community</span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#2514BC] mt-2">Our Volunteers</h2>
          <p className="text-gray-500 text-sm mt-2">You are welcome to join us!</p>
          <div className="w-12 h-0.5 bg-[#7ce856] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 mb-10">
          {volunteers.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-center"
            >
              <img
                src={avatar(name)}
                alt={name}
                className="w-16 h-16 rounded-full mx-auto object-cover border-4 border-white shadow"
              />
              <p className="text-xs font-medium text-[#2514BC] mt-2 leading-snug">{name}</p>
              <p className="text-[10px] text-gray-400">Volunteer</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-3 bg-[#2514BC]/5 border border-[#2514BC]/10 rounded-xl px-8 py-5">
            <Heart className="w-5 h-5 text-[#7ce856]" />
            <div className="text-left">
              <p className="font-semibold text-[#2514BC] text-sm">Want to make a difference?</p>
              <p className="text-gray-500 text-xs">Join KDDA as a peer educator or volunteer and help defeat diabetes in Kenya.</p>
            </div>
            <Link
              to="/Contact"
              className="ml-4 bg-[#b91317] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-[#9a0f12] transition-colors shrink-0"
            >
              Get Involved
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
