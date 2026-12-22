import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SectorNav from "@/components/SectorNav";
import { sectorThemes } from "@/components/SectorTheme";

export default function PhysiotherapyAboutPage() {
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
        <section className="max-w-4xl mx-auto px-6 pt-32 pb-20 text-center">
          <p className="text-med-teal font-semibold tracking-[0.2em] uppercase text-xs mb-6">Our Philosophy</p>
          <h1 className="font-serif text-5xl md:text-6xl text-med-navy leading-[1.1]">
            The science of movement.
          </h1>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-24 grid md:grid-cols-2 gap-16 items-center">
          <img 
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=85" 
            alt="Physiotherapy practice" 
            className="w-full aspect-[4/5] object-cover"
          />
          <div>
            <h2 className="font-serif text-3xl text-med-navy mb-6">Practical. Clinical. Professional.</h2>
            <p className="text-med-muted leading-relaxed mb-6">
              Physiotherapy requires a deep understanding of anatomy, biomechanics, and patient psychology. Our programme bridges the gap between textbook theory and real-world clinical practice.
            </p>
            <p className="text-med-muted leading-relaxed mb-8">
              Students learn in a modern environment equipped with the latest rehabilitation tools and guided by professionals who are passionate about movement and recovery.
            </p>
            <h3 className="font-semibold text-med-navy mb-4">Facilities</h3>
            <ul className="text-sm text-med-muted space-y-3">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-med-teal rounded-full"></span> Modern Rehabilitation Labs</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-med-teal rounded-full"></span> Clinical Practice Areas</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-med-teal rounded-full"></span> Exercise & Movement Spaces</li>
            </ul>
          </div>
        </section>

        <section className="bg-med-navy py-24 text-white">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-med-teal font-semibold tracking-[0.2em] uppercase text-xs mb-4">Mission</h2>
              <p className="font-serif text-3xl leading-snug">
                To provide accessible, high-quality medical care that treats the whole person, not just the condition.
              </p>
            </div>
            <div>
              <h2 className="text-med-teal font-semibold tracking-[0.2em] uppercase text-xs mb-4">Vision</h2>
              <p className="font-serif text-3xl leading-snug">
                To be a trusted healthcare institution known for clinical integrity, patient dignity, and community service.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-med-bg py-20"><div className="mx-auto max-w-4xl px-6"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-med-teal">Learn more</p><h2 className="mb-5 font-serif text-3xl text-med-navy md:text-4xl">A step-by-step approach to rehabilitation</h2><p className="text-base leading-8 text-med-muted">Rehabilitation may involve assessment, goal setting, guided exercise, movement education and regular progress reviews. The plan depends on each individual's condition, abilities and goals. Consistency and communication with the treating physiotherapist are important throughout the process.</p></div></section>
      </main>
      <SiteFooter />
    </>
  );
}