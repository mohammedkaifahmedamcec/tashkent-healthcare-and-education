import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SectorNav from "@/components/SectorNav";
import EmailLeadForm from "@/components/EmailLeadForm";
import { sectorThemes } from "@/components/SectorTheme";

export default function PhysiotherapyContactPage() {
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
      <main className="bg-med-bg">
        <section className="mx-auto max-w-7xl px-6 pb-12 pt-32">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-med-teal">Physiotherapy enquiries</p>
          <h1 className="font-serif text-5xl text-med-navy md:text-6xl">Move towards a stronger future.</h1>
        </section>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 md:grid-cols-2">
          <div>
            <h2 className="mb-6 font-serif text-2xl text-med-navy">Get in touch</h2>
            <div className="space-y-6 border-t border-line pt-6 text-sm text-med-muted">
              <p><strong className="block text-xs uppercase tracking-widest text-med-navy">Phone</strong><a href="tel:9886851233">9886851233</a></p>
              <p><strong className="block text-xs uppercase tracking-widest text-med-navy">Email</strong><a href="mailto:nadagoudasindhu@gmail.com">nadagoudasindhu@gmail.com</a></p>
              <p><strong className="block text-xs uppercase tracking-widest text-med-navy">Address</strong>Sedam Rd, Cross, Rajapur, Kalaburagi, Karnataka 585105</p>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-med-navy/5 md:p-10">
            <EmailLeadForm division="Physiotherapy enquiry" buttonLabel="Send Enquiry" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
