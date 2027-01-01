import { useId, useState, type ChangeEvent } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSiteForm } from "@/components/kit/submitForm";

type BookingFields = {
  name?: string;
  businessName?: string;
  phone?: string;
  email?: string;
  workType?: string;
  currentSite?: string;
  preferredDate?: string;
  preferredTime?: string;
  notes?: string;
};

const TIME_SLOTS: string[] = [];
for (let minutes = 9 * 60; minutes <= 19 * 60; minutes += 15) {
  const hour24 = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  TIME_SLOTS.push(`${hour12}:${String(minute).padStart(2, "0")} ${period}`);
}

const getTodayIso = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const isSunday = (value: string) => {
  const parts = value.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return false;
  const [year, month, day] = parts;
  return new Date(year, month - 1, day).getDay() === 0;
};

const spring = { type: "spring" as const, bounce: 0.2, duration: 0.8 };

const fieldClass =
  "w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60";

const labelClass = "text-[length:var(--text-body)] leading-[1.5] text-card-foreground [overflow-wrap:anywhere]";

const BookingForm = () => {
  const uid = useId();
  const reduce = useReducedMotion();
  const [businessName, setBusinessName] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const [dateError, setDateError] = useState("");
  const todayIso = getTodayIso();

  const form = useSiteForm<BookingFields>((fields) => {
    setSubmittedName((fields.name ?? "").trim() || "there");
  });

  const subject = businessName.trim() ? `New preview request: ${businessName.trim()}` : "New preview request";

  const handleDateChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value;
    if (value && isSunday(value)) {
      const message = "Sundays aren't available. Please pick a date Monday through Saturday.";
      event.currentTarget.setCustomValidity(message);
      setDateError(message);
    } else {
      event.currentTarget.setCustomValidity("");
      setDateError("");
    }
  };

  return (
    <form
      onSubmit={form.onSubmit}
      className="flex flex-1 flex-col gap-[clamp(1.25rem,2.2vw,1.75rem)] rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1rem,3vw,2.25rem)] py-[clamp(1.5rem,3vw,2.25rem)] text-card-foreground"
    >
      {form.honeypot}
      <input type="hidden" name="_subject" value={subject} />

      <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.2vw,1.75rem)] sm:grid-cols-2">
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
            placeholder="Your full name"
            disabled={form.sent}
            className={fieldClass}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${uid}-business`} className={labelClass}>
            Business name
          </label>
          <input
            id={`${uid}-business`}
            name="businessName"
            type="text"
            required
            autoComplete="organization"
            value={businessName}
            onChange={(event) => setBusinessName(event.currentTarget.value)}
            placeholder="Your business name"
            disabled={form.sent}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.2vw,1.75rem)] sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${uid}-phone`} className={labelClass}>
            Phone number
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(555) 123-4567"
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
            placeholder="you@example.com"
            aria-describedby={`${uid}-email-hint`}
            disabled={form.sent}
            className={fieldClass}
          />
          <p id={`${uid}-email-hint`} className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">
            I&apos;ll send the Google Meet link here
          </p>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor={`${uid}-work`} className={labelClass}>
          What kind of work do you do?
        </label>
        <input
          id={`${uid}-work`}
          name="workType"
          type="text"
          required
          placeholder="Roofing, plumbing, landscaping, etc."
          disabled={form.sent}
          className={fieldClass}
        />
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <label htmlFor={`${uid}-site`} className={labelClass}>
            Current website or Facebook page
          </label>
          <span className="shrink-0 text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">Optional</span>
        </div>
        <input
          id={`${uid}-site`}
          name="currentSite"
          type="text"
          placeholder="yourbusiness.com or facebook.com/yourpage"
          disabled={form.sent}
          className={fieldClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.2vw,1.75rem)] sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${uid}-date`} className={labelClass}>
            Preferred date
          </label>
          <input
            id={`${uid}-date`}
            name="preferredDate"
            type="date"
            required
            min={todayIso}
            onChange={handleDateChange}
            aria-invalid={dateError ? true : undefined}
            aria-describedby={dateError ? `${uid}-date-error` : `${uid}-date-hint`}
            disabled={form.sent}
            className={`${fieldClass} [color-scheme:light]`}
          />
          {dateError ? (
            <p id={`${uid}-date-error`} role="alert" className="text-[length:var(--text-small)] leading-[1.4] text-destructive">
              {dateError}
            </p>
          ) : (
            <p id={`${uid}-date-hint`} className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">
              Monday to Saturday
            </p>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor={`${uid}-time`} className={labelClass}>
              Preferred time
            </label>
            <span className="shrink-0 text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">Eastern Time</span>
          </div>
          <div className="relative">
            <select
              id={`${uid}-time`}
              name="preferredTime"
              required
              defaultValue=""
              disabled={form.sent}
              className={`${fieldClass} cursor-pointer appearance-none pr-8 invalid:text-muted-foreground`}
            >
              <option value="" disabled>
                Select a time
              </option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={`${slot} ET`} className="bg-card text-foreground">
                  {slot}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.5}
              className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-[65%] text-muted-foreground"
            />
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <label htmlFor={`${uid}-notes`} className={labelClass}>
            Anything you&apos;d like to see?
          </label>
          <span className="shrink-0 text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">Optional</span>
        </div>
        <textarea
          id={`${uid}-notes`}
          name="notes"
          rows={3}
          placeholder="Any ideas, pages, or goals for your website."
          disabled={form.sent}
          className={`${fieldClass} resize-none leading-[1.5]`}
        />
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-1">
        <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
          By sending this, you agree I can call, text or email you about your preview.
        </p>

        <button
          type="submit"
          disabled={form.sent || form.sending}
          aria-live="polite"
          className="btn-primary w-full disabled:cursor-default disabled:opacity-60"
        >
          {form.sending ? "Sending request..." : "Request My Time"}
        </button>

        <AnimatePresence>
          {form.sent && (
            <motion.p
              role="status"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={spring}
              className="rounded-[var(--radius-image)] bg-muted px-4 py-3 text-center text-[length:var(--text-body)] leading-[1.5] text-foreground [overflow-wrap:anywhere]"
            >
              Got it, {submittedName}. I&apos;ll confirm your time and send the Google Meet link soon. Questions? Email{" "}
              <a
                href="mailto:colinsoesbe@gmail.com"
                className="underline decoration-foreground/30 underline-offset-4 transition-colors duration-300 hover:text-muted-foreground hover:decoration-current"
              >
                colinsoesbe@gmail.com
              </a>
              .
            </motion.p>
          )}
          {form.failed && (
            <motion.p
              role="alert"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={spring}
              className="rounded-[var(--radius-image)] bg-muted px-4 py-3 text-center text-[length:var(--text-small)] leading-[1.5] text-destructive [overflow-wrap:anywhere]"
            >
              {form.error || "Your request could not be sent. Please try again."} You can also email{" "}
              <a href="mailto:colinsoesbe@gmail.com" className="underline underline-offset-2">
                colinsoesbe@gmail.com
              </a>
              .
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
};

export default BookingForm;
