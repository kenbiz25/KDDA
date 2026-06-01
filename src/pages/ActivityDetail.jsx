import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { departments } from './Activities';
import PageHero from '../components/shared/PageHero';
import CTABanner from '../components/shared/CTABanner';

export default function ActivityDetail() {
  const slug = window.location.pathname.split('/Activities/')[1];
  const dept = departments.find((d) => d.slug === slug);

  if (!dept) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f0f7fb] text-center px-4">
        <h2 className="text-2xl font-bold text-[#1a4e72]">Activity Not Found</h2>
        <Link to="/Activities" className="mt-4 text-sm text-[#1a4e72] underline">Back to Activities</Link>
      </div>
    );
  }

  const others = departments.filter((d) => d.slug !== dept.slug).slice(0, 4);

  return (
    <div>
      <PageHero title={dept.title} subtitle="DMI Centre Programme" />

      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <Link
            to="/Activities"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1a4e72] mb-10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Activities
          </Link>

          <div className="flex items-start gap-5 mb-8">
            <div className="p-4 bg-[#1a4e72] rounded-2xl shrink-0">
              <dept.icon className="w-8 h-8 text-[#c9a84c]" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#1a4e72]">{dept.title}</h1>
              <p className="text-gray-500 text-sm mt-1">DMI Centre Programme</p>
            </div>
          </div>

          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
            <p className="text-base">{dept.desc}</p>
            <div className="mt-8 bg-[#f0f7fb] border rounded-xl p-6">
              <h3 className="font-bold text-[#1a4e72] text-lg mb-3">About This Programme</h3>
              <p>
                This is one of DMI Centre's key programmes contributing to our mission of eradicating preventable diabetes
                and enabling a long, productive life for those living with diabetes in Kenya. The programme is delivered
                across multiple counties in partnership with county health departments, community organisations,
                healthcare professionals, and volunteers.
              </p>
              <p className="mt-3">
                For more information about this programme, to partner with us, or to support this initiative,
                please get in touch with the DMI Centre team.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Link
              to="/Contact"
              className="inline-flex items-center gap-2 bg-[#2596be] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#1a7a9e] transition-colors"
            >
              Get Involved / Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Other Activities */}
      <section className="bg-[#f0f7fb] border-t">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <h3 className="font-bold text-[#1a4e72] text-lg mb-6">Other Programmes</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/Activities/${o.slug}`}
                className="flex items-center gap-3 bg-white rounded-xl border p-4 hover:shadow-md hover:border-[#1a4e72]/20 transition-all group"
              >
                <div className="p-2.5 bg-[#2596be]/10 rounded-xl group-hover:bg-[#1a4e72] transition-colors">
                  <o.icon className="w-4 h-4 text-[#1a4e72] group-hover:text-[#c9a84c] transition-colors" />
                </div>
                <span className="font-medium text-[#1a4e72] text-sm">{o.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
