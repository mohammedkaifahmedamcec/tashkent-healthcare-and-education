import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const divisions = [
  { title: "Multispecialty Hospital", tag: "COMPASSIONATE CLINICAL CARE", desc: "Patient-first medical services, experienced professionals and a reassuring care environment.", href: "/hospital", image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1800&q=85", action: "Explore Hospital" },
  { title: "Nursing College", tag: "EDUCATION WITH PURPOSE", desc: "Build the knowledge, confidence and clinical skills to make a meaningful difference in healthcare.", href: "/nursing", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85", action: "Explore Nursing" },
  { title: "Physiotherapy", tag: "MOVEMENT & REHABILITATION", desc: "Learn the science of movement and support recovery through evidence-informed rehabilitation.", href: "/physiotherapy", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=85", action: "Explore Physiotherapy" },
];

export default function Home() {
  return <><SiteHeader /><main>
    <section className="relative flex min-h-[690px] items-center overflow-hidden bg-med-navy pt-20">
      <video autoPlay loop muted playsInline poster="https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1800&q=85" className="absolute inset-0 h-full w-full object-cover"><source src="https://videos.pexels.com/video-files/7584628/7584628-hd_1920_1080_25fps.mp4" type="video/mp4" /></video>
      <div className="absolute inset-0 bg-gradient-to-r from-[#071C2B]/95 via-[#0D2B40]/80 to-[#0D2B40]/30" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28">
        <div className="max-w-3xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.28em] text-med-teal">ASM Multi Specialist Hospital and Institution</p>
          <h1 className="font-serif text-5xl leading-[1.08] text-white md:text-7xl">Care that inspires trust. <span className="text-med-teal">Education that shapes futures.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80">A connected destination for compassionate hospital care and professional healthcare education in Kalaburagi.</p>
          <div className="mt-10 flex flex-wrap gap-4"><Link href="#divisions" className="rounded-full bg-med-teal px-8 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#118C88]">Explore Our Divisions</Link><Link href="/contact" className="rounded-full border border-white/40 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-med-navy">Contact Us</Link></div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 hidden h-24 w-1/3 rounded-tl-[4rem] bg-med-teal/20 lg:block" />
    </section>
    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-[.8fr_1.2fr] md:items-end">
      <div><p className="text-xs font-bold uppercase tracking-[0.24em] text-med-teal">Welcome to ASM</p><h2 className="mt-4 font-serif text-4xl leading-tight text-med-navy md:text-5xl">A shared vision for healthier communities.</h2></div>
      <p className="max-w-2xl text-base leading-8 text-med-muted">At ASM Multi Specialist Hospital and Institution, our focus is on quality healthcare, practical learning and a respectful experience for every person who walks through our doors. Explore our three divisions and connect with the right team.</p>
    </section>
    <section id="divisions" className="bg-med-bg py-24"><div className="mx-auto max-w-7xl px-6"><div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.24em] text-med-teal">Our divisions</p><h2 className="mt-3 font-serif text-4xl text-med-navy md:text-5xl">Discover how we serve.</h2></div><p className="max-w-md text-sm leading-7 text-med-muted">Three dedicated pathways, connected by a commitment to excellence and care.</p></div>
      <div className="grid gap-7 lg:grid-cols-3">{divisions.map((item,i)=><Link href={item.href} key={item.href} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"><div className="relative h-64 overflow-hidden"><img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-med-navy/70 to-transparent"/><span className="absolute bottom-5 left-6 text-[10px] font-bold tracking-[0.2em] text-white">0{i+1} / ASM</span></div><div className="p-7"><p className="text-[10px] font-bold tracking-[0.2em] text-med-teal">{item.tag}</p><h3 className="mt-3 font-serif text-2xl text-med-navy">{item.title}</h3><p className="mt-3 min-h-[72px] text-sm leading-7 text-med-muted">{item.desc}</p><span className="mt-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-med-blue">{item.action}<span className="transition group-hover:translate-x-2">→</span></span></div></Link>)}</div>
    </div></section>
    <section className="mx-auto max-w-7xl px-6 py-20"><div className="grid gap-8 md:grid-cols-3"><div><h3 className="mb-3 font-serif text-2xl text-med-navy">Care for individuals</h3><p className="text-sm leading-7 text-med-muted">Explore hospital information and connect with the appropriate team for guidance about appointments and care.</p></div><div><h3 className="mb-3 font-serif text-2xl text-med-navy">Education for future nurses</h3><p className="text-sm leading-7 text-med-muted">Discover nursing programmes, practical learning and the professional values that support safe, compassionate practice.</p></div><div><h3 className="mb-3 font-serif text-2xl text-med-navy">Learning about movement</h3><p className="text-sm leading-7 text-med-muted">Learn about physiotherapy education, rehabilitation principles and the role of movement in everyday function.</p></div></div></section>
    <section className="bg-med-navy px-6 py-20 text-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.24em] text-med-teal">We're here to help</p><h2 className="mt-3 max-w-2xl font-serif text-4xl">Have a question or need an appointment?</h2></div><Link href="/contact" className="inline-flex w-fit rounded-full bg-white px-8 py-4 text-xs font-bold uppercase tracking-widest text-med-navy transition hover:bg-med-teal hover:text-white">Get in touch →</Link></div></section>
  </main><SiteFooter /></>;
}
