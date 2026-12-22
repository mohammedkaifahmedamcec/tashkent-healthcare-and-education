"use client";

type EmailLeadFormProps = { division: string; buttonLabel?: string; includeMessage?: boolean; includeEmail?: boolean; includeDepartment?: boolean; dark?: boolean; };
const inbox = "nadagoudasindhu@gmail.com";
export default function EmailLeadForm({ division, buttonLabel = "Send Enquiry", includeMessage = true, includeEmail = true, includeDepartment = false, dark = false }: EmailLeadFormProps) {
  const fieldClass = `w-full rounded-xl border px-4 py-3.5 text-sm outline-none transition focus:ring-2 focus:ring-med-teal/30 ${dark ? "border-white/20 bg-white/10 text-white placeholder:text-white/55 focus:border-med-teal" : "border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 focus:border-med-teal"}`;
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [`Division: ${division}`, `Name: ${data.get("Name") || ""}`, `Email: ${data.get("Email") || "Not provided"}`, `Phone: ${data.get("Phone") || "Not provided"}`, `Department: ${data.get("Department") || "Not specified"}`, "", `Message: ${data.get("Message") || "Please contact me."}`];
    const subject = encodeURIComponent(`ASM Multi Specialist Hospital and Institution — ${division} enquiry`);
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(inbox)}&su=${subject}&body=${body}`;
  }
  return <form onSubmit={handleSubmit} className="space-y-4">
    <input name="Name" required autoComplete="name" placeholder="Full name" className={fieldClass} />
    {includeEmail && <input name="Email" required type="email" autoComplete="email" placeholder="Email address" className={fieldClass} />}
    <input name="Phone" type="tel" autoComplete="tel" placeholder="Phone number" className={fieldClass} />
    {includeDepartment && <select name="Department" required defaultValue="" className={fieldClass}><option value="" disabled className="text-slate-900">Select department</option><option value="hospital" className="text-slate-900">Hospital</option><option value="nursing" className="text-slate-900">Nursing College</option><option value="physiotherapy" className="text-slate-900">Physiotherapy</option><option value="general" className="text-slate-900">General Enquiry</option></select>}
    {includeMessage && <textarea name="Message" required rows={4} placeholder="How can we help you?" className={`${fieldClass} resize-y`} />}
    <button type="submit" className="w-full rounded-xl bg-med-navy px-6 py-4 text-sm font-semibold tracking-wide text-white shadow-lg shadow-med-navy/15 transition hover:-translate-y-0.5 hover:bg-med-teal">{buttonLabel}</button>
    <p className={`text-xs leading-relaxed ${dark ? "text-white/60" : "text-slate-500"}`}>Selecting {buttonLabel.toLowerCase()} opens a pre-filled Gmail compose window addressed to {inbox}. Review the details and press Send in Gmail.</p>
  </form>;
}
