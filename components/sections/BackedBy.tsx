import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { backers } from "@/lib/data";

export default function BackedBy() {
  return (
    <section
      id="backed-by"
      className="flex flex-col items-center gap-10 px-4 pb-16 pt-24 lg:gap-[72px] lg:px-20 lg:pb-[120px] lg:pt-[160px]"
    >
      <SectionHeader
        eyebrow={"05.  Backed by"}
        title={["Funded by investors who back foundational technology."]}
        titleNode={
          <>
            Funded by investors{" "}
            <br className="lg:hidden" />
            who back foundational technology.
          </>
        }
        className="max-w-[918px]"
      />

      <div
        className="flex w-full max-w-[1280px] flex-col gap-6 lg:flex-row lg:gap-10"
        data-reveal-group
      >
        {backers.map((backer) => (
          <div
            key={backer.name}
            className="group relative flex min-w-0 flex-1 flex-col gap-6 overflow-clip rounded-card border border-blue/60 bg-mist px-4 py-8 transition-shadow duration-300 hover:drop-shadow-[0px_12px_30px_rgba(0,79,197,0.15)] lg:gap-8 lg:px-6 lg:py-10"
          >
            <div
              className={`pointer-events-none absolute size-[339px] -translate-x-1/2 ${backer.glow}`}
            >
              <div
                className="absolute inset-[-59%]"
                style={{
                  background:
                    "radial-gradient(circle closest-side at 50% 50%, rgba(0,79,197,0.35) 0%, rgba(0,79,197,0) 70%)",
                }}
              />
            </div>

            <div className="relative flex w-full flex-col items-center gap-3 text-center font-medium lg:gap-4">
              <p className="w-full text-[14px] uppercase text-blue lg:text-[16px]">
                {backer.eyebrow}
              </p>
              <p className="w-full text-[24px] text-ink lg:text-[32px]">{backer.name}</p>
            </div>

            <div className="relative h-[220px] w-full overflow-clip rounded-xl lg:h-[320px]">
              <Image
                src={backer.photo}
                alt={`${backer.name} community`}
                fill
                sizes="(min-width: 1024px) 580px, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-75 lg:scale-100 ${backer.logoClass}`}
              >
                <Image src={backer.logo} alt={`${backer.name} logo`} fill className="max-w-none" />
              </div>
            </div>

            <p className="relative w-full text-center text-[14px] font-medium leading-[1.5] text-ink/70 lg:text-[18px]">
              {backer.blurb.map((line, i) => (
                <span key={i} className="lg:block">
                  {line}{" "}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
