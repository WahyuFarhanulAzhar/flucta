import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";

type PanelProps = {
  image: string;
  title: string;
  sub: string;
  subClass: string;
  highlighted?: boolean;
};

function Panel({ image, title, sub, subClass, highlighted }: PanelProps) {
  return (
    <div
      className={`flex w-full min-w-0 flex-1 flex-col rounded-card bg-mist p-4 transition-shadow duration-300 lg:p-6 ${
        highlighted
          ? "border-2 border-blue drop-shadow-[0px_0px_10px_rgba(0,79,197,0.3)] hover:drop-shadow-[0px_0px_18px_rgba(0,79,197,0.45)]"
          : "border border-ink/10 hover:drop-shadow-[0px_4px_22px_rgba(27,50,103,0.08)]"
      }`}
    >
      <div className="relative h-[240px] w-full overflow-clip lg:h-[344px]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-contain mix-blend-multiply"
        />
      </div>
      <div className="flex w-full flex-col gap-2 px-2 py-2 font-medium lg:gap-4 lg:px-4">
        <p
          className="bg-clip-text text-[20px] text-transparent lg:text-[28px]"
          style={{
            backgroundImage:
              "linear-gradient(115deg, rgb(3,8,17) 58.4%, rgba(3,8,17,0.2) 83.6%)",
          }}
        >
          {title}
        </p>
        <p className={`text-[14px] leading-[1.5] lg:text-[18px] ${subClass}`}>{sub}</p>
      </div>
    </div>
  );
}

export default function Difference() {
  return (
    <section className="flex flex-col items-center gap-10 bg-white px-4 py-16 lg:gap-[72px] lg:px-20 lg:py-[120px]">
      <SectionHeader
        eyebrow={"03.  The difference"}
        title={["Same answer.", "A fraction of the reads."]}
        forceBreaks
        className="max-w-[800px]"
      />

      <div
        className="flex w-full max-w-[1280px] flex-col items-center lg:flex-row"
        data-reveal
      >
        <Panel
          image="/images/legacy-dense.png"
          title="Legacy · Dense Read"
          sub="Reads everything, every token"
          subClass="text-ink/70"
        />

        {/* Connector arcs + VS badge */}
        <div className="relative hidden h-[420px] w-[56px] shrink-0 lg:block">
          <Image src="/images/arc-left.svg" alt="" fill className="max-w-none" />
        </div>
        <div className="relative h-[44px] w-[240px] shrink-0 lg:hidden">
          <div className="absolute left-1/2 top-1/2 h-[240px] w-[40px] -translate-x-1/2 -translate-y-1/2 rotate-90">
            <Image src="/images/arc-left-m.svg" alt="" fill className="max-w-none" />
          </div>
        </div>
        <div className="relative z-10 my-2 flex size-[64px] shrink-0 items-center justify-center overflow-clip rounded-full border border-blue bg-mist lg:my-0">
          <div
            className="pointer-events-none absolute bottom-[-10px] left-[calc(50%+35px)] h-[80px] w-[90px] -translate-x-1/2"
            style={{
              background:
                "radial-gradient(ellipse closest-side at 50% 50%, rgba(0,79,197,0.5) 0%, rgba(0,79,197,0) 70%)",
            }}
          />
          <p className="text-[20px] font-medium text-blue">VS</p>
        </div>
        <div className="relative hidden h-[420px] w-[56px] shrink-0 -scale-y-100 rotate-180 lg:block">
          <Image src="/images/arc-right.svg" alt="" fill className="max-w-none" />
        </div>
        <div className="relative h-[44px] w-[240px] shrink-0 lg:hidden">
          <div className="absolute left-1/2 top-1/2 h-[240px] w-[40px] -translate-x-1/2 -translate-y-1/2 -rotate-90 -scale-y-100">
            <Image src="/images/arc-right-m.svg" alt="" fill className="max-w-none" />
          </div>
        </div>

        <Panel
          image="/images/flucta-sampled.png"
          title="Flucta · Sampled Read"
          sub="Samples signal"
          subClass="text-blue"
          highlighted
        />
      </div>
    </section>
  );
}
