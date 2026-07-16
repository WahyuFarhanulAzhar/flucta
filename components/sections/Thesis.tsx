import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { chartMonths } from "@/lib/data";

function EnergyCard() {
  return (
    <div
      className="relative flex w-full max-w-[640px] flex-col gap-4 rounded-card border border-black/10 bg-white p-4 drop-shadow-[0px_4px_22px_rgba(27,50,103,0.05)] lg:gap-8 lg:p-6"
      data-reveal
    >
      {/* Header */}
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-xl bg-sky/20 lg:size-10">
            <Image src="/icons/zap.svg" alt="" width={20} height={20} className="size-4 lg:size-5" />
          </div>
          <div className="flex flex-col gap-0.5 font-medium">
            <p className="text-[14px] text-black lg:text-[18px]">Energy Consumption</p>
            <p className="text-[10px] text-slate-soft lg:text-[13px]">
              Comparing Actual vs. Previous Year
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-[10px] border border-black/10 px-2 py-1.5 lg:px-3 lg:py-2">
          <p className="text-[10px] font-medium text-black lg:text-[13px]">Last 12 Months</p>
          <Image src="/icons/chevron-down.svg" alt="" width={14} height={14} className="size-3 lg:size-3.5" />
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-5">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-[2px] bg-sky" />
          <p className="text-[10px] font-medium text-black lg:text-[12px]">2023 Usage</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-[2px] bg-blue" />
          <p className="text-[10px] font-medium text-black lg:text-[12px]">2022 Usage</p>
        </div>
      </div>

      {/* Chart */}
      <div className="relative mb-5 flex h-[120px] w-full items-end justify-between lg:mb-6 lg:h-[208px]" data-bars>
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="h-px w-full bg-black/10 opacity-30" />
          ))}
        </div>
        {chartMonths.map(({ month, actual, prev }) => (
          <div key={month} className="relative flex h-full items-end gap-[1px] lg:gap-[2px]">
            <div
              className="w-[7px] rounded-t-[2px] bg-sky lg:w-4"
              style={{ height: `${(actual / 208) * 100}%` }}
              data-bar
            />
            <div
              className="w-[7px] rounded-t-[2px] bg-blue lg:w-4"
              style={{ height: `${(prev / 208) * 100}%` }}
              data-bar
            />
            <p className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[7px] font-medium text-black lg:-bottom-6 lg:text-[11px]">
              {month}
            </p>
          </div>
        ))}
      </div>

      <div className="h-px w-full bg-black/10" />

      {/* Footer stats */}
      <div className="flex w-full gap-4">
        <div className="flex flex-1 flex-col gap-1 lg:gap-2">
          <p className="text-[10px] font-medium text-slate-soft lg:text-[13px]">Total Consumption</p>
          <div className="flex items-baseline gap-2">
            <p className="text-[14px] font-medium text-black lg:text-[24px]">3,724 kWh</p>
            <span className="flex items-center gap-0.5">
              <Image src="/icons/arrow-down.svg" alt="" width={12} height={12} className="size-2.5 lg:size-3" />
              <p className="text-[9px] font-medium text-green-up lg:text-[12px]">-4.2%</p>
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-1 lg:gap-2">
          <p className="text-[10px] font-medium text-slate-soft lg:text-[13px]">Average / Month</p>
          <p className="text-[14px] font-medium text-black lg:text-[24px]">310.3 kWh</p>
        </div>
        <div className="flex flex-1 flex-col gap-1 lg:gap-2">
          <p className="text-[10px] font-medium text-slate-soft lg:text-[13px]">Savings (YTD)</p>
          <div className="flex items-baseline gap-2">
            <p className="text-[14px] font-medium text-black lg:text-[24px]">$482.50</p>
            <span className="flex items-center gap-0.5">
              <Image src="/icons/arrow-up.svg" alt="" width={12} height={12} className="size-2.5 lg:size-3" />
              <p className="text-[9px] font-medium text-blue lg:text-[12px]">+12%</p>
            </span>
          </div>
        </div>
      </div>

      {/* CTA bar */}
      <div className="flex w-full items-center justify-between gap-3 rounded-tile bg-mist p-3 lg:p-4">
        <div className="flex items-center gap-2 lg:gap-3">
          <Image src="/icons/info.svg" alt="" width={16} height={16} className="size-3.5 shrink-0 lg:size-4" />
          <p className="text-[10px] font-medium text-black lg:text-[13px]">
            Your usage is 8% more efficient than neighbors.
          </p>
        </div>
        <button
          type="button"
          className="shrink-0 rounded-[32px] bg-black px-3 py-1.5 text-[10px] font-medium text-white transition-transform duration-200 hover:scale-[1.04] lg:px-4 lg:py-2 lg:text-[13px]"
        >
          Full Report
        </button>
      </div>
    </div>
  );
}

export default function Thesis() {
  return (
    <section
      id="thesis"
      className="relative flex flex-col items-center gap-10 overflow-clip bg-mist px-4 py-16 lg:gap-[72px] lg:px-20 lg:py-[120px]"
    >
      {/* Glow behind the card */}
      <div
        className="pointer-events-none absolute left-1/2 top-[calc(50%+42px)] h-[750px] w-[1590px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse 30% 22% at 50% 50%, rgba(0,79,197,0.4) 0%, rgba(0,79,197,0) 70%), radial-gradient(ellipse 48% 30% at 50% 50%, rgba(56,189,248,0.25) 0%, rgba(56,189,248,0) 72%)",
        }}
      />

      <SectionHeader
        eyebrow={"01.  The thesis"}
        title={["The bottleneck isn't compute.", "It's reading memory."]}
        titleNode={
          <>
            The bottleneck isn&rsquo;t compute.{" "}
            <br className="hidden lg:block" />
            It&rsquo;s{" "}
            <br className="lg:hidden" />
            reading memory.
          </>
        }
        sub={[
          "GPUs are an extraordinary machine for training large AI models. Inference is a different problem. On a modern accelerator, reading one byte from HBM costs roughly 25 picojoules; computing on it costs about 0.1. As context windows march toward a million tokens, the KV cache dominates both the energy and the latency of every answer.",
        ]}
        className="max-w-[910px]"
      />

      <EnergyCard />

      <p
        className="relative max-w-[800px] text-center text-[22px] font-medium leading-[1.3] lg:text-[32px]"
        data-reveal
      >
        <span className="text-ink">
          The industry&rsquo;s reflex is to widen the bus and stack more memory.{" "}
        </span>
        <span className="text-gradient-blue">
          That makes the straw thicker. It doesn&rsquo;t change what&rsquo;s in the cup.
        </span>
      </p>
    </section>
  );
}
