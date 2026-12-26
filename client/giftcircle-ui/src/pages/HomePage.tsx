import { useRef } from "react";
import { useReducedMotion, useScroll } from "framer-motion";
import { Navbar } from "../components/layout/Navbar";
import { HowItWorksSection } from "../components/sections/HowItWorksSection";
import { GiftScene } from "../components/three/GiftScene";
import { Container } from "../components/ui/Container";
import { PrimaryButton } from "../components/ui/PrimaryButton";
import { SecondaryButton } from "../components/ui/SecondaryButton";

export function HomePage() {
  const howItWorksRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: howItWorksRef,
    offset: ["start end", "start start"],
  });
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-midnight-purple"
      />
      <GiftScene
        className="pointer-events-none !fixed !inset-0 !z-[1] !h-auto !min-h-0"
        horizontalFraming={0.18}
        mobileFov={54}
        reducedMotion={shouldReduceMotion ?? false}
        scrollProgress={scrollYProgress}
        transparent
      />
      <Navbar />
      <main
        aria-label="GiftCircle homepage"
        className="relative z-10 min-h-screen bg-lavender-glow text-off-white"
      >
        <section className="flex min-h-svh items-center pb-16 pt-28 sm:pb-20 sm:pt-32">
          <Container>
            <div className="grid min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6">
              <div className="min-w-0 max-w-4xl">
                <p className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-lavender uppercase sm:text-sm">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-soft-pink shadow-[0_0_18px_rgba(245,184,208,0.8)]"
                  />
                  Giving is better together
                </p>
                <h1 className="font-heading text-4xl leading-[1.12] font-semibold tracking-[-0.045em] text-off-white sm:text-5xl lg:text-display">
                  Big Gifts. Little Contributions.{" "}
                  <span className="text-soft-pink">
                    Unforgettable Moments.
                  </span>
                </h1>
                <p className="mt-7 max-w-2xl text-base leading-7 text-lavender/85 sm:mt-8 sm:text-lg sm:leading-8">
                  Make extraordinary gifts possible, together. Create a gift
                  campaign, invite your people, and turn small contributions
                  into something unforgettable.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
                  <PrimaryButton className="w-full sm:w-auto" type="button">
                    Start a Gift Circle
                  </PrimaryButton>
                  <SecondaryButton
                    className="w-full border-white/20 bg-white/5 text-off-white hover:border-lavender/50 hover:bg-white/10 sm:w-auto"
                    type="button"
                  >
                    Explore Campaigns
                  </SecondaryButton>
                </div>
                <p className="mt-7 text-sm text-lavender/70 sm:mt-8">
                  Good things happen when we give together.
                </p>
              </div>
              <div
                aria-hidden="true"
                className="h-[min(72svh,48rem)] min-h-[32rem] min-w-0 lg:h-[min(86svh,58rem)] lg:min-h-[36rem] lg:w-[140%] lg:max-w-[47vw] lg:-translate-x-6"
              />
            </div>
          </Container>
        </section>
        <HowItWorksSection sectionRef={howItWorksRef} />
      </main>
    </>
  );
}
