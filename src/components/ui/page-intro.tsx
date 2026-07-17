import { SectionHeading } from "@/components/ui/section-heading";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 px-6 py-10 shadow-2xl shadow-black/20 backdrop-blur sm:px-10 sm:py-14">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(52,211,153,0.22),_transparent_36%),radial-gradient(circle_at_left,_rgba(251,146,60,0.18),_transparent_30%)]" />
      <div className="relative">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      </div>
    </section>
  );
}
