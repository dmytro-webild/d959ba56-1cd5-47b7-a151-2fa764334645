import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { useBookingModal } from "@/components/booking/bookingContext";

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 0.9, delay });

export default function AboutPage() {
  const reduce = useReducedMotion();
  const { openBooking } = useBookingModal();

  return (
    <div
      id="about-us"
      data-webild-section="AboutPage"
      data-section="about-us"
      className="relative bg-background pb-[var(--section-space)] pt-[clamp(7rem,10vw,9.5rem)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)] max-w-[48rem]">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(0)}
          className="w-fit rounded-full bg-card px-4 py-1 text-[length:var(--text-label)] leading-[1.5] text-card-foreground"
        >
          About
        </motion.p>

        <MakroTitle
          tag="h1"
          immediate
          text="About Us"
          className="mt-5 text-[length:var(--text-display)] leading-[1.1] tracking-[var(--heading-tracking)]"
        />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(0.14)}
          className="mt-[clamp(2rem,4vw,3rem)] rounded-[var(--radius-card)] bg-card p-[clamp(1.75rem,4vw,3rem)] text-card-foreground"
        >
          <div className="space-y-6 text-pretty text-[length:var(--text-body-lg)] leading-[1.7] text-card-foreground">
            <p>
              Soesbe Design is a web design company run by Colin Soesbe. We work with businesses everywhere.
            </p>
            <p>
              We kept seeing the same thing: businesses with great work and great reviews, but no website to show for it. So that&apos;s what we do. We build clean, custom websites that show people your work and make it easy to contact you.
            </p>
            <p>
              You work directly with Colin from the first call to launch and after. No call centers, no tech talk and no getting passed around. Need something changed? Just send a message.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
            <Link to="/" className="btn-secondary">
              Back to Home
            </Link>
            <button
              type="button"
              onClick={() => openBooking("website-preview")}
              className="btn-primary"
            >
              Book a Free Preview
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
