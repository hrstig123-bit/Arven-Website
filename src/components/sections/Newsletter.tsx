"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type FormEvent } from "react";

import { ArrowIcon } from "@/components/ui/Button";
import { Reveal, SplitText } from "@/components/ui/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { Wordmark } from "@/components/ui/Wordmark";
import { EASE } from "@/lib/motion";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "invalid" | "done";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const inputId = useId();
  const messageId = useId();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus("invalid");
      return;
    }
    // Prototype only: no mailing-list provider is connected yet, so the
    // address is not sent or stored anywhere. Wire a provider in here.
    setStatus("done");
  };

  return (
    <SectionShell
      id="newsletter"
      tone="leather"
      bridge="from-dark"
      className="isolate overflow-hidden"
    >
      {/* Oversized ghost wordmark as texture behind the form. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-[0.36em] -z-10 select-none whitespace-nowrap text-center text-[clamp(5rem,20vw,22rem)] text-ivory/[0.05]"
      >
        <Wordmark className="tracking-[0.08em] [margin-right:-0.08em] sm:tracking-[0.12em] sm:[margin-right:-0.12em]" />
      </div>

      <div className="container-page relative z-[1] grid gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-40">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow text-champagne">The list</p>
          </Reveal>
          <h2 className="type-display-md mt-6 lg:text-[clamp(2.75rem,5.6vw,5.35rem)]">
            <SplitText text="Be the first" />{" "}
            <SplitText text="to know." delay={0.15} className="italic" />
          </h2>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:pt-4">
          <Reveal delay={0.1}>
            <p className="type-body max-w-md text-ivory/80">
              Collection 01 is still taking shape. This signup preview is not
              connected to a mailing list yet — you can try the form, but your
              address will not be stored. When the list opens, occasional
              letters only.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <p className="font-serif text-3xl italic">Thank you.</p>
                  <p className="type-body mt-3 max-w-md text-[0.9375rem] text-ivory/75">
                    This preview is not yet connected to a mailing list, so
                    your address has not been stored.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <label htmlFor={inputId} className="eyebrow text-ivory/70">
                    Email address
                  </label>
                  <div className="mt-2 flex items-center gap-4 border-b border-ivory/40 transition-colors duration-500 focus-within:border-ivory">
                    <input
                      id={inputId}
                      type="email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (status === "invalid") setStatus("idle");
                      }}
                      aria-invalid={status === "invalid"}
                      aria-describedby={messageId}
                      className="min-w-0 flex-1 bg-transparent py-4 font-serif text-2xl text-ivory outline-none placeholder:text-ivory/35"
                    />
                    <button
                      type="submit"
                      className="eyebrow group/submit flex shrink-0 items-center gap-3 py-4"
                    >
                      Preview
                      <ArrowIcon className="transition-transform duration-700 ease-luxe group-hover/submit:translate-x-1.5" />
                    </button>
                  </div>
                  <p
                    id={messageId}
                    role={status === "invalid" ? "alert" : undefined}
                    className="type-caption mt-4 min-h-6 text-ivory/65"
                  >
                    {status === "invalid"
                      ? "Please enter a valid email address."
                      : "Preview only — nothing is sent or stored yet."}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
