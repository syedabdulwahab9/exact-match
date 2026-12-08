import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageHero, Pending, Section, btnOutline, btnPrimary } from "@/components/site/parts";
import { ENQUIRY_TYPES, enquirySchema } from "@/lib/contact";
import { submitEnquiry } from "@/lib/contact.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Us",
      "Ask a question, enquire about a programme, or get in touch about volunteering, partnership or donations.",
    ),
  component: Contact,
});

const EMPTY = { name: "", email: "", phone: "", enquiryType: "", message: "", website: "" };
type Field = keyof typeof EMPTY;

const inputCls =
  "mt-1.5 block w-full rounded-md border border-input bg-card px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground aria-invalid:border-destructive";

function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const send = useServerFn(submitEnquiry);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) setValues(EMPTY);
    },
  });
  const sent = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  const set = (field: Field) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const { phone, ...rest } = values;
    const parsed = enquirySchema.safeParse(phone.trim() ? { ...rest, phone } : rest);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  const err = (field: Field) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 text-sm font-medium text-destructive">
        {errors[field]}
      </p>
    ) : null;
  const aria = (field: Field) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        intro="Ask a question, enquire about a programme, or tell us how you would like to contribute."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            {sent ? (
              <div role="status" className="rounded-lg border border-primary/30 bg-secondary p-8">
                <CheckCircle2 className="size-9 text-primary" aria-hidden="true" />
                <h2 className="mt-4 text-3xl">Thank you — your message has been sent</h2>
                <p className="mt-3 text-muted-foreground">
                  The institution’s team has received your enquiry and will reply by email.
                </p>
                <button
                  type="button"
                  className={`${btnOutline} mt-6`}
                  onClick={() => mutation.reset()}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <h2 className="text-3xl">Send us a message</h2>
                <p className="text-sm text-muted-foreground">Fields marked * are required.</p>
                {failed && (
                  <p
                    role="alert"
                    className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 font-medium text-destructive"
                  >
                    Sorry, your message could not be sent. Please try again in a moment.
                  </p>
                )}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="font-semibold">
                      Name *
                    </label>
                    <input
                      id="name"
                      autoComplete="name"
                      maxLength={100}
                      value={values.name}
                      onChange={set("name")}
                      className={inputCls}
                      {...aria("name")}
                    />
                    {err("name")}
                  </div>
                  <div>
                    <label htmlFor="email" className="font-semibold">
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      maxLength={255}
                      value={values.email}
                      onChange={set("email")}
                      className={inputCls}
                      {...aria("email")}
                    />
                    {err("email")}
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enquiryType" className="font-semibold">
                      Enquiry type *
                    </label>
                    <select
                      id="enquiryType"
                      value={values.enquiryType}
                      onChange={set("enquiryType")}
                      className={inputCls}
                      {...aria("enquiryType")}
                    >
                      <option value="">Please choose…</option>
                      {ENQUIRY_TYPES.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                    {err("enquiryType")}
                  </div>
                  <div>
                    <label htmlFor="phone" className="font-semibold">
                      Phone <span className="font-normal text-muted-foreground">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      value={values.phone}
                      onChange={set("phone")}
                      className={inputCls}
                      {...aria("phone")}
                    />
                    {err("phone")}
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="font-semibold">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    maxLength={2000}
                    value={values.message}
                    onChange={set("message")}
                    className={inputCls}
                    {...aria("message")}
                  />
                  {err("message")}
                </div>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={set("website")}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  We use the details you submit only to respond to your enquiry. See our{" "}
                  <Link
                    to="/privacy"
                    className="font-semibold text-primary underline underline-offset-4"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className={`${btnPrimary} disabled:opacity-60`}
                >
                  {mutation.isPending ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </div>
          <aside className="h-fit rounded-lg border border-border bg-card p-6">
            <h2 className="text-2xl">Contact details</h2>
            <dl className="mt-4 space-y-4">
              {["Email", "Phone", "Social media", "Response time"].map((l) => (
                <div key={l}>
                  <dt className="font-semibold">{l}</dt>
                  <dd className="mt-1">
                    <Pending />
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>
    </>
  );
}
