"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { teamColumns, type TeamMember } from "@/lib/data";

function PlaceholderLink({
  className,
  children,
  label,
}: {
  className: string;
  children: React.ReactNode;
  label?: string;
}) {
  return (
    <a
      href="#"
      aria-label={label}
      onClick={(e) => e.preventDefault()}
      className={className}
    >
      {children}
    </a>
  );
}

function TeamCard({
  member,
  entering,
  enterDelay,
}: {
  member: TeamMember;
  entering: boolean;
  enterDelay: number;
}) {
  const fadeTo = member.fit === "dark" ? "rgba(11,18,33,1)" : "rgba(255,255,255,1)";
  const fadeFrom = member.fit === "dark" ? "rgba(11,18,33,0)" : "rgba(255,255,255,0)";
  return (
    <div
      className={`group flex w-full flex-col gap-4 rounded-[20px] bg-white p-3 transition-transform duration-300 hover:-translate-y-1 hover:drop-shadow-[0px_12px_28px_rgba(27,50,103,0.10)] lg:gap-6 lg:p-4 ${
        entering ? "team-enter" : ""
      }`}
      style={entering ? { animationDelay: `${enterDelay}s` } : undefined}
    >
      <div className="relative h-[180px] w-full overflow-clip lg:h-[240px]">
        <div className={`absolute left-1/2 -translate-x-1/2 ${member.imageClass}`}>
          <Image
            src={member.image}
            alt={`Portrait of ${member.name}`}
            fill
            sizes="367px"
            className="object-cover object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${fadeFrom} 55%, ${fadeTo} 88%)`,
            }}
          />
        </div>
        <div
          className={`absolute left-0 top-0 flex items-center justify-center rounded-[32px] px-3 py-1.5 lg:px-4 lg:py-2 ${
            member.badgeTint === "blue" ? "bg-blue/10" : "bg-mist-2"
          }`}
        >
          <p className="text-[10px] font-medium text-blue lg:text-[14px]">{member.badge}</p>
        </div>
      </div>

      <div className="flex w-full flex-col gap-4 lg:gap-6">
        <div className="flex w-full items-start gap-3 lg:gap-8">
          <div className="flex min-w-0 flex-1 flex-col gap-2 font-medium lg:gap-3">
            {member.role && (
              <p className="text-[10px] uppercase text-blue lg:text-[12px]">{member.role}</p>
            )}
            <p className="text-[16px] text-ink lg:text-[18px]">{member.name}</p>
            <p className="text-[12px] leading-[1.5] text-ink/70 lg:text-[14px]">{member.detail}</p>
          </div>
          <PlaceholderLink
            label={`${member.name} on LinkedIn`}
            className="flex size-[36px] shrink-0 items-center justify-center rounded-[32px] bg-mist-2 transition-colors duration-200 hover:bg-blue/10 lg:size-[42px]"
          >
            <Image src="/icons/linkedin.svg" alt="" width={20} height={20} className="size-4 lg:size-5" />
          </PlaceholderLink>
        </div>

        {member.note && (
          <>
            <div className="h-px w-full bg-black/10" />
            <p className="text-[12px] font-medium leading-[1.5] text-ink/70 lg:text-[14px]">
              {member.note}
            </p>
          </>
        )}

        {/* Full Bio reveals on card hover/focus; -mt cancels the flex gap while collapsed */}
        <div className="pointer-events-none -mt-4 max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-focus-within:pointer-events-auto group-focus-within:mt-0 group-focus-within:max-h-16 group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:mt-0 group-hover:max-h-16 group-hover:opacity-100 lg:-mt-6 lg:group-focus-within:mt-0 lg:group-hover:mt-0">
          <PlaceholderLink className="flex w-full items-center justify-center gap-1 rounded-pill border border-black/10 px-4 py-3 text-[14px] font-medium text-black transition-colors duration-200 hover:border-black/30 hover:bg-mist">
            Full Bio
            <Image src="/icons/trend-up.svg" alt="" width={16} height={16} className="size-3" />
          </PlaceholderLink>
        </div>
      </div>
    </div>
  );
}

// Collapsed view: first N cards of each column (2 on desktop = 8 total, 1 on mobile = 4 total).
const DESKTOP_VISIBLE = 2;
const MOBILE_VISIBLE = 1;

export default function People() {
  const [expanded, setExpanded] = useState(false);
  // Which card index starts animating in — depends on how many were visible pre-expand.
  const [enterFrom, setEnterFrom] = useState(DESKTOP_VISIBLE);

  const expand = () => {
    setEnterFrom(
      window.matchMedia("(min-width: 1024px)").matches
        ? DESKTOP_VISIBLE
        : MOBILE_VISIBLE
    );
    setExpanded(true);
  };

  return (
    <section
      id="team"
      className="relative flex flex-col items-center gap-10 overflow-clip bg-gradient-to-b from-white to-mist to-[30%] px-4 pb-24 pt-16 lg:gap-[72px] lg:px-20 lg:pb-[120px] lg:pt-[120px]"
    >
      <div className="flex w-full max-w-[930px] flex-col items-center gap-6 lg:gap-8">
        <SectionHeader
          eyebrow={"04.  The people"}
          title={["Physicists and chip architects, building from first principles."]}
          sub={[
            "Probabilistic computing and 3D-integrated silicon are the team's home turf — recognized by",
            "NSF CAREER Awards and best-paper honors, and proven in fabricated chips.",
          ]}
        />
        <PlaceholderLink className="rounded-pill bg-ink px-6 py-3 text-[14px] font-medium text-white transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] lg:text-[16px]">
          Read the founder bios
        </PlaceholderLink>
      </div>

      <div className="flex w-full max-w-[1280px] flex-wrap items-start gap-3 lg:flex-nowrap lg:gap-4">
        {teamColumns.map((column, colIndex) => (
          <div
            key={colIndex}
            className={`flex min-w-0 flex-[1_0_calc(50%-6px)] flex-col gap-3 lg:flex-1 lg:gap-4 ${
              colIndex === 0 || colIndex === 3 ? "lg:pt-[88px]" : "lg:justify-center"
            }`}
            data-reveal-group
          >
            {column.map((member, i) => {
              if (!expanded && i >= DESKTOP_VISIBLE) {
                return (
                  <div key={`${member.name}-${i}`} className="hidden" aria-hidden />
                );
              }
              return (
                <div
                  key={`${member.name}-${i}`}
                  className={
                    !expanded && i >= MOBILE_VISIBLE ? "hidden lg:block" : undefined
                  }
                >
                  <TeamCard
                    member={member}
                    entering={expanded && i >= enterFrom}
                    enterDelay={(i - enterFrom) * 0.08 + colIndex * 0.04}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom fade — eases out once the full team is shown */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[220px] backdrop-blur-[14px] transition-opacity duration-700 lg:h-[351px] ${
          expanded ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "linear-gradient(180deg, rgba(244,248,252,0) 0%, rgba(0,79,197,0.18) 55%, rgba(0,79,197,0.6) 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent 0%, black 40%, black 100%)",
          maskImage: "linear-gradient(180deg, transparent 0%, black 40%, black 100%)",
        }}
      />
      {!expanded && (
        <button
          type="button"
          onClick={expand}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center justify-center gap-2 rounded-pill bg-white px-6 py-3 text-[14px] font-medium text-black transition-transform duration-200 hover:scale-[1.04] lg:bottom-12"
        >
          View full team
          <Image src="/icons/chevron-down-sm.svg" alt="" width={16} height={16} className="size-3" />
        </button>
      )}
    </section>
  );
}
