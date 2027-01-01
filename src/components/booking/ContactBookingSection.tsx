import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import BookingForm from "@/components/booking/BookingForm";
import { useBookingModal } from "@/components/booking/bookingContext";
import { getServiceConfig } from "@/components/booking/services";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactBookingSectionProps = {
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

const ContactBookingSection = ({
  title,
  description,
  ariaLabel,
  className,
}: ContactBookingSectionProps) => {
  const reduce = useReducedMotion();
  const { selectedService } = useBookingModal();
  const activeService = getServiceConfig(selectedService);
  const resolvedTitle = title ?? activeService.heading;
  const resolvedDescription = description ?? activeService.description;

  return (
    <section aria-label={ariaLabel ?? resolvedTitle} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[clamp(2rem,6vw,5rem)] gap-y-[clamp(2rem,4vw,3rem)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="@container min-w-0 lg:sticky lg:top-28 lg:self-start">
          <MakroTitle
            key={resolvedTitle}
            text={resolvedTitle}
            immediate
            className="max-w-[14ch] text-[length:min(var(--text-h1)*1.1,11cqw)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          <motion.p
            key={resolvedDescription}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(0.05)}
            className="mt-5 max-w-[30rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
          >
            {resolvedDescription}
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
