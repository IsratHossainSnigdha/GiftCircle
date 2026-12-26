import type { RefObject } from "react";
import { Gift, Sparkles, UsersRound } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Container } from "../ui/Container";

const steps = [
  {
    number: "01",
    title: "Create a Gift Circle",
    description:
      "Start a shared gift circle for a birthday, wedding, graduation, or another meaningful occasion.",
    Icon: Gift,
    accent: "#F5B8D0",
  },
  {
    number: "02",
    title: "Invite Your People",
    description:
      "Invite friends, family, and colleagues with one link. Everyone can join and contribute.",
    Icon: UsersRound,
    accent: "#B9A5FF",
  },
  {
    number: "03",
    title: "Make It Happen Together",
    description:
      "Watch contributions come together to make a meaningful gift possible.",
    Icon: Sparkles,
    accent: "#D9C7FF",
  },
];

export interface HowItWorksSectionProps {
  sectionRef?: RefObject<HTMLElement | null>;
}

export function HowItWorksSection({
  sectionRef,
}: HowItWorksSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const sectionVariants: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: shouldReduceMotion ? 0 : 0.04,
        staggerChildren: shouldReduceMotion ? 0 : 0.14,
      },
    },
  };

  const stepVariants: Variants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative isolate overflow-hidden bg-transparent py-24 sm:py-28 lg:py-20"
      initial={shouldReduceMotion ? false : "hidden"}
      variants={sectionVariants}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 16% 42%, rgba(117,85,232,0.15), transparent 36%), radial-gradient(ellipse at 85% 82%, rgba(245,184,208,0.08), transparent 32%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[28rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "rgba(185, 165, 255, 0.055)" }}
      />

      <Container>
        <div className="grid items-stretch gap-10 sm:gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div
            id="how-it-works-scene-area"
            aria-hidden="true"
            className="relative order-1 h-[min(42svh,24rem)] min-h-[18rem] w-full lg:order-none lg:h-full lg:min-h-[46rem]"
          />

          <div className="order-2 flex min-w-0 flex-col justify-center lg:order-none">
            <div className="text-center lg:text-left">
              <p className="mb-5 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.2em] text-lavender uppercase sm:text-xs">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-soft-pink shadow-[0_0_16px_rgba(245,184,208,0.8)]"
                />
                Simple <span className="text-white/25">/</span> Social{" "}
                <span className="text-white/25">/</span> Special
              </p>
              <h2
                id="how-it-works-heading"
                className="max-w-[15ch] font-heading text-[2.15rem] leading-[1.06] font-semibold tracking-[-0.055em] text-off-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.02]"
              >
                Great Gifts Start With{" "}
                <span className="bg-gradient-to-r from-soft-pink via-[#DCCBFF] to-lavender bg-clip-text text-transparent">
                  Togetherness.
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-[34rem] text-sm leading-6 text-lavender/75 sm:mt-6 sm:text-base sm:leading-7 lg:mx-0">
                Bringing people together to create unforgettable moments has
                never been easier.
              </p>
            </div>

            <motion.ol
              className="relative mt-8 space-y-3 before:absolute before:top-12 before:bottom-12 before:left-6 before:w-px before:bg-gradient-to-b before:from-soft-pink/45 before:via-lavender/35 before:to-primary-purple/10 sm:mt-9 sm:space-y-3.5"
              variants={sectionVariants}
            >
              {steps.map(({ number, title, description, Icon, accent }) => (
                <motion.li
                  key={number}
                  className="group relative isolate flex min-w-0 items-start gap-4 overflow-hidden rounded-2xl border border-white/[0.075] bg-white/[0.025] px-4 py-4 shadow-[0_14px_40px_rgba(3,1,13,0.12)] backdrop-blur-lg transition-colors duration-300 hover:border-lavender/20 hover:bg-white/[0.045] sm:gap-5 sm:px-5 sm:py-[1.15rem]"
                  variants={stepVariants}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          x: 4,
                          transition: { duration: 0.2, ease: "easeOut" },
                        }
                  }
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-1 -top-5 select-none font-heading text-[5.5rem] leading-none font-semibold tracking-[-0.09em] text-white/[0.035] transition-colors duration-300 group-hover:text-lavender/[0.07]"
                  >
                    {number}
                  </span>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-16 -z-10 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                    style={{ background: accent }}
                  />
                  <div
                    className="relative z-10 mt-0.5 grid size-12 shrink-0 place-items-center rounded-[1.1rem] border border-white/10 bg-[#211833]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-lavender/25 group-hover:bg-[#291E3D] sm:size-[3.25rem]"
                    style={{ color: accent }}
                  >
                    <Icon
                        aria-hidden="true"
                        className="size-[1.3rem] sm:size-6"
                        strokeWidth={1.55}
                    />
                  </div>
                  <div className="relative z-10 min-w-0 flex-1 py-0.5">
                    <span className="text-[9px] font-semibold tracking-[0.2em] text-lavender/65 uppercase sm:text-[10px]">
                        Step {number}
                    </span>
                    <h3 className="mt-1 font-heading text-base leading-snug font-semibold tracking-[-0.025em] text-off-white sm:text-lg">
                        {title}
                    </h3>
                    <p className="mt-1.5 max-w-[32rem] text-xs leading-[1.65] text-lavender/70 sm:text-sm sm:leading-6">
                        {description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </div>
      </Container>
    </motion.section>
  );
}
