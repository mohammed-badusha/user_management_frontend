import { useEffect, useState } from "react";
import type { User } from "../types/user";
import { isValidEmail, isValidPhone } from "../utils/validators";

type Props = {
  initialValues?: Partial<User>;
  onSubmit: (payload: Partial<User>) => Promise<void>;
  onError: (message: string) => void; 
  submitText: string;
};

export default function UserForm({ initialValues, onSubmit, onError, submitText }: Props) {
  const [form, setForm] = useState<Partial<User>>({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    date_of_birth: "",
    ...initialValues,
  });

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setForm({
      first_name: "",
      last_name: "",
      email: "",
      phone_number: "",
      date_of_birth: "",
      ...initialValues,
    });
  }, [initialValues]);

  function setField(name: string, value: string) {
    setForm((p) => ({ ...p, [name]: value }));
  }

  function validate(): string {
    if (!String(form.first_name ?? "").trim()) return "First name is required";
    if (!String(form.last_name ?? "").trim()) return "Last name is required";

    const email = String(form.email ?? "").trim();
    if (!email) return "Email is required";
    if (!isValidEmail(email)) return "Enter a valid email (example: name@gmail.com)";

    const phone = String(form.phone_number ?? "").trim();
    if (phone !== "" && !isValidPhone(phone)) {
      return "Phone must be like +91XXXXXXXXXX and country code must be valid";
    }

    const dob = String(form.date_of_birth ?? "").trim();
    if (dob) {
      const d = new Date(dob);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (!Number.isNaN(d.getTime()) && d > today) {
        return "Date of Birth cannot be in the future";
      }
    }

    return "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const msg = validate();
    if (msg) {
      onError(msg); 
      return;
    }

    try {
      setSubmitting(true);

      const payload: Partial<User> = {
        ...form,
        first_name: String(form.first_name ?? "").trim(),
        last_name: String(form.last_name ?? "").trim(),
        email: String(form.email ?? "").trim(),
        phone_number: String(form.phone_number ?? "").trim() || null,
        date_of_birth: String(form.date_of_birth ?? "").trim() || null,
      };

      await onSubmit(payload);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <label>
        First Name*
        <input
          value={form.first_name ?? ""}
          onChange={(e) => setField("first_name", e.target.value)}
        />
      </label>

      <label>
        Last Name*
        <input
          value={form.last_name ?? ""}
          onChange={(e) => setField("last_name", e.target.value)}
        />
      </label>

      <label>
        Email*
        <input value={form.email ?? ""} onChange={(e) => setField("email", e.target.value)} />
      </label>

      <label>
        Date of Birth
        <input
          type="date"
          value={form.date_of_birth ?? ""}
          onChange={(e) => setField("date_of_birth", e.target.value)}
        />
      </label>

      <label>
        Phone Number
        <input
          placeholder="+91XXXXXXXXXX"
          value={form.phone_number ?? ""}
          onChange={(e) => setField("phone_number", e.target.value)}
        />
      </label>

      <button className="btn primary" disabled={submitting}>
        {submitting ? "Saving..." : submitText}
      </button>
    </form>
  );
}
