import type { CSSProperties } from "react";
import { Info, Mic, PenLine } from "lucide-react";
import { strengIntro } from "@/content/streng";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Herr va Frau Streng — ovozli AI imtihonchi: kayfiyat, mashq turlari, namuna suhbat va ballar. */
export function StrengSpotlight() {
  return (
    <section
      id="streng"
      aria-labelledby="streng-title"
      className="cv-auto surface-dark relative isolate overflow-hidden bg-navy-900 py-24 text-paper sm:py-32 lg:py-36"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-dark mask-radial opacity-50" />
        <div className="absolute left-[-14%] top-[4%] size-[620px] rounded-full bg-[radial-gradient(circle,rgb(255_212_71/0.11),transparent_64%)]" />
        <div className="absolute bottom-[-22%] right-[-6%] size-[560px] rounded-full bg-[radial-gradient(circle,rgb(30_107_240/0.2),transparent_65%)]" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionHeader id="streng-title" tone="dark" eyebrow={strengIntro.eyebrow} title={strengIntro.title} lead={strengIntro.lead} />

            <div data-reveal className="mt-10">
              <p className="text-[14.5px] font-semibold text-paper/85">{strengIntro.moodsTitle}</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                {strengIntro.moods.map((mood) => (
                  <li key={mood.title} className="rounded-2xl bg-sun/[0.08] p-4 ring-1 ring-inset ring-sun/25">
                    <div className="text-[15px] font-semibold text-sun">{mood.title}</div>
                    <div className="mt-1 text-[13.5px] leading-relaxed text-paper/70">{mood.text}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal className="mt-9">
              <p className="text-[14.5px] font-semibold text-paper/85">{strengIntro.modesTitle}</p>
              <dl className="mt-3 divide-y divide-white/10 rounded-2xl bg-white/[0.045] px-4 ring-1 ring-inset ring-white/10">
                {strengIntro.modes.map((mode) => (
                  <div key={mode.title} className="grid gap-x-4 gap-y-0.5 py-3 sm:grid-cols-[7.5rem_1fr]">
                    <dt className="text-[15px] font-semibold">{mode.title}</dt>
                    <dd className="text-[14px] leading-relaxed text-paper/65">{mode.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <SessionMock />
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {strengIntro.points.map((point, index) => (
            <li
              key={point.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              className="rounded-2xl bg-white/[0.045] p-4 ring-1 ring-inset ring-white/10 transition-colors duration-300 hover:bg-white/[0.07]"
            >
              <div className="text-[15.5px] font-semibold">{point.title}</div>
              <div className="mt-1 text-[14px] leading-relaxed text-paper/65">{point.text}</div>
            </li>
          ))}
        </ul>

        <p data-reveal className="mt-8 flex max-w-[52rem] gap-2.5 text-[13.5px] leading-relaxed text-paper/60">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
          {strengIntro.note}
        </p>
      </div>
    </section>
  );
}

/** Namuna suhbat va ballar — illyustratsiya: ekran o'quvchilarga bitta tavsif (`mock.label`). */
function SessionMock() {
  const { mock } = strengIntro;
  return (
    <div role="img" aria-label={mock.label} className="mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto">
      <div
        data-reveal
        style={{ "--reveal-y": "40px" } as CSSProperties}
        className="overflow-hidden rounded-[28px] bg-white text-ink shadow-[0_40px_80px_-32px_rgba(3,7,18,0.65)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy-900 font-display text-[13px] font-semibold text-sun">
            FS
          </span>
          <div className="min-w-0">
            <div className="text-[14px] font-semibold">{mock.tutor}</div>
            <div className="text-[12px] text-ink-3">{mock.session}</div>
          </div>
          <span className="ml-auto grid size-9 shrink-0 place-items-center rounded-full bg-app text-white">
            <Mic className="size-4" />
          </span>
        </div>

        <div className="space-y-3 bg-paper/60 px-5 py-5">
          <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[15px] font-semibold shadow-[0_1px_2px_rgba(16,26,53,0.06)] ring-1 ring-line">
            {mock.question}
          </div>
          <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-app px-3.5 py-2.5 text-[15px] text-white">{mock.answer}</div>
          <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-sun-soft px-3.5 py-2.5 text-[14.5px] leading-snug text-navy-900">
            {mock.roast}
          </div>
          <div className="max-w-[88%] rounded-2xl border border-das/25 bg-das/[0.06] px-3.5 py-2.5">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-das">
              <PenLine className="size-3.5" />
              {mock.fixLabel}
            </div>
            <div className="mt-1 text-[14px]">
              {mock.fix.before} <span className="text-ink-3 line-through decoration-die/60">{mock.fix.wrong}</span>{" "}
              <span className="font-semibold text-das">{mock.fix.right}</span> {mock.fix.after}
            </div>
            <div className="text-[12.5px] text-ink-2">{mock.rule}</div>
          </div>
        </div>
      </div>

      <div
        data-reveal
        style={{ "--reveal-delay": "200ms", "--reveal-y": "40px" } as CSSProperties}
        className="relative z-10 mx-auto -mt-3 w-[92%] rounded-[24px] bg-white p-5 text-ink shadow-[0_30px_60px_-24px_rgb(3_7_18/0.7)]"
      >
        <div className="flex items-baseline justify-between gap-3">
          <div className="font-display text-[17px] font-semibold tracking-[-0.02em]">{mock.scoresTitle}</div>
          <div className="text-[12.5px] text-ink-2">
            {mock.overallLabel}{" "}
            <span className="font-display text-[20px] font-semibold tracking-[-0.03em] text-ink tabular-nums">{mock.overall}</span>
            <span className="text-ink-3"> / 100</span>
          </div>
        </div>
        <ul className="mt-3 grid gap-x-5 gap-y-2 sm:grid-cols-2">
          {mock.scores.map((score) => (
            <li key={score.label} className="text-[12.5px] text-ink-2">
              <div className="flex items-baseline justify-between gap-2">
                {score.label}
                <span className="font-semibold tabular-nums text-ink">{score.value}</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/[0.08]">
                <div className="h-full rounded-full bg-app" style={{ width: `${score.value}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-3 border-t border-line pt-3 text-[12px] leading-snug text-ink-3">{mock.scoresCaption}</div>
      </div>
    </div>
  );
}
