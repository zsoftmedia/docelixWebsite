"use client";

import { useId, useState } from "react";

/**
 * FAQ accordion: one answer open at a time, smooth height animation, and an accent bar on the open item.
 * Answers stay in the HTML while collapsed, so search engines and the FAQ structured data still see them.
 */
export function FaqAccordion({ items, defaultOpen = 0 }: { items: ReadonlyArray<ReadonlyArray<string>>; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className="faq-list mx-auto grid w-full max-w-[860px] gap-3">
      {items.map(([question, answer], index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;
        return (
          <div
            key={question}
            className={[
              "relative overflow-hidden rounded-[14px] bg-white [transition:border-color_.25s_ease,box-shadow_.25s_ease]",
              "border border-solid before:content-[''] before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-brand-orange",
              "before:origin-top before:[transition:transform_.3s_ease]",
              isOpen
                ? "border-[#cfdbe6] [box-shadow:0_12px_30px_rgba(11,43,74,.08)] before:scale-y-100"
                : "border-brand-line before:scale-y-0 hover:border-[#c9d6e2]",
            ].join(" ")}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className={[
                  "group flex w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent p-[20px_22px] text-left",
                  "font-[inherit] text-[.98rem] font-bold leading-[1.4] text-brand-navy",
                  "focus-visible:[outline:3px_solid_theme(colors.brand.primary)] focus-visible:[outline-offset:-3px] focus-visible:rounded-[14px]",
                  "down-680:p-[17px_16px] down-680:text-[.92rem]",
                ].join(" ")}
              >
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className={[
                    "relative grid h-8 w-8 flex-none place-items-center rounded-full [transition:background_.25s_ease,color_.25s_ease]",
                    isOpen ? "bg-brand-primary text-white" : "bg-[#edf2f7] text-brand-primary group-hover:bg-[#e2eaf2]",
                  ].join(" ")}
                >
                  {/* Plus made of two bars; the vertical bar folds away to leave a minus when open. */}
                  <i className="absolute h-[2px] w-3 rounded-full bg-current" />
                  <i className={`absolute h-3 w-[2px] rounded-full bg-current [transition:transform_.3s_ease] ${isOpen ? "scale-y-0" : "scale-y-100"}`} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid [transition:grid-template-rows_.32s_ease] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className={`m-0 max-w-[720px] p-[0_70px_22px_22px] text-[.9rem] leading-[1.65] text-brand-muted [transition:opacity_.3s_ease] down-680:p-[0_16px_18px] ${isOpen ? "opacity-100" : "opacity-0"}`}>
                  {answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
