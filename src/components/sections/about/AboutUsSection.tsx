import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Globe, MessageSquare, Send, UserCheck } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Icon, { type IconName } from "@/components/kit/Icon";
import MakroTitle from "@/components/kit/MakroTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type PillarItem = {
  icon?: IconName;
  title: string;
  description?: string;
};

type AboutUsSectionProps = {
  tag?: string;
  title: string;
  highlight?: string;
  titleTag?: "h1" | "h2";
  immediate?: boolean;
  lead: string;
  paragraphs: string[];
  pillars?: PillarItem[];
  surface?: "card" | "background";
  primaryCta?: { text: string; href: string; onClick?: () => void };
  secondaryCta?: { text: string; href: string; onClick?: () => void };
  ariaLabel?: string;
  className?: string;
};

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 0.95, delay });

const DIRECT_POINTS = [
  {
    icon: UserCheck,
    title: "First call to launch and after",
    description: "You work directly with Colin the whole way through.",
  },
  {
    icon: MessageSquare,
    title: "No call centers or tech talk",
    description: "Straight answers and no getting passed around.",
  },
  {
    icon: Send,
    title: "Easy updates anytime",
    description: "Need something changed? Just send a message.",
  },
];

const AboutUsSection = ({
  tag = "About Us",
  title,
  highlight,
  titleTag = "h2",
  immediate = false,
  lead,
  paragraphs,
  pillars = [],
  surface = "background",
  primaryCta,
  secondaryCta,
  ariaLabel,
  className,
}: AboutUsSectionProps) => {
  const reduce = useReducedMotion();
  const cardSurface = surface === "card" ? "bg-background text-foreground" : "bg-card text-card-foreground";
  const pillSurface = surface === "card" ? "bg-background text-foreground" : "bg-card text-card-foreground";

  const motionProps = (y: number, delay: number) =>
    immediate
      ? {
          initial: reduce ? false : { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: spring(delay),
        }
      : {
          initial: reduce ? false : { opacity: 0, y },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "0px 0px -8% 0px" },
          transition: spring(delay),
        };

  return (
    <section
      aria-label={ariaLabel ?? "About Us"}
      className={cn(
        "relative bg-background py-[var(--section-space)] text-foreground",
        className,
      )}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          {tag && (
            <motion.p
              {...motionProps(20, 0)}
              className={cn(
                "w-fit rounded-full px-4 py-1 text-[length:var(--text-label)] leading-[1.5] whitespace-nowrap",
                pillSurface,
              )}
            >
              {tag}
            </motion.p>
          )}
          <MakroTitle
            tag={titleTag}
            immediate={immediate}
            text={title}
            highlight={highlight}
            className={cn(
              "mt-5 max-w-[16ch] text-balance tracking-[var(--heading-tracking)]",
              titleTag === "h1"
                ? "text-[length:var(--text-display)] leading-[1.1]"
                : "text-[length:var(--text-h3)] leading-[1.2]",
            )}
          />
        </div>

        <div className="mt-[clamp(2.5rem,5vw,3.75rem)] grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <motion.div
            {...motionProps(40, 0.1)}
            className={cn(
              "flex min-w-0 flex-col justify-between rounded-[var(--radius-card)] p-[clamp(1.75rem,3.5vw,3rem)]",
              cardSurface,
            )}
          >
            <div>
              <p className="text-[length:var(--text-label)] leading-[1.5] text-muted-foreground">
                Our Story
              </p>
              <p className="mt-4 max-w-[54ch] text-pretty text-[length:var(--text-body-lg)] font-medium leading-[1.6] text-foreground">
                {lead}
              </p>
              <div className="mt-5 space-y-5 text-pretty text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground">
                {paragraphs.map((paragraph, index) => (
                  <p key={`${index}-${paragraph.slice(0, 18)}`} className="max-w-[54ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {(primaryCta || secondaryCta) && (
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                {primaryCta && (
                  primaryCta.onClick ? (
                    <button type="button" onClick={primaryCta.onClick} className="btn-primary">
                      {primaryCta.text}
                    </button>
                  ) : primaryCta.href.startsWith("/") ? (
                    <Link to={primaryCta.href} className="btn-primary">
                      {primaryCta.text}
                    </Link>
                  ) : (
                    <a href={primaryCta.href} className="btn-primary">
                      {primaryCta.text}
                    </a>
                  )
                )}
                {secondaryCta && (
                  secondaryCta.onClick ? (
                    <button
                      type="button"
                      onClick={secondaryCta.onClick}
                      className={cn("btn-secondary", surface === "card" && "btn-nav")}
                    >
                      {secondaryCta.text}
                    </button>
                  ) : secondaryCta.href.startsWith("/") ? (
                    <Link
                      to={secondaryCta.href}
                      className={cn("btn-secondary", surface === "card" && "btn-nav")}
                    >
                      {secondaryCta.text}
                    </Link>
                  ) : (
                    <a
                      href={secondaryCta.href}
                      className={cn("btn-secondary", surface === "card" && "btn-nav")}
                    >
                      {secondaryCta.text}
                    </a>
                  )
                )}
              </div>
            )}
          </motion.div>

          <motion.aside
            {...motionProps(48, 0.18)}
            className="flex min-w-0 flex-col justify-between rounded-[var(--radius-card)] bg-deep p-[clamp(1.75rem,3vw,2.5rem)] text-deep-foreground"
          >
            <div>
              <div className="flex size-11 items-center justify-center rounded-[0.75rem] bg-accent text-accent-foreground">
                <MessageSquare aria-hidden="true" className="size-5" strokeWidth={1.75} />
              </div>
              <p className="mt-5 text-[length:var(--text-label)] leading-[1.5] text-deep-foreground/65">
                How We Work
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.2] tracking-[var(--heading-tracking)] text-deep-foreground">
                Direct with Colin, start to finish.
              </h3>

              <ul className="mt-7 space-y-5">
                {DIRECT_POINTS.map(({ icon: PointIcon, title: pointTitle, description }) => (
                  <li key={pointTitle} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[0.625rem] bg-deep-foreground/10 text-accent">
                      <PointIcon aria-hidden="true" className="size-4" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[length:var(--text-body)] font-medium leading-[1.4] text-deep-foreground [overflow-wrap:anywhere]">
                        {pointTitle}
                      </p>
                      <p className="mt-0.5 text-[length:var(--text-small)] leading-[1.5] text-deep-foreground/70 [overflow-wrap:anywhere]">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center gap-2.5 border-t border-deep-foreground/15 pt-5 text-[length:var(--text-small)] leading-[1.5] text-deep-foreground/75">
              <Globe aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={1.75} />
              <span>Working with businesses everywhere</span>
            </div>
          </motion.aside>
        </div>

        {pillars.length > 0 && (
          <motion.div
            {...motionProps(32, 0.2)}
            className="mt-[clamp(2.5rem,4.5vw,3.5rem)] border-t border-border pt-[clamp(2rem,3.5vw,2.75rem)]"
          >
            <ul
              className={cn(
                "grid gap-x-[var(--gap)] gap-y-8",
                pillars.length > 1 && "sm:grid-cols-2",
                pillars.length >= 3 && "lg:grid-cols-3",
              )}
            >
              {pillars.map((item, index) => (
                <motion.li
                  key={`${item.title}-${index}`}
                  {...motionProps(28, 0.08 * (index % 3))}
                  className="flex min-w-0 items-start gap-4"
                >
                  {item.icon && (
                    <span
                      className={cn(
                        "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-[0.75rem] text-foreground",
                        pillSurface,
                      )}
                    >
                      <Icon name={item.icon} aria-hidden="true" className="size-5" strokeWidth={1.5} />
                    </span>
                  )}
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="text-[length:var(--text-body-lg)] leading-[1.4] tracking-[-0.01em] [overflow-wrap:anywhere]">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]">
                        {item.description}
                      </p>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default AboutUsSection;
