import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, ExternalLink } from 'lucide-react';
import PageHero from '../components/shared/PageHero';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  /** @param {React.FormEvent<HTMLFormElement>} e */
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero title="Contact Us" subtitle="Reach out to KDDA — we're here to help and connect" />

      <section className="bg-[#f3f0ff]">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Info Panel */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#2514BC] mb-6">Get In Touch</h2>
                <div className="space-y-5">
                  {[
                    { icon: MapPin, label: 'Address', value: 'Nairobi, Kenya' },
                    { icon: Phone, label: 'Phone', value: '+254 743 786 560' },
                    { icon: Mail, label: 'Email', value: 'kenyaddassociation@gmail.com' },
                    { icon: Clock, label: 'Hours', value: 'Mon – Fri: 8:00 AM – 5:00 PM\nSat – Sun: Closed' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="p-2.5 bg-[#2514BC]/10 rounded-xl shrink-0">
                        <item.icon className="w-5 h-5 text-[#2514BC]" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{item.label}</p>
                        <p className="text-sm text-gray-700 mt-1 whitespace-pre-line">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Facebook CTA */}
              <div className="bg-[#2514BC] rounded-xl p-6 text-white">
                <h3 className="font-bold text-lg">Join Our Community</h3>
                <p className="text-white/60 text-xs mt-2 leading-relaxed">
                  Connect with KDDA and thousands of members on Facebook — our primary community hub.
                </p>
                <a
                  href="https://www.facebook.com/groups/KenyaDefeatDiabetesAssociationKDDA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center gap-2 text-[#7ce856] font-semibold text-sm hover:underline"
                >
                  <ExternalLink className="w-4 h-4" /> Kenya Defeat Diabetes Association KDDA
                </a>
              </div>

              {/* Find a Support Group */}
              <div className="bg-white rounded-xl border p-6">
                <h3 className="font-bold text-[#2514BC] text-sm mb-2">Find a Support Group</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  KDDA has 400+ support groups in 25+ counties. Call or email us to be connected with the group nearest to you.
                </p>
                <a
                  href="tel:+254743786560"
                  className="mt-3 flex items-center gap-2 text-[#b91317] font-semibold text-sm hover:underline"
                >
                  <Phone className="w-4 h-4" /> +254 743 786 560
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-7 h-7 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-[#2514BC]">Message Sent</h3>
                    <p className="text-gray-500 text-sm mt-2">
                      Thank you for reaching out to KDDA. We'll get back to you within 2 working days.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                      className="mt-6 text-sm text-[#2514BC] font-medium hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-[#2514BC] mb-6">Send Us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Full Name *</label>
                          <input
                            required
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Your full name"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-[#f3f0ff] focus:outline-none focus:ring-2 focus:ring-[#2514BC]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Email Address *</label>
                          <input
                            required
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@example.com"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-[#f3f0ff] focus:outline-none focus:ring-2 focus:ring-[#2514BC]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Subject *</label>
                        <input
                          required
                          type="text"
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          placeholder="How can we help?"
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-[#f3f0ff] focus:outline-none focus:ring-2 focus:ring-[#2514BC]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Message *</label>
                        <textarea
                          required
                          rows={5}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell us more..."
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-[#f3f0ff] focus:outline-none focus:ring-2 focus:ring-[#2514BC] resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 bg-[#b91317] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#9a0f12] transition-colors"
                      >
                        <Send className="w-4 h-4" /> Send Message
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
