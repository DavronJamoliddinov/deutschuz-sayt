import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { whatsNew } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Bosh sahifa: ilovaga yaqinda qo'shilgan imkoniyatlar — har biri /imkoniyatlar dagi o'z bo'limiga olib boradi. */
export function WhatsNew() {
  return (
    <section aria-labelledby="whats-new-title" className="cv-auto relative bg-paper-2 py-20 sm:py-24 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line" />
      <div className="container-page">
        <SectionHeader id="whats-new-title" eyebrow={whatsNew.eyebrow} title={whatsNew.title} lead={whatsNew.lead} />
        <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-12">
          {whatsNew.items.map((item, index) => (
            <li key={item.href} data-reveal style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-[22px] bg-white p-5 shadow-card ring-1 ring-ink/[0.06] transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">{item.title}</span>
                  {item.premium && (
                    <span className="rounded-full bg-sun-soft px-2.5 py-1 text-[11.5px] font-semibold text-[#7a5a00]">{whatsNew.premium}</span>
                  )}
                </span>
                <span className="mt-2 flex-1 text-[14.5px] leading-[1.55] text-ink-2">{item.text}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-app-text">
                  {whatsNew.open}
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
