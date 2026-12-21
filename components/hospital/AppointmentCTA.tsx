import EmailLeadForm from "@/components/EmailLeadForm";

export default function AppointmentCTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-med-navy p-8 text-white shadow-2xl shadow-med-navy/15 md:grid-cols-2 md:p-14">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-med-teal">BOOK AN APPOINTMENT</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">Care begins with a conversation.</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-white/75">Share your details and our team can follow up about your appointment request.</p>
          <div className="mt-8 space-y-3 text-sm text-white/80">
            <p>☎ <a href="tel:9886851233" className="hover:text-med-teal">9886851233</a></p>
            <p>⌖ Sedam Rd, Cross, Rajapur, Kalaburagi, Karnataka 585105</p>
          </div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur">
          <EmailLeadForm division="Hospital appointment" buttonLabel="Request Appointment" includeMessage={false} includeDepartment dark />
        </div>
      </div>
    </section>
  );
}
