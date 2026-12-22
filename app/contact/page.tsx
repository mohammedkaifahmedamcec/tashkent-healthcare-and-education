import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | ASM Multi Specialist Hospital and Institution" };

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-med-bg pb-24 pt-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:gap-16">
          <div className="pt-4">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-med-teal">Get in touch</p>
            <h1 className="max-w-xl font-serif text-5xl leading-tight text-med-navy md:text-6xl">We’re here to help you take the next step.</h1>
            <p className="mt-6 max-w-xl leading-relaxed text-med-muted">For hospital care, nursing education or physiotherapy enquiries, send our team a message and we’ll be in touch.</p>
            <div className="mt-12 space-y-7 border-t border-line pt-8">
              <div><p className="mb-1 text-xs font-bold uppercase tracking-widest text-med-navy">Email</p><a className="text-med-muted hover:text-med-teal" href="mailto:nadagoudasindhu@gmail.com">nadagoudasindhu@gmail.com</a></div>
              <div><p className="mb-1 text-xs font-bold uppercase tracking-widest text-med-navy">Phone</p><a className="text-med-muted hover:text-med-teal" href="tel:9886851233">9886851233</a></div>
              <div><p className="mb-1 text-xs font-bold uppercase tracking-widest text-med-navy">Address</p><p className="max-w-sm text-med-muted">Sedam Rd, Cross, Rajapur, Kalaburagi, Karnataka 585105</p></div>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-xl shadow-med-navy/5 md:p-10"><ContactForm /></div>
        </div>
        <section className="mx-auto mt-16 max-w-5xl border-t border-line px-6 pt-12"><h2 className="mb-4 font-serif text-2xl text-med-navy">Help us direct your enquiry</h2><p className="max-w-3xl text-sm leading-7 text-med-muted">For a faster response, include the relevant division, a brief description of your enquiry and a convenient way to contact you. For urgent medical concerns, seek immediate assistance from an appropriate healthcare provider rather than waiting for an online response.</p></section>
      </main>
      <SiteFooter />
    </>
  );
}
