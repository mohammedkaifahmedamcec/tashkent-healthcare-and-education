import EmailLeadForm from "@/components/EmailLeadForm";

export default function PhysioForm() {
  return (
    <section id="enquire" className="bg-med-bg px-6 py-20">
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-med-navy/5 md:p-10">
        <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-med-teal">Course enquiries</p>
        <h2 className="mb-7 mt-3 text-center font-serif text-3xl text-med-navy">Request course information</h2>
        <EmailLeadForm division="Physiotherapy course enquiry" buttonLabel="Request Information" />
      </div>
    </section>
  );
}
