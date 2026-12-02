"use client";

const topics = [
  { value: "university", label: "University / college" },
  { value: "pathway", label: "Pathway / agent" },
  { value: "sponsor", label: "Corporate sponsor" },
  { value: "other", label: "Other" },
];

export function PartnerInquiryForm() {
  return (
    <form
      className="mt-8 grid gap-4 rounded-2xl border border-white/20 bg-white dark:bg-zinc-800 p-6 text-pholo-black sm:grid-cols-2"
      action="#"
      method="post"
      onSubmit={(e) => e.preventDefault()}
    >
      <label className="block sm:col-span-2">
        <span className="text-xs font-medium text-pholo-muted">Organization name</span>
        <input
          name="organization"
          required
          className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-pholo-green focus:ring-2 focus:ring-pholo-green/20"
        />
      </label>
      <label className="block">
        <span className="text-xs font-medium text-pholo-muted">Partner type</span>
        <select
          name="type"
          required
          className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-pholo-green"
          defaultValue=""
        >
          <option value="" disabled>
            Select type
          </option>
          {topics.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-xs font-medium text-pholo-muted">Country</span>
        <input
          name="country"
          required
          className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-pholo-green focus:ring-2 focus:ring-pholo-green/20"
        />
      </label>
      <label className="block">
        <span className="text-xs font-medium text-pholo-muted">Contact name</span>
        <input
          name="contactName"
          required
          className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-pholo-green focus:ring-2 focus:ring-pholo-green/20"
        />
      </label>
      <label className="block">
        <span className="text-xs font-medium text-pholo-muted">Email</span>
        <input
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-pholo-green focus:ring-2 focus:ring-pholo-green/20"
        />
      </label>
      <label className="block sm:col-span-2">
        <span className="text-xs font-medium text-pholo-muted">Message</span>
        <textarea
          name="message"
          rows={4}
          required
          className="mt-1 w-full resize-y rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-pholo-green focus:ring-2 focus:ring-pholo-green/20"
        />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="rounded-full bg-pholo-black px-8 py-3 text-sm font-semibold text-white hover:bg-pholo-black/90"
        >
          Submit inquiry
        </button>
        <p className="mt-2 text-xs text-pholo-muted-strong">
          Form delivery is not wired yet—you can also email us directly.
        </p>
      </div>
    </form>
  );
}