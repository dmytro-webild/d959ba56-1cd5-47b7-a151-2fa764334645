import { useId, useState } from "react";
import { ArrowUpRight, Check, Clock, Copy, Mail } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { useSiteForm } from "@/components/kit/submitForm";
import { useBookingModal } from "@/components/booking/bookingContext";
import { CONTACT_EMAIL } from "@/components/chat/agencyKnowledge";

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 0.9, delay });

const fieldClass =
  "w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60";

const labelClass = "text-[length:var(--text-body)] leading-[1.5] text-card-foreground [overflow-wrap:anywhere]";

export default function ContactPage() {
  const uid = useId();
  const reduce = useReducedMotion();
  const { openBooking } = useBookingModal();
  const [copied, setCopied] = useState(false);

  const form = useSiteForm();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <div id="contact" data-webild-section="ContactPage" data-section="contact" className="relative bg-background pb-[var(--section-space)] pt-[clamp(7rem,10vw,9.5rem)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-start">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0)}
            className="rounded-full bg-card px-4 py-1 text-[length:var(--text-label)] leading-[1.5] text-card-foreground"
          >
            Direct Contact
          </motion.p>
          <MakroTitle
            tag="h1"
            immediate
            text="Reach me directly"
            className="mt-5 max-w-[14ch] text-[length:var(--text-display)] leading-[1.1] tracking-[var(--heading-tracking)]"
          />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0.12)}
            className="mt-5 max-w-[34rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
          >
            Have a quick question about a website or another service? Send an email or drop a quick note below—I respond quickly.
          </motion.p>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0.16)}
            className="flex flex-col gap-[var(--gap)]"
          >
            <div className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,3vw,2.25rem)] text-card-foreground">
              <div className="flex size-11 items-center justify-center rounded-[0.75rem] bg-accent text-accent-foreground">
                <Mail aria-hidden="true" className="size-5" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-[length:var(--text-label)] text-muted-foreground">Email</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-1 inline-flex items-center gap-1.5 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground [overflow-wrap:anywhere] transition-opacity duration-300 hover:opacity-70"
                >
                  <span>{CONTACT_EMAIL}</span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.5} />
                </a>
                <p className="mt-2 text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                  Best way to reach me directly for fast answers or project details.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a href={`mailto:${CONTACT_EMAIL}`} className="btn-primary">
                  Email Now
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[3rem] cursor-pointer items-center gap-2 rounded-[var(--radius-button)] bg-background px-5 text-[length:var(--text-body)] text-foreground transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
                >
                  {copied ? <Check aria-hidden="true" className="size-4" strokeWidth={2} /> : <Copy aria-hidden="true" className="size-4" strokeWidth={1.75} />}
                  <span>{copied ? "Copied!" : "Copy email"}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-deep p-[clamp(1.5rem,3vw,2.25rem)] text-deep-foreground">
              <div className="flex items-center gap-2.5 text-deep-foreground/80">
                <Clock aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
                <p className="text-[length:var(--text-label)]">Monday to Saturday · 9 AM – 7 PM ET</p>
              </div>
              <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.2] tracking-[var(--heading-tracking)] text-deep-foreground">
                Prefer to jump on a quick call?
              </h2>
              <p className="text-[length:var(--text-body)] leading-[1.55] text-deep-foreground/75">
                Pick a time that works for you and we&apos;ll hop on a 10 to 15 minute Google Meet to walk through your website preview or service question.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => openBooking("website-preview")}
                  className="btn-primary btn-lime"
                >
                  Book a Free Preview
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0.22)}
            className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground"
          >
            <form
              onSubmit={form.onSubmit}
              className="flex flex-1 flex-col gap-[clamp(1.25rem,2.4vw,1.75rem)] rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1.25rem,3vw,2.25rem)] py-[clamp(1.5rem,3vw,2.25rem)] text-card-foreground"
            >
              {form.honeypot}
              <input type="hidden" name="_subject" value="New quick message from Contact page" />

              <div>
                <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.2] tracking-[var(--heading-tracking)]">
                  Send a quick message
                </h2>
                <p className="mt-1.5 text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                  Goes straight to my inbox. No long form required.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.4vw,1.75rem)] sm:grid-cols-2">
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor={`${uid}-name`} className={labelClass}>
                    Your name
                  </label>
                  <input
                    id={`${uid}-name`}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    disabled={form.sent}
                    className={fieldClass}
                  />
                </div>

                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor={`${uid}-email`} className={labelClass}>
                    Email
                  </label>
                  <input
                    id={`${uid}-email`}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    disabled={form.sent}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor={`${uid}-phone`} className={labelClass}>
                    Phone number
                  </label>
                  <span className="shrink-0 text-[length:var(--text-small)] text-muted-foreground">Optional</span>
                </div>
                <input
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  disabled={form.sent}
                  className={fieldClass}
                />
              </div>

              <div className="flex min-w-0 flex-col gap-1.5">
                <label htmlFor={`${uid}-message`} className={labelClass}>
                  How can I help?
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me what you're looking for and I'll get right back to you."
                  disabled={form.sent}
                  className={`${fieldClass} resize-none leading-[1.5]`}
                />
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-1">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="btn-primary w-full disabled:cursor-default disabled:opacity-60"
                >
                  {form.sending ? "Sending message..." : "Send Message"}
                </button>

                <AnimatePresence>
                  {form.sent && (
                    <motion.p
                      role="status"
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={spring()}
                      className="rounded-[var(--radius-image)] bg-muted px-4 py-3 text-center text-[length:var(--text-body)] leading-[1.5] text-foreground [overflow-wrap:anywhere]"
                    >
                      Got it! I&apos;ll get back to you quickly. Need anything urgent? Email{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="underline decoration-foreground/30 underline-offset-4">
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </motion.p>
                  )}
                  {form.failed && (
                    <motion.p
                      role="alert"
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={spring()}
                      className="rounded-[var(--radius-image)] bg-muted px-4 py-3 text-center text-[length:var(--text-small)] leading-[1.5] text-destructive [overflow-wrap:anywhere]"
                    >
                      {form.error || "Your message could not be sent. Please try again."} You can email me directly at{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
