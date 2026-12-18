import type { Dict } from "@/lib/dictionaries/en";
import { SiteForm } from "./SiteForm";

type F = Dict["form"];
const who = (f: F) => [
  { name: "name", label: f.name, rules: ["required" as const], autoComplete: "name", placeholder: f.placeholders.name },
  { name: "phone", label: f.phone, type: "tel" as const, rules: ["required" as const, "phone" as const], autoComplete: "tel", placeholder: f.placeholders.phone },
  { name: "email", label: f.email, type: "email" as const, rules: ["optional-email" as const], optional: true, autoComplete: "email", placeholder: f.placeholders.email, wide: true },
];

/** General enquiry: name, phone, email, subject, message. */
export function ContactForm({ f }: { f: F }) {
  return (
    <SiteForm
      idPrefix="contact"
      f={f}
      submitLabel={f.submit}
      successText={f.success}
      fields={[
        ...who(f),
        { name: "subject", label: f.subject, rules: ["required"], placeholder: f.placeholders.subject, wide: true },
        { name: "message", label: f.message, type: "textarea", rules: ["required", "min10"], placeholder: f.placeholders.message },
      ]}
    />
  );
}

/**
 * Appointment request (brief, Part 7 page 11). `departments` holds only what may be booked: a general
 * consultation plus operational departments. No medical history is asked for here.
 */
export function AppointmentForm({ f, departments }: { f: F; departments: { value: string; label: string }[] }) {
  return (
    <SiteForm
      idPrefix="appointment"
      f={f}
      submitLabel={f.submitAppointment}
      successText={f.successAppointment}
      fields={[
        ...who(f),
        { name: "department", label: f.department, type: "select", rules: ["required"], options: [{ value: "general", label: f.generalConsultation }, ...departments], wide: true },
        { name: "date", label: f.date, type: "date", optional: true },
        { name: "time", label: f.time, type: "select", optional: true, options: [{ value: "", label: "—" }, ...(["morning", "afternoon", "evening"] as const).map((v) => ({ value: v, label: f.times[v] }))] },
        { name: "message", label: f.reason, type: "textarea", rules: ["required"], hint: f.reasonHint },
        { name: "consent", label: f.consent, type: "checkbox", rules: ["required"] },
      ]}
    />
  );
}

/** Academy of Tibb course enquiry. */
export function CourseForm({ f, programmes }: { f: F; programmes: string[] }) {
  return (
    <SiteForm
      idPrefix="course"
      f={f}
      submitLabel={f.submitCourse}
      successText={f.successCourse}
      fields={[
        ...who(f),
        { name: "course", label: f.programme, type: "select", options: [{ value: "", label: f.anyProgramme }, ...programmes.map((p) => ({ value: p, label: p }))], wide: true },
        { name: "message", label: f.message, type: "textarea", optional: true, placeholder: f.placeholders.notes },
      ]}
    />
  );
}

/** Research collaboration and institutional partnership enquiry. */
export function CollaborationForm({ f }: { f: F }) {
  const types = ["research", "academic", "industry", "clinical", "other"] as const;
  return (
    <SiteForm
      idPrefix="collaboration"
      f={f}
      submitLabel={f.submitCollab}
      successText={f.successCollab}
      fields={[
        { name: "name", label: f.name, rules: ["required"], autoComplete: "name", placeholder: f.placeholders.name },
        { name: "organisation", label: f.organisation, rules: ["required"], autoComplete: "organization", placeholder: f.placeholders.organisation },
        { name: "phone", label: f.phone, type: "tel", rules: ["required", "phone"], autoComplete: "tel", placeholder: f.placeholders.phone },
        { name: "email", label: f.email, type: "email", rules: ["required", "email"], autoComplete: "email", placeholder: f.placeholders.email },
        { name: "collabType", label: f.collabType, type: "select", rules: ["required"], options: types.map((v) => ({ value: v, label: f.collabTypes[v] })), wide: true },
        { name: "message", label: f.message, type: "textarea", rules: ["required", "min10"] },
      ]}
    />
  );
}
