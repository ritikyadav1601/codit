"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { usePathname } from "next/navigation";

import { Container } from "@/components/ui/container";
import { EnquiryButton } from "@/components/enquiry-button";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/social-icons";
import SectionTag from "@/components/ui/section-tag";

const details = [
  { icon: Phone, text: "+91 75005-00858", href: "tel:+917500500858" },
  { icon: Mail, text: "info@codit.in", href: "mailto:info@codit.in" },
  {
    icon: MapPin,
    text: "Shiven 1st Floor, Near Lazeez Hotel, Fawara Chowk, Hisar",
  },
];

export function HomeContactCta() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.18fr] lg:gap-12">
        <div className="max-w-113">
          <SectionTag title="Contact Us" />
          <h2 className="mt-4 font-heading text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.5] text-[#0b1120]">
            Let&apos;s Talk<span className="text-[#df7a0f]">.</span>
          </h2>
          <p className="mt-2 font-heading text-sm leading-6 text-black/70 sm:text-base">
            Learn through practical classes, real projects and mentor guidance.
          </p>
          <EnquiryButton className="mt-10 h-12 px-9 font-heading font-semibold shadow-[0_0_32px_rgba(223,122,15,.4)]">
            Schedule a Free Class
          </EnquiryButton>
          <div className="mt-7 flex items-center gap-6">
            <span className="font-heading text-sm text-black/70 sm:text-base">
              Find Us On:
            </span>
            <div className="flex gap-3.5">
              <a
                href="https://www.instagram.com/codit.learn/"
                aria-label="Instagram"
                className="text-[#df7a0f]"
              >
                <InstagramIcon className="size-8.5" />
              </a>
              <a
                href="https://www.facebook.com/"
                aria-label="Facebook"
                className="text-[#df7a0f]"
              >
                <FacebookIcon className="size-8.5" />
              </a>
              <a
                href="https://www.linkedin.com/company/coditsoftwares/about/"
                aria-label="LinkedIn"
                className="text-[#df7a0f]"
              >
                <LinkedinIcon className="size-8.5" />
              </a>
            </div>
          </div>
        </div>
        <div className="relative aspect-640/493 overflow-hidden rounded-[24px] bg-[#f6f5f8]">
          <iframe
            title="Google Map showing the Codit training centre in Hisar"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.2164723575006!2d75.7182522253091!3d29.14600692538829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39123364f6a7e1b1%3A0xd3ed0ef9064c3f32!2sCodit%20it%20institute!5e1!3m2!1sen!2sus!4v1786012659364!5m2!1sen!2sus"
            className="absolute inset-0 size-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
          <div className="absolute inset-x-5 bottom-5 rounded-[20px] bg-white/90 p-4 shadow-lg backdrop-blur-md sm:inset-x-7 sm:bottom-7 sm:p-5">
            {details.map(({ icon: Icon, text, href }) => (
              <div
                key={text}
                className="flex items-start gap-2 py-1.5 text-xs text-[#0b1120] sm:text-base"
              >
                <Icon className="mt-0.5 size-4.5 shrink-0 text-[#df7a0f] sm:size-6" />
                {href ? (
                  <a
                    href={href}
                    className="rounded-sm hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    {text}
                  </a>
                ) : (
                  <span>{text}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
