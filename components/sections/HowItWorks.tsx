import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { roadmapTiers } from "@/lib/data";

type MethodCardProps = {
  label: string;
  title: string;
  code: string;
  image: string;
  imageSize: { width: number; height: number };
  body: React.ReactNode;
  multiplier: string;
};

function MethodCard({ label, title, code, image, imageSize, body, multiplier }: MethodCardProps) {
  return (
    <div className="group flex min-w-0 flex-1 flex-col justify-between gap-6 rounded-tile bg-white p-6 lg:gap-8 lg:p-8">
      <div className="flex w-full flex-col gap-2">
        <div className="flex items-center gap-2">
          <Image src="/icons/dot-blue.svg" alt="" width={8} height={8} className="size-2" />
          <p className="text-[12px] font-medium uppercase text-blue lg:text-[16px]">{label}</p>
        </div>
        <div className="flex w-full flex-col gap-2 font-medium">
          <h3 className="text-[24px] text-black lg:text-[40px]">{title}</h3>
          <p className="text-[14px] leading-[1.5] text-blue lg:text-[18px]">{code}</p>
        </div>
      </div>
      <div className="relative h-[280px] w-full lg:h-[400px]">
        <Image
          src={image}
          alt=""
          width={imageSize.width}
          height={imageSize.height}
          className="absolute left-1/2 top-1/2 max-h-full w-auto max-w-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex w-full flex-col gap-4">
        <p className="text-[14px] font-medium leading-[1.5] text-black/70 lg:text-[18px]">{body}</p>
        <div className="h-px w-full bg-black/10" />
        <div className="flex items-center gap-2 font-medium">
          <p className="text-[28px] text-blue lg:text-[40px]">{multiplier}</p>
          <p className="text-[14px] leading-[1.5] text-black lg:text-[18px]">less memory traffic</p>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="technology"
      className="flex flex-col items-center gap-10 bg-gradient-to-b from-mist to-white to-[55%] px-4 py-16 lg:gap-[72px] lg:px-20 lg:py-[120px]"
    >
      <SectionHeader
        eyebrow={"02.  How it works"}
        title={["Read less, without making", "the model dumber."]}
        sub={[
          "Every attention layer is a weighted average over an enormous cache — and the weights are sharply peaked. A small fraction of positions carry almost all of the answer. Flucta reads only those. Two ideas, one principle.",
        ]}
        className="max-w-[844px]"
      />

      <div className="flex w-full max-w-[1280px] flex-col gap-6">
        {/* Two methods */}
        <div className="flex flex-col gap-4 rounded-card bg-mist p-3 lg:p-6" data-reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:gap-6" data-reveal-group>
            <MethodCard
              label="SANTA · Stochastic Attention"
              title="Sample what matters."
              code="// sample S ≪ n positions ∼ softmax(qKᵀ/√d)"
              image="/images/render-santa.png"
              imageSize={{ width: 367, height: 369 }}
              body="Instead of reading the whole KV cache, SANTA samples the few positions that carry the signal and forms an unbiased estimate of exact attention. Importance sampling — the right tool for weighted averages for half a century in physics."
              multiplier="2.5×"
            />
            <MethodCard
              label="Gallop · Heavy / Light Reads"
              title="Reuse what persists."
              code="// heavy scan every G tokens · light reuse between"
              image="/images/render-gallop.png"
              imageSize={{ width: 402, height: 336 }}
              body={
                <>
                  Concepts move slowly; only grammar churns token to token. Gallop
                  does one full &ldquo;heavy&rdquo; scan, caches the high-yield subset on
                  chip, then reuses it across the next tokens — touching HBM only
                  for what&rsquo;s new.
                </>
              }
              multiplier="3×"
            />
          </div>

          {/* Compound bar */}
          <div className="flex flex-col gap-4 rounded-card p-4 font-medium text-black lg:flex-row lg:items-center lg:gap-10 lg:p-8">
            <p className="min-w-0 flex-1 text-[18px] leading-[1.35] lg:text-[24px]">
              Benefits compound. Same model weights.
              <br className="hidden lg:block" /> No retraining or fine-tuning.
            </p>
            <p className="whitespace-nowrap text-[24px] lg:text-right lg:text-[40px]">
              <span className="text-blue">2.5x</span> x <span className="text-blue">3x</span> ={" "}
              <span className="text-blue">7.5x</span>
            </p>
          </div>
        </div>

        {/* SDK / SPU */}
        <div
          className="flex w-full flex-col gap-8 rounded-card bg-mist p-4 lg:flex-row lg:items-end lg:p-8"
          data-reveal
        >
          <div className="flex min-w-0 flex-1 flex-col justify-end gap-6 lg:gap-8">
            <div className="flex w-full flex-col gap-4 font-medium lg:gap-6">
              <h3 className="text-[24px] text-black lg:text-[40px]">
                The SDK is the wedge.
                <br />
                The chip is the moat.
              </h3>
              <p className="text-[14px] leading-[1.5] text-black/70 lg:text-[18px]">
                The 7.5× is proven on today&rsquo;s GPUs — but they were built to
                stream dense tensors, not to sample sparse ones. Capturing the
                full prize needs new silicon: the Stochastic Processing Unit, a
                memory hierarchy designed around read-less inference. Software
                validates the math. Hardware builds the moat.
              </p>
            </div>

            <div className="flex w-full flex-col gap-6 rounded-tile bg-white p-4 lg:gap-8 lg:p-8">
              <div className="flex items-center gap-2">
                <Image src="/icons/dot-blue.svg" alt="" width={8} height={8} className="size-2" />
                <p className="text-[12px] font-medium uppercase text-blue lg:text-[16px]">
                  Gallop · Heavy / Light Reads
                </p>
              </div>
              <div className="flex w-full flex-col gap-4 lg:gap-6">
                {roadmapTiers.map((tier, i) => (
                  <div key={tier.era} className="contents">
                    {i > 0 && <div className="h-px w-full bg-black/10" />}
                    <div className="flex w-full items-center gap-3 lg:gap-6">
                      <p className="w-[42px] shrink-0 text-[12px] font-medium uppercase leading-[1.5] text-black/70 lg:w-[52px] lg:text-[16px]">
                        {tier.era}
                      </p>
                      <Image
                        src={tier.image}
                        alt=""
                        width={99}
                        height={72}
                        className="h-[52px] w-[72px] shrink-0 rounded-lg object-cover lg:h-[72px] lg:w-[99px]"
                      />
                      <div className="flex min-w-0 flex-1 flex-col gap-1 font-medium lg:gap-2">
                        <p className="text-[14px] text-black lg:text-[18px]">{tier.title}</p>
                        <p className="text-[12px] leading-[1.5] text-black/70 lg:text-[16px]">
                          {tier.detail}
                        </p>
                      </div>
                      <p className="w-auto shrink-0 text-right text-[20px] font-medium text-blue lg:w-[84px] lg:text-[32px]">
                        {tier.multiplier}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative min-w-0 flex-1 self-stretch overflow-clip">
            <div className="relative mx-auto h-[300px] w-full max-w-[578px] lg:absolute lg:left-[11px] lg:top-1/2 lg:h-[462px] lg:w-[578px] lg:-translate-y-1/2">
              <Image
                src="/images/render-spu.jpg"
                alt="Render of the Stochastic Processing Unit chip"
                fill
                sizes="(min-width: 1024px) 578px, 100vw"
                className="object-contain lg:object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 90% 90% at 50% 50%, rgba(244,248,252,0) 42%, rgba(244,248,252,1) 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
