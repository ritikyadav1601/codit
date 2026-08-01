import React from 'react'
type Props = { title: string; className?: string }


const SectionTag = ({ title, className }: Props) => {
    return (
        <div className={`relative isolate overflow-hidden rounded-full bg-[#fbf1e5] px-7 py-2 inline-block ${className}`}>
            <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-full border-2 border-brand mask-[linear-gradient(90deg,#000_0%,rgba(0,0,0,.8)_18%,transparent_48%)]" />
            <p className="font-heading text-sm font-semibold uppercase leading-none tracking-[0.2em] text-black/70">{title}</p>
        </div>
    )
}

export default SectionTag