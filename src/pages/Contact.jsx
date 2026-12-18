import { useState } from "react";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";
import { contactFaqs } from "../data";

const INITIAL_FORM = {
  name: "",
  email: "",
  topic: "Course Enrollment",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <PageHeader
        eyebrow="// 05 · CONTACT"
        title="Join the community or ask us anything."
        subtitle="Questions about courses, campus workshops, or the Elite Job Accelerator? Send a note below."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-border-warm bg-white p-6">
            <p className="font-mono text-xs font-medium text-terracotta">
              DIRECT CHANNELS
            </p>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="text-muted">Email</p>
                <p className="font-medium text-ink">hello@devpathacademy.in</p>
              </div>
              <div>
                <p className="text-muted">Phone / WhatsApp</p>
                <p className="font-medium text-ink">+91 98765 43210</p>
              </div>
              <div>
                <p className="text-muted">Support Hours</p>
                <p className="font-medium text-ink">
                  Mon – Sat · 10 AM – 7 PM IST
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border-warm bg-sand p-6">
            <h2 className="font-display text-lg font-bold text-ink">
              Quick answers
            </h2>
            <div className="mt-4 space-y-4">
              {contactFaqs.map((item) => (
                <div key={item.q}>
                  <p className="text-sm font-semibold text-ink">{item.q}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border-warm bg-white p-6 sm:p-8 lg:col-span-3">
          <h2 className="font-display text-2xl font-bold text-ink">
            Send a message
          </h2>
          <p className="mt-1 text-sm text-muted">
            We typically reply within 24 hours.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-terracotta/30 bg-terracotta/10 p-6 text-sm text-ink">
              <p className="font-semibold text-terracotta">Message sent!</p>
              <p className="mt-1 text-muted">
                Thanks for reaching out, <strong>{form.name}</strong>. We&apos;ll
                reply to <strong>{form.email}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_FORM);
                  setSubmitted(false);
                }}
                className="mt-4 cursor-pointer text-xs font-semibold text-terracotta underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-6 space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-ink">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-1 w-full rounded-xl border border-border-warm bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-xl border border-border-warm bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink">
                  Topic
                </label>
                <select
                  name="topic"
                  value={form.topic}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-border-warm bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-terracotta"
                >
                  <option>Course Enrollment</option>
                  <option>Elite Job Accelerator</option>
                  <option>Community Invite</option>
                  <option>Campus Workshop Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what you're looking to learn or build..."
                  className="mt-1 w-full rounded-xl border border-border-warm bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-terracotta"
                />
              </div>

              <Button type="submit" variant="primary">
                Send message
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
