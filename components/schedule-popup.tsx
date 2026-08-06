"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, X } from "lucide-react";
import { OPEN_ENQUIRY_EVENT } from "@/lib/course-data";
import { submitEnquiry } from "@/lib/enquiry";

export function SchedulePopup({ courseNames }: { courseNames: string[] }) {
  const [open, setOpen] = useState(false);
  const [course, setCourse] = useState("");
  const [, setStatus] = useState("");
  const [submissionState, setSubmissionState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const show = (event: Event) => {
      setCourse((event as CustomEvent<string | undefined>).detail ?? "");
      setStatus("");
      setSubmissionState("idle");
      setOpen(true);
    };
    window.addEventListener(OPEN_ENQUIRY_EVENT, show);
    return () => window.removeEventListener(OPEN_ENQUIRY_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("input")?.focus();
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", escape);
      previous?.focus();
    };
  }, [open]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionState("sending");
    const form = new FormData(event.currentTarget);
    setStatus("Sending…");
    try {
      await submitEnquiry({
        fullName: String(form.get("name")),
        phone: String(form.get("phone")),
        email: String(form.get("email")),
        course: course || "General enquiry",
        message: "Free class request",
      });
      setStatus("Thanks! We’ll contact you shortly.");
      event.currentTarget.reset();
      setSubmissionState("success");
    } catch {
      setSubmissionState("error");
      setStatus("Could not send. Please call us directly.");
    }
  }

  return (
    <>
      <div className="fixed bottom-6 right-0 z-40 hidden w-69 mr-2 flex-col items-end gap-2 lg:flex">
        <div className="pointer-events-none size-19.5 overflow-hidden rounded-[200px_200px_0_200px] border border-brand bg-[#fff8f0] shadow-[0_10px_28px_rgba(223,122,15,.16)] sm:size-25.5">
          <Image
            src="/images/schedule-img.png"
            alt="Codit mentor"
            height={102}
            width={102}
            className="size-full object-cover"
          />
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-15 w-full items-center justify-center rounded-[30px_0_30px_30px] bg-brand px-5 font-heading text-lg font-semibold text-white shadow-[0_14px_34px_rgba(223,122,15,.3)] transition hover:bg-[#cb6d0c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          Schedule a Free Class
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.16em] text-brand">
                  Free Class
                </p>
                <h2
                  id="enquiry-title"
                  className="mt-2 font-heading text-2xl font-bold text-navy"
                >
                  Request a call
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex size-11 items-center justify-center rounded-lg hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                aria-label="Close enquiry"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={submit} className="mt-6 grid gap-4">
              <label className="grid gap-1.5 text-sm font-semibold">
                Full name
                <input
                  name="name"
                  required
                  minLength={2}
                  className="h-11 rounded-lg border px-3 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">
                Phone
                <input
                  name="phone"
                  type="tel"
                  required
                  minLength={10}
                  className="h-11 rounded-lg border px-3 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">
                Email
                <input
                  name="email"
                  type="email"
                  className="h-11 rounded-lg border px-3 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">
                Course
                <select
                  value={course}
                  onChange={(event) => setCourse(event.target.value)}
                  className="h-11 rounded-lg border bg-white px-3 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                >
                  <option value="">General enquiry</option>
                  {courseNames.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
              <button disabled={submissionState === "sending" || submissionState === "success"} className="mt-2 flex h-12 items-center justify-center rounded-lg bg-brand font-heading font-semibold text-white hover:bg-[#c96d0d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65">
                {submissionState === "sending" ? <><Loader2 className="mr-2 size-4 animate-spin" />Sending…</> : submissionState === "success" ? "Request sent" : "Submit Request"}
              </button>
              {submissionState === "success" && <p role="status" className="flex items-center justify-center gap-2 rounded-lg bg-green-50 p-3 text-center text-sm font-medium text-green-800"><CheckCircle2 className="size-4 shrink-0" />Sent successfully. We&apos;ll contact you shortly.</p>}
              {submissionState === "error" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-center text-sm font-medium text-red-800"><span className="flex items-center justify-center gap-2"><AlertCircle className="size-4 shrink-0" />Your request was not sent.</span><a href="tel:+917500500858" className="mt-1 inline-block underline underline-offset-2">Call +91 75005-00858</a></p>}
            </form>
          </div>
        </div>
      )}
    </>
  );
}
