import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";

export const metadata = {
  title: "About Us | ASM Multi Specialist Hospital and Institution",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="about-page bg-white">
        <section className="about-intro relative mx-auto max-w-6xl overflow-hidden rounded-b-[2.5rem] bg-gradient-to-br from-[#082B45] via-[#0E4962] to-[#087E83] px-6 pb-24 pt-36 text-center text-white shadow-2xl shadow-cyan-950/15 md:pt-40">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.24em] text-[#6BE0D2]">
            About the Organization
          </p>
          <h1 className="font-serif text-5xl leading-[1.08] text-white md:text-7xl">
            One team.<br />A commitment to care.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/80">
            ASM Multi Specialist Hospital and Institution represents a unified vision across
            three core areas: hospital care, nursing education and physiotherapy. Our teams share a commitment to quality, learning and community wellbeing.
          </p>
        </section>

        <section className="about-mission border-y border-slate-200 bg-[#F0F7F8] py-24">
          <div className="mx-auto grid max-w-6xl gap-7 px-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white bg-white p-9 shadow-xl shadow-slate-900/5 md:p-11">
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#078B89]">Our Vision</h2>
              <p className="font-serif text-2xl text-med-navy leading-snug">
                To build a lasting ecosystem of healthcare and education that serves generations.
              </p>
              <p className="mt-4 text-sm text-med-muted leading-relaxed">
                We aim to create institutions that people trust not just for what they provide, but for how they provide it — with integrity, transparency, and long-term thinking.
              </p>
            </div>
            <div className="rounded-3xl border border-white bg-white p-9 shadow-xl shadow-slate-900/5 md:p-11">
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#078B89]">Our Mission</h2>
              <p className="font-serif text-2xl text-med-navy leading-snug">
                To deliver professional excellence and ethical service across healthcare and education.
              </p>
              <p className="mt-4 text-sm text-med-muted leading-relaxed">
                Our mission is to give each of our sectors the resources, standards, and independence to be the best in their field, while ensuring the ASM Multi Specialist Hospital and Institution name remains synonymous with reliability.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="mb-12 text-center font-serif text-4xl text-med-navy md:text-5xl">Our Divisions</h2>
          <div className="grid md:grid-cols-3 gap-x-12 gap-y-8">
            <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#0A9996] bg-white p-7 pt-8 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <Link href="/hospital" className="group">
                <h3 className="font-serif text-2xl text-med-navy group-hover:text-med-teal transition-colors">Hospital</h3>
                <p className="mt-2 text-sm text-med-muted">Multispecialty clinical care and patient-focused services.</p>
                <span className="mt-3 inline-block text-xs font-semibold uppercase text-med-teal">Learn More →</span>
              </Link>
            </div>
            <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#0A9996] bg-white p-7 pt-8 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <Link href="/nursing" className="group">
                <h3 className="font-serif text-2xl text-med-navy group-hover:text-med-teal transition-colors">Nursing College</h3>
                <p className="mt-2 text-sm text-med-muted">B.Sc. Nursing education with practical clinical training.</p>
                <span className="mt-3 inline-block text-xs font-semibold uppercase text-med-teal">Learn More →</span>
              </Link>
            </div>
            <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#0A9996] bg-white p-7 pt-8 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <Link href="/physiotherapy" className="group">
                <h3 className="font-serif text-2xl text-med-navy group-hover:text-med-teal transition-colors">Physiotherapy</h3>
                <p className="mt-2 text-sm text-med-muted">Physiotherapy education and rehabilitation services.</p>
                <span className="mt-3 inline-block text-xs font-semibold uppercase text-med-teal">Learn More →</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20"><div className="mx-auto max-w-3xl text-center"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#078B89]">One institution, connected pathways</p><h2 className="mb-5 font-serif text-3xl text-med-navy md:text-4xl">Care, education and community wellbeing.</h2><p className="leading-8 text-med-muted">The hospital, nursing and physiotherapy divisions each serve a distinct purpose. Together, they reflect a shared commitment to responsible healthcare, practical education, continuous learning and respectful engagement with the community.</p></div></section>
        <section className="about-values bg-gradient-to-br from-[#082B45] to-[#0B5968] px-6 py-24 text-center text-white">
          <h2 className="mb-4 font-serif text-4xl md:text-5xl">Core Values</h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 text-left md:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-7 backdrop-blur-sm">
              <p className="mb-2 text-[10px] tracking-widest uppercase text-[#6BE0D2]">01</p>
              <h3 className="font-semibold mb-1">Integrity</h3>
              <p className="text-sm text-white/70">We do what we say. We build trust through transparency in all dealings.</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-7 backdrop-blur-sm">
              <p className="mb-2 text-[10px] tracking-widest uppercase text-[#6BE0D2]">02</p>
              <h3 className="font-semibold mb-1">Care</h3>
              <p className="text-sm text-white/70">We treat every patient, student and visitor with dignity, empathy and respect.</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-7 backdrop-blur-sm">
              <p className="mb-2 text-[10px] tracking-widest uppercase text-[#6BE0D2]">03</p>
              <h3 className="font-semibold mb-1">Excellence</h3>
              <p className="text-sm text-white/70">We hold our teams to high standards, continuously improving what we offer.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}