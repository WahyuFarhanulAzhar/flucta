import Image from "next/image";

export default function FooterCta() {
  return (
    <footer
      id="contact"
      className="relative flex flex-col items-center gap-16 overflow-clip px-4 pb-6 pt-12 lg:gap-[200px] lg:px-20 lg:pt-[160px]"
    >
      {/* Waves backdrop */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-full min-w-[720px] max-w-[1458px] -translate-x-1/2 lg:h-[1034px]">
        <Image
          src="/images/footer-waves.jpg"
          alt=""
          fill
          sizes="1458px"
          className="object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-mist to-mist/0 to-[57%]" />
      </div>

      <div className="relative flex flex-col items-center gap-10 lg:gap-24" data-reveal>
        <Image
          src="/icons/logo-flucta-dark.svg"
          alt="Flucta"
          width={160}
          height={32}
          className="h-6 w-[120px] lg:h-8 lg:w-[160px]"
        />
        <div className="flex w-full max-w-[800px] flex-col items-center justify-center gap-6 lg:gap-8">
          <div className="flex w-full flex-col gap-4 text-center lg:gap-6">
            <h2 className="text-[28px] font-medium leading-[1.15] text-ink lg:text-[64px]">
              Let&rsquo;s read less together.
            </h2>
            <p className="text-[14px] font-medium leading-[1.5] text-ink/70 lg:text-[18px]">
              If HBM cost per token is a real number on your P&amp;L — or
              you&rsquo;re an investor, researcher,{" "}
              <br className="hidden lg:block" />
              or engineer who wants in on read-less inference — we&rsquo;d like
              to talk.
            </p>
          </div>
          <div className="flex w-full flex-col items-center gap-3 px-6 sm:w-auto sm:flex-row sm:gap-4 sm:px-0">
            <a
              href="mailto:founders@flucta.ai"
              className="w-full rounded-pill bg-ink px-6 py-3 text-center text-[16px] font-medium text-white transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] sm:w-auto"
            >
              Founders@flucta.ai
            </a>
            <a
              href="mailto:founders@flucta.ai?subject=Request%20the%20technical%20brief"
              className="w-full rounded-pill bg-white px-6 py-3 text-center text-[16px] font-medium text-ink transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] sm:w-auto"
            >
              Request the technical brief
            </a>
          </div>
          <p className="text-center text-[14px] font-medium leading-[1.5] text-ink/70 lg:text-[18px]">
            We&rsquo;re hiring in the Bay Area — kernel &amp; GPU systems
            engineers.{" "}
            <a
              href="mailto:founders@flucta.ai?subject=Joining%20Flucta"
              className="text-blue underline decoration-solid transition-opacity duration-200 hover:opacity-70"
            >
              Come build the SPU →
            </a>
          </p>
        </div>
      </div>

      <div className="relative flex w-full max-w-[1280px] flex-col gap-6">
        <div className="h-px w-full bg-ink/10" />
        <p className="w-full text-center text-[14px] font-medium leading-[1.5] text-ink/70 lg:text-[16px]">
          © 2026 Flucta · FLUCTA.AI
        </p>
      </div>
    </footer>
  );
}
