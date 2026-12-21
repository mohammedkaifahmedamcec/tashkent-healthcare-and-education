import EmailLeadForm from "@/components/EmailLeadForm";

export default function AdmissionForm() {
  return (
    <section id="apply" className="bg-med-navy px-6 py-20 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-med-teal">Admissions</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight">Build a future in compassionate care.</h2>
          <p className="mt-5 leading-relaxed text-white/70">Send your details to the admissions team and enquire about the available nursing programmes.</p>
        </div>
        <div className="rounded-3xl border border-white/15 bg-white/10 p-7">
          <EmailLeadForm division="Nursing admission" buttonLabel="Submit Application" dark />
        </div>
      </div>
    </section>
  );
}
