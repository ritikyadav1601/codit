import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { EnquiryButton } from "@/components/enquiry-button";
import { cn } from "@/lib/utils";
import styles from "./inner-page-hero.module.css";
import SectionTag from "./ui/section-tag";

type InnerPageHeroProps = {
  badge: string;
  title: ReactNode;
  description: string;
  ctaLabel: string;
  accentMode: "course" | "blog" | "about";
  course?: string;
};

export function InnerPageHero({
  badge,
  title,
  description,
  ctaLabel,
  accentMode,
  course,
}: InnerPageHeroProps) {
  const isCourse = accentMode === "course";
  const isBlog = accentMode === "blog";

  return (
    <section className="relative isolate bg-white px-0 py-16 sm:py-20 lg:pb-44 lg:pt-19">
      <div
        aria-hidden="true"
        className={cn(
          styles.glow,
          "pointer-events-none absolute -right-20 -top-20 -z-10 size-63.25 rounded-full bg-[radial-gradient(circle,#DF7A0F,transparent_40%)] blur-3xl",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          styles.glow,
          "pointer-events-none absolute -bottom-64 -left-30 -z-10 size-63.25 rounded-full bg-[#DF7A0F] opacity-40 blur-[174px]",
        )}
      />
      <Container className="relative flex flex-col items-center text-center">
        <div className={cn(styles.content, "flex flex-col items-center")}>
          <SectionTag title={badge}  />
          <h1 className="mt-5 bg-[linear-gradient(115deg,#0b1120_0%,#0b1120_78%,#df7a0f_96%)] bg-clip-text font-heading text-[clamp(2.375rem,5.2vw,4rem)] font-extrabold leading-[1.16] tracking-[-.04em] text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
            {title}
          </h1>
          <p className="mt-5 max-w-137.5 text-[15px] leading-6 text-black/70 sm:text-base">
            {description}
          </p>
          <EnquiryButton
            course={course}
            className="mt-11 min-h-12 rounded-lg px-9 text-base font-semibold shadow-[0_0_32px_rgba(223,122,15,.4)] hover:shadow-[0_0_40px_rgba(223,122,15,.52)]"
          >
            {ctaLabel}
          </EnquiryButton>
        </div>

        <div
          aria-hidden="true"
          className={cn(
            styles.cursorLeft,
            "pointer-events-none absolute hidden flex-col items-start lg:flex left-0 top-38.75"
          )}
        >
          <Image
            src="/figma/inner-hero-hand-orange.svg"
            alt=""
            width={26}
            height={26}
            className="size-6"
          />
          <span className="ml-7 mt-0.5 rounded-[6px] bg-brand px-2.5 py-1 font-heading text-xs font-semibold text-white">
            Build Your Career
          </span>
        </div>
        <div
          aria-hidden="true"
          className={cn(
            styles.cursorRight,
            "pointer-events-none absolute hidden flex-col items-start lg:flex right-20 top-68.75"
          )}
        >
          <Image
            src="/figma/inner-hero-hand-blue.svg"
            alt=""
            width={26}
            height={26}
            className="size-6"
          />
          <span className="ml-7 mt-0.5 rounded-[6px] bg-[#0f62df] px-2.5 py-1 font-heading text-xs font-semibold text-white">
            Learn by Doing
          </span>
        </div>

        <Image
          src="/figma/star.svg"
          alt=""
          width={70}
          height={70}
          aria-hidden="true"
          className={cn(
            styles.starOne,
            "pointer-events-none absolute hidden size-17.5 opacity-60 md:block",
            isCourse ? "right-47.5 -top-4" : "right-47.5 -top-5",
          )}
        />
        <Image
          src="/figma/star.svg"
          alt=""
          width={70}
          height={70}
          aria-hidden="true"
          className={cn(
            styles.starTwo,
            "pointer-events-none absolute hidden opacity-60 md:block md:size-14 lg:size-17.5",
            isCourse
              ? "left-42.5 top-71.25"
              : isBlog
                ? "left-42.5 top-78.75"
                : "left-42.5 top-70",
          )}
        />
      </Container>
    </section>
  );
}
