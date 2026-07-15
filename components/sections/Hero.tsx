import Image from "next/image";
import { heroStats } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex h-[831px] flex-col items-center overflow-clip bg-ink lg:h-[1024px]"
    >
      {/* Sky backdrop */}
      <div className="pointer-events-none absolute left-[calc(50%+16px)] top-0 h-[893px] w-[1594px] -translate-x-1/2 lg:h-[1275px] lg:w-[2274px]">
        <Image
          src="/images/hero-sky.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 2274px, 1594px"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0,91,199,0.4) 0%, rgba(56,189,248,0) 12.3%), linear-gradient(180deg, rgba(244,248,252,0) 48.5%, rgba(244,248,252,0.706) 59.8%, rgb(244,248,252) 87.9%)",
          }}
        />
      </div>

      {/* Soft white glow behind the headline */}
      <div
        className="pointer-events-none absolute left-1/2 top-[10px] h-[520px] w-[1300px] -translate-x-1/2 lg:h-[900px] lg:w-[1770px]"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0) 72%)",
        }}
      />

      {/* Headline + CTAs */}
      <div className="relative z-10 mt-[104px] flex w-[343px] flex-col items-center gap-8 lg:mt-[162px] lg:w-[519px] lg:gap-10">
        <div className="flex w-full flex-col gap-2 text-center" data-reveal="fade">
          <p className="text-[14px] uppercase text-[#053165] lg:text-[16px]">
            Where noise becomes signal
          </p>
          <h1 className="text-[56px] leading-[1.1] text-ink lg:text-[112px] lg:leading-[1.15]">
            <span className="block">Life after</span>
            <span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #030811 20.8%, #004fc5 50.3%, #38bdf8 71.9%)",
              }}
            >
              GPUs.
            </span>
          </h1>
          <p className="mt-2 text-[14px] font-medium leading-[1.5] text-ink/70 lg:text-[18px]">
            AI inference is a memory-reading problem, not a compute problem.
            Flucta builds probabilistic inference — algorithms co-designed with
            silicon that read up to 7.5× less memory today, on a path to 100×
            intelligence per watt.
          </p>
        </div>
        <div className="flex items-start gap-4" data-reveal data-reveal-delay="0.25">
          <a
            href="#thesis"
            className="rounded-pill bg-ink px-6 py-3 text-[14px] font-medium text-white transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98]"
          >
            Read The Thesis
          </a>
          <a
            href="#contact"
            className="rounded-pill border border-black/10 px-6 py-3 text-[14px] font-medium text-ink transition-colors duration-200 hover:border-black/30 hover:bg-white/40"
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Stat strip */}
      <div
        className="relative z-10 mb-[18px] mt-auto grid w-[343px] grid-cols-2 gap-2 text-center lg:mb-[55px] lg:w-full lg:max-w-[1280px] lg:grid-cols-4 lg:gap-4 lg:px-0"
        data-reveal-group
      >
        {heroStats.map((stat) => (
          <div
            key={stat.value}
            className="flex flex-col items-center justify-center rounded-tile bg-white/50 p-5 transition-colors duration-300 hover:bg-white/80 lg:p-6"
          >
            <p
              className="w-full text-[24px] font-medium text-black lg:text-[40px]"
              data-counter
              data-target={stat.counter.target}
              data-decimals={stat.counter.decimals}
              data-prefix={stat.counter.prefix}
              data-suffix={stat.counter.suffix}
            >
              {stat.value}
            </p>
            <p className="w-full text-[14px] leading-[1.5] text-black/70">
              {stat.label[0]}
              <br className="hidden lg:block" /> {stat.label[1]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
