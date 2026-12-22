import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SectorNav from "@/components/SectorNav";
import { sectorThemes } from "@/components/SectorTheme";

export default function HospitalPage() {
  const theme = sectorThemes.hospital;
  const links = [
    { label: "Overview", href: "/hospital" },
    { label: "About", href: "/hospital/about" },
    { label: "Gallery", href: "/hospital/gallery" },
    { label: "Contact", href: "/hospital/contact" },
  ];

  return (
    <>
      <SiteHeader />
      <SectorNav base="/hospital" links={links} accent={theme.accent} ink={theme.ink} muted={theme.muted} line={theme.line} baseBg={theme.base} />
      
      <main className="bg-white">
        <section className="relative h-[70vh] min-h-[500px] flex items-center">
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1800&q=85"
            >
              <source src="https://videos.pexels.com/video-files/8381605/8381605-hd_1920_1080_25fps.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-med-navy/95 via-med-navy/80 to-med-navy/30"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-16">
            <div className="max-w-2xl">
              <h1 className="font-serif text-5xl md:text-6xl text-white leading-[1.1] mb-6">
                Expert Care. <br/>Compassionate People.
              </h1>
              <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-lg">
                A multispecialty clinical environment built around the patient. Our care journey brings together attentive consultations, thoughtful diagnostics, coordinated treatment planning and clear communication. We combine modern medical practice with a commitment to dignity, safety and trust.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/hospital/contact" className="px-8 py-4 bg-med-teal text-white text-xs font-semibold tracking-widest uppercase hover:bg-med-teal/90 transition-colors">
                  Request an Appointment
                </Link>
                <Link href="#departments" className="px-8 py-4 border border-white/30 text-white text-xs font-semibold tracking-widest uppercase hover:bg-white hover:text-med-navy transition-colors">
                  Explore Departments
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-med-navy mb-6 leading-snug">
              Healthcare built on trust.
            </h2>
            <p className="text-med-muted leading-relaxed mb-6">
              At ASM Multi Specialist Hospital and Institution, we believe that clinical excellence and human compassion must go hand in hand. Our facility is designed to provide a calm, reassuring environment for patients and their families.
            </p>
            <p className="text-med-muted leading-relaxed mb-8">
              We offer a range of medical departments, supported by a team dedicated to professional standards and ethical patient care.
            </p>
            <Link href="/hospital/about" className="inline-flex items-center gap-2 text-med-blue font-semibold text-xs tracking-widest uppercase border-b border-med-blue pb-1 hover:text-med-teal hover:border-med-teal transition-colors">
              Read Our Philosophy <span>→</span>
            </Link>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=85" 
              alt="Doctor consulting with patient" 
              className="w-full aspect-[4/3] object-cover shadow-xl"
            />
          </div>
        </section>

        <section id="departments" className="bg-med-bg border-y border-line py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <p className="text-med-blue font-semibold tracking-[0.2em] uppercase text-xs mb-2">Medical Services</p>
              <h2 className="font-serif text-4xl text-med-navy">Our Departments</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
              {[
                { title: "General Medicine", desc: "Comprehensive primary care and preventative health assessments.", icon: "🩺" },
                { title: "Cardiology", desc: "Diagnostic and ongoing management for cardiovascular health.", icon: "❤️" },
                { title: "Orthopaedics", desc: "Care for bone, joint, and musculoskeletal conditions.", icon: "🦴" },
                { title: "Paediatrics", desc: "Dedicated healthcare for infants, children, and adolescents.", icon: "👶" },
                { title: "Neurology", desc: "Evaluation and management of nervous system disorders.", icon: "🧠" },
                { title: "Gynaecology", desc: "Comprehensive women's health services and maternity care.", icon: "🌸" },
              ].map((d, i) => (
                <div key={i} className="bg-white p-8 border border-line hover:shadow-lg transition-shadow group">
                  <span className="text-3xl mb-6 block opacity-80 group-hover:scale-110 transition-transform">{d.icon}</span>
                  <h3 className="font-serif text-xl text-med-navy mb-2">{d.title}</h3>
                  <p className="text-sm text-med-muted leading-relaxed mb-6">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20"><div className="grid gap-10 md:grid-cols-3"><div><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-med-teal">Patient-centred care</p><h2 className="font-serif text-3xl leading-tight text-med-navy">Support through every step of care.</h2></div><div className="grid gap-8 sm:grid-cols-2 md:col-span-2"><div><h3 className="mb-2 font-semibold text-med-navy">Consultation and assessment</h3><p className="text-sm leading-7 text-med-muted">Clear conversations about symptoms, medical history and concerns help the care team understand each patient's needs and explain appropriate next steps.</p></div><div><h3 className="mb-2 font-semibold text-med-navy">Coordinated treatment</h3><p className="text-sm leading-7 text-med-muted">Continuity and communication are important from initial evaluation through follow-up. Patients and families should feel informed about instructions and planned reviews.</p></div><div><h3 className="mb-2 font-semibold text-med-navy">Preventive health</h3><p className="text-sm leading-7 text-med-muted">Routine check-ups, timely screening and practical guidance can help people make informed decisions about wellbeing.</p></div><div><h3 className="mb-2 font-semibold text-med-navy">Respect and safety</h3><p className="text-sm leading-7 text-med-muted">Privacy, dignity, cleanliness and respectful communication are essential throughout a patient's care journey.</p></div></div></div></section>
        <section className="bg-white py-20"><div className="mx-auto max-w-7xl px-6"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-med-teal">Your care journey</p><h2 className="mb-8 max-w-3xl font-serif text-3xl text-med-navy md:text-4xl">Clear guidance at every step.</h2><div className="grid gap-6 md:grid-cols-3"><article className="rounded-xl border border-line p-7"><h3 className="mb-3 font-semibold text-med-navy">Consultation and assessment</h3><p className="text-sm leading-7 text-med-muted">A consultation helps the care team understand your concerns, relevant history and health goals. Share your symptoms and previous reports so the clinician can guide the next steps.</p></article><article className="rounded-xl border border-line p-7"><h3 className="mb-3 font-semibold text-med-navy">Diagnostics and care planning</h3><p className="text-sm leading-7 text-med-muted">When investigations are recommended, the purpose and preparation can be explained before proceeding. Care decisions should be discussed with the treating medical professional.</p></article><article className="rounded-xl border border-line p-7"><h3 className="mb-3 font-semibold text-med-navy">Follow-up and support</h3><p className="text-sm leading-7 text-med-muted">Follow-up visits help review progress, clarify medicines or care instructions and identify whether the plan needs adjustment. Patients and families are encouraged to ask questions.</p></article></div></div></section>
      </main>
      <SiteFooter />
    </>
  );
}