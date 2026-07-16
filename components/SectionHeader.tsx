type SectionHeaderProps = {
  eyebrow: string;
  title: string[];
  sub?: string[];
  /** Break title lines on every viewport (default: natural flow on mobile, break on lg) */
  forceBreaks?: boolean;
  /** Custom title markup for designs with different break points per breakpoint */
  titleNode?: React.ReactNode;
  className?: string;
  titleClassName?: string;
  subClassName?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  sub,
  forceBreaks = false,
  titleNode,
  className = "",
  titleClassName = "",
  subClassName = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`relative flex w-full flex-col items-center gap-4 text-center font-medium lg:gap-6 ${className}`}
      data-reveal
    >
      <p className="w-full text-[12px] uppercase text-blue lg:text-[16px]">
        {eyebrow}
      </p>
      <h2
        className={`w-full text-[28px] leading-[1.15] text-ink lg:text-[56px] lg:leading-[1.28] ${titleClassName}`}
      >
        {titleNode ??
          title.map((line, i) => (
            <span key={line} className={forceBreaks ? "block" : "lg:block"}>
              {line}
              {!forceBreaks && i < title.length - 1 ? " " : ""}
            </span>
          ))}
      </h2>
      {sub && (
        <p
          className={`w-full text-[14px] leading-[1.5] text-ink/70 lg:text-[18px] ${subClassName}`}
        >
          {sub.map((line, i) => (
            <span key={i} className="lg:block">
              {line}{" "}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
