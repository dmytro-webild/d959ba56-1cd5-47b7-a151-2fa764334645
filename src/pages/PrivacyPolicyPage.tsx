import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { CONTACT_EMAIL } from "@/components/chat/agencyKnowledge";

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 0.9, delay });

export default function PrivacyPolicyPage() {
  const reduce = useReducedMotion();

  return (
    <div
      id="privacy-policy"
      data-webild-section="PrivacyPolicyPage"
      data-section="privacy-policy"
      className="relative bg-background pb-[var(--section-space)] pt-[clamp(7rem,10vw,9.5rem)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)] max-w-[48rem]">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(0)}
          className="w-fit rounded-full bg-card px-4 py-1 text-[length:var(--text-label)] leading-[1.5] text-card-foreground"
        >
          Legal
        </motion.p>

        <MakroTitle
          tag="h1"
          immediate
          text="Privacy Policy"
          className="mt-5 text-[length:var(--text-display)] leading-[1.1] tracking-[var(--heading-tracking)]"
        />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(0.14)}
          className="mt-[clamp(2rem,4vw,3rem)] rounded-[var(--radius-card)] bg-card p-[clamp(1.75rem,4vw,3rem)] text-card-foreground"
        >
          <p className="text-pretty text-[length:var(--text-body-lg)] leading-[1.7] text-card-foreground">
            We collect what you enter in our form: your name, business, contact details and project info. We use it only to contact you about your preview and your website. We don&apos;t sell it. To have it deleted, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline decoration-foreground/30 underline-offset-4 transition-colors duration-300 hover:text-muted-foreground hover:decoration-current"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
            <Link to="/" className="btn-secondary">
              Back to Home
            </Link>
            <Link to="/contact" className="btn-primary">
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
