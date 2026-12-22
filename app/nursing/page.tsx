import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SectorNav from "@/components/SectorNav";
import { sectorThemes } from "@/components/SectorTheme";

export default function NursingPage() {
  const theme = sectorThemes.nursing;
  const links = [
    { label: "Overview", href: "/nursing" },
    { label: "About", href: "/nursing/about" },
    { label: "Gallery", href: "/nursing/gallery" },
    { label: "Contact", href: "/nursing/contact" },
  ];

  return (
    <>
      <SiteHeader />
      <SectorNav base="/nursing" links={links} accent={theme.accent} ink={theme.ink} muted={theme.muted} line={theme.line} baseBg={theme.base} />
      
      <main className="bg-white">
        <section className="relative h-[70vh] min-h-[500px] flex items-center">
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85"
            >
              <source src="/videos/nursing.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-med-navy/95 via-med-navy/80 to-med-navy/30"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-16">
            <div className="max-w-2xl">
              <p className="text-med-teal font-semibold tracking-[0.2em] uppercase text-xs mb-4">ASM Nursing College</p>
              <h1 className="font-serif text-5xl md:text-6xl text-white leading-[1.1] mb-6">
                Build a future in nursing.
              </h1>
              <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-lg">
                A B.Sc. Nursing programme that combines rigorous academic study with practical clinical training, preparing students for a meaningful career in healthcare.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/nursing/contact" className="px-8 py-4 bg-med-teal text-white text-xs font-semibold tracking-widest uppercase hover:bg-med-teal/90 transition-colors">
                  Apply for Admission
                </Link>
                <Link href="#programs" className="px-8 py-4 border border-white/30 text-white text-xs font-semibold tracking-widest uppercase hover:bg-white hover:text-med-navy transition-colors">
                  View Programs
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-med-navy mb-6 leading-snug">
              An environment of learning.
            </h2>
            <p className="text-med-muted leading-relaxed mb-6">
              Our campus provides a professional and inspiring environment for future nurses. With dedicated laboratories, a comprehensive library, and experienced faculty, students have the tools they need to succeed.
            </p>
            <p className="text-med-muted leading-relaxed mb-8">
              We focus on clinical competence, patient empathy, and professional integrity.
            </p>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85" 
              alt="Nursing lab" 
              className="w-full aspect-[4/3] object-cover shadow-xl"
            />
          </div>
        </section>

        <section id="programs" className="bg-med-bg border-y border-line py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <p className="text-med-blue font-semibold tracking-[0.2em] uppercase text-xs mb-2">Programs</p>
              <h2 className="font-serif text-4xl text-med-navy">Our Nursing Courses</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
              {[
                { title: "B.Sc. Nursing", desc: "Full-time degree programme with hospital immersion.", duration: "4 Years", seats: "60" },
                { title: "GNM", desc: "Diploma programme focused on bedside care and midwifery.", duration: "3 Years", seats: "40" },
                { title: "M.Sc. Nursing", desc: "Postgraduate programme with 5 specialisations available.", duration: "2 Years", seats: "20" },
              ].map((p, i) => (
                <div key={i} className="bg-white p-8 border border-line hover:shadow-lg transition-shadow">
                  <h3 className="font-serif text-xl text-med-navy mb-2">{p.title}</h3>
                  <p className="text-sm text-med-muted leading-relaxed mb-6">{p.desc}</p>
                  <div className="flex justify-between text-xs text-med-muted border-t border-line pt-4">
                    <span>Duration: {p.duration}</span>
                    <span>Seats: {p.seats}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-med-bg border-y border-line py-20"><div className="mx-auto max-w-7xl px-6"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-med-blue">Learning beyond the classroom</p><h2 className="mb-10 max-w-2xl font-serif text-3xl text-med-navy md:text-4xl">Knowledge, clinical skills and compassionate practice.</h2><div className="grid gap-8 md:grid-cols-3"><article className="bg-white p-7"><h3 className="mb-3 font-semibold text-med-navy">Fundamental nursing skills</h3><p className="text-sm leading-7 text-med-muted">Students build a foundation in patient observation, hygiene, comfort, vital-sign monitoring, infection prevention and safe care practices under appropriate supervision.</p></article><article className="bg-white p-7"><h3 className="mb-3 font-semibold text-med-navy">Clinical learning</h3><p className="text-sm leading-7 text-med-muted">Practical learning connects classroom concepts with care environments, teamwork, communication and professional protocols.</p></article><article className="bg-white p-7"><h3 className="mb-3 font-semibold text-med-navy">Professional values</h3><p className="text-sm leading-7 text-med-muted">Empathy, confidentiality, accountability and respect for every patient's background are central to responsible nursing practice.</p></article></div></div></section>
        <section className="bg-white py-20"><div className="mx-auto max-w-7xl px-6"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-med-teal">Explore the learning experience</p><h2 className="mb-10 max-w-3xl font-serif text-3xl text-med-navy md:text-4xl">Learning that prepares students for real care</h2><div className="grid gap-6 md:grid-cols-3"><article className="rounded-xl border border-line bg-white p-7 shadow-sm"><h3 className="mb-3 font-semibold text-med-navy">Patient safety and infection prevention</h3><p className="text-sm leading-7 text-med-muted">Students learn why hand hygiene, clean clinical environments, correct use of protective equipment and safe procedures are essential to protecting patients and healthcare teams.</p></article><article className="rounded-xl border border-line bg-white p-7 shadow-sm"><h3 className="mb-3 font-semibold text-med-navy">Communication and teamwork</h3><p className="text-sm leading-7 text-med-muted">Nursing practice depends on listening carefully, explaining care in clear language, maintaining accurate records and working respectfully with doctors and other healthcare professionals.</p></article><article className="rounded-xl border border-line bg-white p-7 shadow-sm"><h3 className="mb-3 font-semibold text-med-navy">Ethics and lifelong learning</h3><p className="text-sm leading-7 text-med-muted">Confidentiality, informed consent, dignity and accountability guide professional conduct. Continued learning helps nurses keep their knowledge and skills current.</p></article></div></div></section>
      </main>
      <SiteFooter />
    </>
  );
}