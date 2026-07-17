type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const textAlign = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${textAlign}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200/90">
        {eyebrow}
      </span>
      <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">{title}</h2>
      {description ? (
        <p className="max-w-xl text-base leading-8 text-zinc-300 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
