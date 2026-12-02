"use client";

const topics = [
  { value: "student", label: "Student / parent" },
  { value: "partner", label: "Partner / institution" },
  { value: "sponsor", label: "Sponsor" },
  { value: "press", label: "Press" },
  { value: "other", label: "Other" },
];

export function ContactFormCard() {
  return (
    <form
      className="contact-form-card relative overflow-hidden rounded-3xl p-6 shadow-2xl sm:p-8 lg:p-10"
      action="#"
      method="post"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-pholo-green/30 blur-[80px]" />
      <div className="pointer-events-none absolute -left-16 top-0 h-40 w-40 rounded-full bg-pholo-green/10 blur-[60px]" />

      <div className="relative">
        <h2 className="text-xl font-semibold text-white sm:text-2xl">Send us a message</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/85">
          Students and parents: check{" "}
          <a href="/how-it-works" className="text-pholo-green-light underline underline-offset-2">
            How it works
          </a>{" "}
          first. Choose Partner / institution for schools and sponsors.
        </p>

        <div className="mt-8 space-y-4">
          <select
            id="contact-topic"
            name="topic"
            required
            defaultValue=""
            className="w-full rounded-xl border border-white/12 bg-pholo-black/50 px-4 py-3.5 text-sm text-white outline-none transition focus:border-pholo-green focus:ring-2 focus:ring-pholo-green/25"
          >
            <option value="" disabled className="text-pholo-black">
              Topic
            </option>
            {topics.map((t) => (
              <option key={t.value} value={t.value} className="text-pholo-black">
                {t.label}
              </option>
            ))}
          </select>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Name"
            className="w-full rounded-xl border border-white/12 bg-pholo-black/50 px-4 py-3.5 text-sm text-white placeholder:text-white/55 outline-none transition focus:border-pholo-green focus:ring-2 focus:ring-pholo-green/25"
          />
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="Email Address"
            className="w-full rounded-xl border border-white/12 bg-pholo-black/50 px-4 py-3.5 text-sm text-white placeholder:text-white/55 outline-none transition focus:border-pholo-green focus:ring-2 focus:ring-pholo-green/25"
          />
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="Message"
            className="min-h-[140px] w-full resize-y rounded-xl border border-white/12 bg-pholo-black/50 px-4 py-3.5 text-sm text-white placeholder:text-white/55 outline-none transition focus:border-pholo-green focus:ring-2 focus:ring-pholo-green/25"
          />
          <button
            type="submit"
            className="w-full rounded-full bg-pholo-green py-3.5 text-sm font-semibold text-white shadow-lg shadow-pholo-green/30 ring-1 ring-white/10 transition hover:bg-pholo-green-dark"
          >
            Submit
          </button>
          <p className="text-center text-[11px] text-white/70">
            Form delivery is not wired yet—you can also email us directly.
          </p>
        </div>
      </div>
    </form>
  );
}