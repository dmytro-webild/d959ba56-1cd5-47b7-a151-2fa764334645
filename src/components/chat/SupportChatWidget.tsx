import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { MessageSquare, Send, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useBookingModal } from "@/components/booking/bookingContext";
import { CONTACT_EMAIL, QUICK_QUESTIONS, getInstantReply, type ChatAction } from "@/components/chat/agencyKnowledge";

type Message = {
  id: string;
  role: "bot" | "user";
  text: string;
  actions?: ChatAction[];
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome",
    role: "bot",
    text: "Hi! I'm the instant assistant for soesbe design. Ask me about custom website pricing, what's included, other services, or booking a free preview.",
  },
];

const spring = { type: "spring" as const, bounce: 0.16, duration: 0.45 };

const SupportChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timeoutRef = useRef<number | null>(null);
  const nextIdRef = useRef(1);
  const panelId = useId();
  const titleId = useId();
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const { openBooking } = useBookingModal();

  const makeId = (prefix: "user" | "bot") => {
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    return `${prefix}-${id}`;
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const frame = requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    return () => {
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(frame);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const ask = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const userMsg: Message = { id: makeId("user"), role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    const delay = reduce ? 0 : 280;
    timeoutRef.current = window.setTimeout(() => {
      const { reply, actions } = getInstantReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: makeId("bot"),
          role: "bot",
          text: reply,
          actions,
        },
      ]);
      setTyping(false);
    }, delay);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    ask(input);
  };

  const handleAction = (action: Exclude<ChatAction, { type: "email" }>) => {
    if (action.type === "book") {
      setOpen(false);
      openBooking(action.service ?? "website-preview");
      return;
    }
    if (action.type === "navigate") {
      setOpen(false);
      if (action.to.startsWith("/#")) {
        const hash = action.to.slice(1);
        navigate("/");
        window.setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
        }, 80);
      } else {
        navigate(action.to);
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[80] flex flex-col items-end sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            key="chat-panel"
            id={panelId}
            role="dialog"
            aria-labelledby={titleId}
            initial={reduce ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
            transition={reduce ? { duration: 0 } : spring}
            className="mb-3 flex h-[min(32rem,calc(100svh-6rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[var(--radius-card)] bg-card text-card-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_40%,transparent)] ring-1 ring-border"
          >
            <div className="flex items-center justify-between gap-3 bg-deep px-5 py-4 text-deep-foreground">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
                  <h2
                    id={titleId}
                    className="truncate font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-tight tracking-[var(--heading-tracking)] text-deep-foreground"
                  >
                    soesbe assistant
                  </h2>
                </div>
                <p className="mt-0.5 text-[length:var(--text-small)] leading-tight text-deep-foreground/70">
                  Instant answers · Direct to our team
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[0.625rem] bg-deep-foreground/10 text-deep-foreground transition-colors duration-200 hover:bg-deep-foreground/20"
              >
                <X aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </button>
            </div>

            <div
              ref={listRef}
              data-lenis-prevent
              className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-muted/50 p-4"
            >
              {messages.map((message) => (
                <div key={message.id} className={`flex flex-col ${message.role === "user" ? "items-end" : "items-start"}`}>
                  <div
                    className={`max-w-[88%] rounded-[var(--radius-image)] px-3.5 py-2.5 text-[length:var(--text-small)] leading-[1.5] [overflow-wrap:anywhere] ${
                      message.role === "user"
                        ? "bg-deep text-deep-foreground"
                        : "bg-card text-card-foreground ring-1 ring-border"
                    }`}
                  >
                    {message.text}
                  </div>
                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {message.actions.map((action, idx) =>
                        action.type === "email" ? (
                          <a
                            key={`${message.id}-${idx}-${action.label}`}
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="inline-flex cursor-pointer items-center rounded-full bg-accent px-3 py-1 text-[length:0.75rem] font-medium leading-[1.4] text-accent-foreground transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                          >
                            {action.label}
                          </a>
                        ) : (
                          <button
                            key={`${message.id}-${idx}-${action.label}`}
                            type="button"
                            onClick={() => handleAction(action)}
                            className="cursor-pointer rounded-full bg-accent px-3 py-1 text-[length:0.75rem] font-medium leading-[1.4] text-accent-foreground transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                          >
                            {action.label}
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="flex items-start">
                  <div className="flex items-center gap-1 rounded-[var(--radius-image)] bg-card px-3.5 py-3 ring-1 ring-border" aria-label="Replying">
                    <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground" />
                    <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:120ms]" />
                    <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:240ms]" />
                  </div>
                </div>
              )}

              {messages.length === 1 && !typing && (
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {QUICK_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => ask(question)}
                      className="cursor-pointer rounded-full bg-card px-3 py-1.5 text-left text-[length:0.75rem] leading-[1.35] text-foreground ring-1 ring-border transition-colors duration-200 hover:bg-accent hover:text-accent-foreground hover:ring-transparent"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-border bg-card p-3">
              <label htmlFor={`${panelId}-input`} className="sr-only">
                Ask a question
              </label>
              <input
                ref={inputRef}
                id={`${panelId}-input`}
                type="text"
                value={input}
                onChange={(event) => setInput(event.currentTarget.value)}
                placeholder="Ask about pricing, services..."
                className="min-w-0 flex-1 rounded-full bg-background px-4 py-2 text-[length:var(--text-small)] text-foreground outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-ring"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim()}
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-deep text-deep-foreground transition-colors duration-200 hover:bg-accent hover:text-accent-foreground disabled:cursor-default disabled:opacity-40"
              >
                <Send aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close quick support chat" : "Open quick support chat"}
        whileHover={reduce ? undefined : { scale: 1.03 }}
        whileTap={reduce ? undefined : { scale: 0.97 }}
        className="flex cursor-pointer items-center gap-2.5 rounded-full bg-deep py-2 pl-2 pr-4 text-[length:var(--text-small)] font-medium text-deep-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_45%,transparent)] ring-1 ring-deep-foreground/10"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
          {open ? (
            <X aria-hidden="true" className="size-4" strokeWidth={2} />
          ) : (
            <MessageSquare aria-hidden="true" className="size-4" strokeWidth={2} />
          )}
        </span>
        <span>{open ? "Close" : "Ask Us"}</span>
      </motion.button>
    </div>
  );
};

export default SupportChatWidget;
