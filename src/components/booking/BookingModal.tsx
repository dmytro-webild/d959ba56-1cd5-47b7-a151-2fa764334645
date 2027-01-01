import { useCallback, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import BookingForm from "@/components/booking/BookingForm";
import { BookingModalContext } from "@/components/booking/bookingContext";
import { DEFAULT_SERVICE_ID, getServiceConfig, type ServiceId } from "@/components/booking/services";

const panelTransition = { type: "spring" as const, bounce: 0.16, duration: 0.55 };

export const BookingModalProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceId>(DEFAULT_SERVICE_ID);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();
  const reduce = useReducedMotion();

  const openBooking = useCallback((service?: ServiceId) => {
    if (service) setSelectedService(service);
    setOpen(true);
  }, []);
  const closeBooking = useCallback(() => setOpen(false), []);

  useMenuDialog(open, panelRef, closeBooking, true);

  const value = useMemo(
    () => ({ selectedService, setSelectedService, openBooking, closeBooking }),
    [selectedService, openBooking, closeBooking],
  );

  const activeConfig = getServiceConfig(selectedService);

  return (
    <BookingModalContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            key="booking-backdrop"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeBooking();
            }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[color-mix(in_srgb,var(--deep)_58%,transparent)] p-[var(--panel-inset)] backdrop-blur-sm sm:p-6"
          >
            <motion.div
              key="booking-panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descId}
              data-lenis-prevent
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
              transition={reduce ? { duration: 0 } : panelTransition}
              className="flex max-h-[calc(100svh-1.5rem)] w-full max-w-[44rem] flex-col overflow-hidden rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_40%,transparent)] sm:max-h-[calc(100svh-3rem)]"
            >
              <div className="flex items-start justify-between gap-4 px-[clamp(1rem,3vw,2.25rem)] pb-[clamp(1rem,2vw,1.5rem)] pt-[clamp(1rem,2.4vw,1.75rem)]">
                <div className="min-w-0">
                  <h2
                    id={titleId}
                    className="text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-[var(--heading-weight)] leading-[1.15] tracking-[var(--heading-tracking)] text-deep-foreground"
                  >
                    {activeConfig.heading}
                  </h2>
                  <p id={descId} className="mt-2 max-w-[34rem] text-[length:var(--text-body)] leading-[1.5] text-deep-foreground/75">
                    {activeConfig.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeBooking}
                  aria-label="Close booking form"
                  className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[0.75rem] bg-deep-foreground/10 text-deep-foreground transition-colors duration-300 hover:bg-deep-foreground/20"
                >
                  <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-[calc(var(--radius-card)-0.5rem)]">
                <BookingForm />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingModalContext.Provider>
  );
};
