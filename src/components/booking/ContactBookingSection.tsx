import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import BookingForm from "@/components/booking/BookingForm";
import { BOOKING_DESCRIPTION, BOOKING_TITLE } from "@/components/booking/bookingContext";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactBookingSectionProps = {
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

const ContactBookingSection = ({
  title = BOOKING_TITLE,
  description = BOOKING_DESCRIPTION,
  ariaLabel,
  className,
}: ContactBookingSectionProps) => {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[clamp(2rem,6vw,5rem)] gap-y-[clamp(2rem,4vw,3rem)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="@container min-w-0 lg:sticky lg:top-28 lg:self-start">
          <MakroTitle
            text={title}
            className="max-w-[14ch] text-[length:min(var(--text-h1)*1.1,11cqw)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={spring(0.1)}
            className="mt-5 max-w-[30rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
          >
            {description}
          </motion.p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 72 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={spring(0.12)}
          className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground"
        >
          <BookingForm />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactBookingSection;
