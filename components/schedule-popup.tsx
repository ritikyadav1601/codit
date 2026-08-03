import Image from 'next/image'
import Link from 'next/link'

export function SchedulePopup() {
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 z-50 w-[260px] pt-17 sm:bottom-6 sm:right-6 sm:w-[330px] sm:pt-[86px] flex flex-col items-end gap-2">
      <span aria-hidden="true" className="pointer-events-none absolute right-0 top-[60px] h-10 sm:top-[76px] sm:h-12" />

      <div className="pointer-events-none size-[78px] overflow-hidden border border-brand rounded-[200px_200px_0px_200px] bg-[#fff8f0] shadow-[0_10px_28px_rgba(223,122,15,.16)] sm:size-[102px]">
        <Image
          src="/images/schedule-img.png"
          alt="img"
          height={102}
          width={102}
          sizes="(max-width: 102px) 78px, 98px"
          className="object-cover"
        />
      </div>

      <Link
        href="/contact"
        aria-label="Schedule a free class with Codit"
        className="relative flex w-full items-center justify-center rounded-[27px_0_27px_27px] bg-brand px-5 py-4 font-heading text-base font-semibold text-white shadow-[0_14px_34px_rgba(223,122,15,.3)] duration-250 hover:-translate-y-0.5 hover:bg-[#cb6d0c] hover:shadow-[0_17px_38px_rgba(223,122,15,.4)] sm:rounded-[34px_0_34px_34px] sm:px-8 sm:text-lg"
      >
        Schedule a Free Class
      </Link>
    </div>
  )
}
