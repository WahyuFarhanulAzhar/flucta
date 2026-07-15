"use client";

import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { faqItems } from "@/lib/data";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="flex flex-col items-center gap-10 bg-gradient-to-b from-white from-[32%] to-mist px-4 py-16 lg:gap-[72px] lg:px-20 lg:py-[120px]">
      <SectionHeader eyebrow="faqs" title={["Frequently Asked Questions"]} className="max-w-[800px]" />

      <div className="flex w-full max-w-[800px] flex-col" data-reveal>
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className="w-full">
              {index > 0 && !isOpen && openIndex !== index - 1 && (
                <div className="h-px w-full bg-black/10" />
              )}
              <div
                className={`w-full transition-colors duration-300 ${
                  isOpen
                    ? "rounded-card border border-[rgba(51,65,85,0.1)] bg-mist"
                    : "rounded-card border border-transparent"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-start justify-between gap-4 p-4 text-left lg:gap-6 lg:p-6"
                >
                  <span className="min-w-0 flex-1 text-[16px] font-medium leading-[1.35] text-ink lg:text-[24px]">
                    {item.question}
                  </span>
                  <span
                    className={`flex size-[36px] shrink-0 items-center justify-center rounded-[32px] transition-colors duration-300 lg:size-[42px] ${
                      isOpen ? "bg-blue/10" : "bg-transparent"
                    }`}
                  >
                    <span className="relative block size-[14px]" aria-hidden>
                      <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rounded-full bg-ink" />
                      {!isOpen && (
                        <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 rounded-full bg-ink" />
                      )}
                    </span>
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-[14px] font-medium leading-[1.5] text-ink/70 lg:px-6 lg:pb-6 lg:text-[18px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
