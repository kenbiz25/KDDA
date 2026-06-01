/** @param {{ title: string, subtitle?: string }} props */
export default function PageHero({ title, subtitle }) {
  return (
    <div className="relative">
      <div
        className="bg-[#2514BC] py-16 md:py-20 relative overflow-hidden"
        style={{ backgroundImage: "url('/field2.jpg')", backgroundSize: 'cover', backgroundPosition: 'center top' }}
      >
        <div className="absolute inset-0 bg-[#2514BC]/85" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{title}</h1>
          {subtitle && (
            <p className="mt-3 text-white/60 text-sm md:text-base max-w-2xl mx-auto">{subtitle}</p>
          )}
          <div className="w-16 h-0.5 bg-[#7ce856] mx-auto mt-6" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '40px' }}>
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" fill="#f3f0ff" />
        </svg>
      </div>
    </div>
  );
}
