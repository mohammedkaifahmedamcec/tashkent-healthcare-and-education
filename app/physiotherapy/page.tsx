import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SectorNav from "@/components/SectorNav";
import { sectorThemes } from "@/components/SectorTheme";

export default function PhysiotherapyPage() {
  const theme = sectorThemes.physiotherapy;
  const links = [
    { label: "Overview", href: "/physiotherapy" },
    { label: "About", href: "/physiotherapy/about" },
    { label: "Gallery", href: "/physiotherapy/gallery" },
    { label: "Contact", href: "/physiotherapy/contact" },
  ];

  return (
    <>
      <SiteHeader />
      <SectorNav base="/physiotherapy" links={links} accent={theme.accent} ink={theme.ink} muted={theme.muted} line={theme.line} baseBg={theme.base} />
      
      <main className="bg-white">
        <section className="relative h-[70vh] min-h-[500px] flex items-center">
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=85"
            >
              <source src="/videos/physiotherapy.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-med-navy/95 via-med-navy/80 to-med-navy/30"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-16">
            <div className="max-w-2xl">
              <p className="text-med-teal font-semibold tracking-[0.2em] uppercase text-xs mb-4">ASM Physiotherapy</p>
              <h1 className="font-serif text-5xl md:text-6xl text-white leading-[1.1] mb-6">
                Learn to make movement matter.
              </h1>
              <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-lg">
                A comprehensive physiotherapy programme combining academic study with hands-on rehabilitation training.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/physiotherapy/contact" className="px-8 py-4 bg-med-teal text-white text-xs font-semibold tracking-widest uppercase hover:bg-med-teal/90 transition-colors">
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-med-navy mb-6 leading-snug">
              Restoring movement, rebuilding lives.
            </h2>
            <p className="text-med-muted leading-relaxed mb-6">
              Our physiotherapy division is dedicated to the science of human movement. We provide students with the clinical knowledge and practical skills required to help patients recover from injury and manage chronic conditions.
            </p>
            <p className="text-med-muted leading-relaxed mb-8">
              Students learn in a modern environment equipped with the latest rehabilitation tools and guided by professionals who are passionate about movement and recovery.
            </p>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=85" 
              alt="Physiotherapy equipment" 
              className="w-full aspect-[4/3] object-cover shadow-xl"
            />
          </div>
        </section>

        <section className="bg-med-bg border-y border-line py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <p className="text-med-blue font-semibold tracking-[0.2em] uppercase text-xs mb-2">Programs</p>
              <h2 className="font-serif text-4xl text-med-navy">Our Physiotherapy Courses</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
              {[
                { title: "BPT", desc: "Bachelor of Physiotherapy. Comprehensive undergraduate programme with clinical internship.", duration: "4.5 Years" },
                { title: "MPT", desc: "Master of Physiotherapy. Specialisations in Orthopaedics, Neurology, and Sports.", duration: "2 Years" },
              ].map((p, i) => (
                <div key={i} className="bg-white p-8 border border-line hover:shadow-lg transition-shadow">
                  <h3 className="font-serif text-xl text-med-navy mb-2">{p.title}</h3>
                  <p className="text-sm text-med-muted leading-relaxed mb-6">{p.desc}</p>
                  <p className="text-xs text-med-muted border-t border-line pt-4">Duration: {p.duration}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-med-bg border-y border-line py-20"><div className="mx-auto max-w-7xl px-6"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-med-blue">Movement and rehabilitation</p><h2 className="mb-10 max-w-2xl font-serif text-3xl text-med-navy md:text-4xl">Understanding recovery through guided practice.</h2><div className="grid gap-8 md:grid-cols-3"><article className="bg-white p-7"><h3 className="mb-3 font-semibold text-med-navy">Assessment and planning</h3><p className="text-sm leading-7 text-med-muted">Physiotherapy begins with understanding movement, strength, flexibility, balance and functional goals to plan around individual needs.</p></article><article className="bg-white p-7"><h3 className="mb-3 font-semibold text-med-navy">Therapeutic exercise</h3><p className="text-sm leading-7 text-med-muted">Guided exercises may support mobility, coordination, endurance and strength. Progress is reviewed and activities adapted to the person's abilities.</p></article><article className="bg-white p-7"><h3 className="mb-3 font-semibold text-med-navy">Everyday function</h3><p className="text-sm leading-7 text-med-muted">Rehabilitation focuses on practical goals such as safer walking, improved posture, easier daily activities and confidence with movement.</p></article></div></div></section>
        <section className="bg-white py-20"><div className="mx-auto max-w-7xl px-6"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-med-teal">Explore the learning experience</p><h2 className="mb-10 max-w-3xl font-serif text-3xl text-med-navy md:text-4xl">Rehabilitation focused on meaningful progress</h2><div className="grid gap-6 md:grid-cols-3"><article className="rounded-xl border border-line bg-white p-7 shadow-sm"><h3 className="mb-3 font-semibold text-med-navy">Movement assessment</h3><p className="text-sm leading-7 text-med-muted">A physiotherapy assessment may consider posture, joint movement, muscle strength, balance, pain and daily activities to understand a patient's functional needs.</p></article><article className="rounded-xl border border-line bg-white p-7 shadow-sm"><h3 className="mb-3 font-semibold text-med-navy">Individual exercise planning</h3><p className="text-sm leading-7 text-med-muted">Therapeutic exercises and movement strategies are selected according to the patient's goals and abilities, then adjusted as strength, confidence and mobility change.</p></article><article className="rounded-xl border border-line bg-white p-7 shadow-sm"><h3 className="mb-3 font-semibold text-med-navy">Recovery through consistency</h3><p className="text-sm leading-7 text-med-muted">Progress often involves regular practice, feedback and review. Patients should follow the plan provided by their qualified treating professional and report any new or worsening symptoms.</p></article></div></div></section>
      </main>
      <SiteFooter />
    </>
  );
}