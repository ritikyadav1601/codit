import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { EnquiryButton } from "@/components/enquiry-button";
import { cn } from "@/lib/utils";
import styles from "./inner-page-hero.module.css";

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
    <section className="relative isolate bg-white px-0 py-16 sm:py-20 lg:pb-44 lg:pt-[76px]">
      <div
        aria-hidden="true"
        className={cn(
          styles.glow,
          "pointer-events-none absolute -right-52 -top-52 -z-10 size-[470px] rounded-full bg-[radial-gradient(circle,rgba(223,122,15,.14),transparent_68%)] blur-2xl",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          styles.glow,
          "pointer-events-none absolute -bottom-64 -left-56 -z-10 size-[500px] rounded-full bg-[radial-gradient(circle,rgba(223,122,15,.13),transparent_68%)] blur-2xl",
        )}
      />
      <Container className="relative flex flex-col items-center text-center">
        <div className={cn(styles.content, "flex flex-col items-center")}>
          <p className="inline-flex min-h-8 items-center rounded-full border border-brand bg-brand/10 px-7 py-2 text-[11px] font-bold uppercase leading-4 tracking-[2px] text-black/65 sm:text-xs">
            {badge}
          </p>
          <h1 className="mt-5 bg-[linear-gradient(115deg,#0b1120_0%,#0b1120_78%,#df7a0f_96%)] bg-clip-text font-heading text-[clamp(2.375rem,5.2vw,4rem)] font-extrabold leading-[1.16] tracking-[-.04em] text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
            {title}
          </h1>
          <p className="mt-5 max-w-[550px] text-[15px] leading-6 text-black/70 sm:text-base">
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
            "pointer-events-none absolute hidden flex-col items-start lg:flex",
            isCourse
              ? "-left-6 top-38.75"
              : isBlog
                ? "-left-6 top-[185px]"
                : "-left-6 top-[145px]",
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
            Robert Fox
          </span>
        </div>
        <div
          aria-hidden="true"
          className={cn(
            styles.cursorRight,
            "pointer-events-none absolute hidden flex-col items-start lg:flex",
            isCourse
              ? "right-20 top-[275px]"
              : isBlog
                ? "right-20 top-[300px]"
                : "right-20 top-[265px]",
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
            Olivia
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
            "pointer-events-none absolute hidden size-[70px] opacity-60 md:block",
            isCourse ? "right-[190px] -top-4" : "right-[190px] -top-5",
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
            "pointer-events-none absolute hidden opacity-60 md:block md:size-14 lg:size-[70px]",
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
