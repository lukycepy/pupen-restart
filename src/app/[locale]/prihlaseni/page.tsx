import { ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";

import { MemberLoginForm } from "@/components/auth/member-login-form";
import { PageIntro } from "@/components/ui/page-intro";
import { getDictionary } from "@/lib/i18n";
import { hasLocale } from "@/lib/pathnames";

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale);

  return (
    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <PageIntro
        eyebrow={dictionary.pages.login.eyebrow}
        title={dictionary.pages.login.title}
        description={dictionary.pages.login.description}
      />

      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-8">
        <MemberLoginForm
          emailLabel={dictionary.pages.login.emailLabel}
          passwordLabel={dictionary.pages.login.passwordLabel}
          submitLabel={dictionary.pages.login.submitLabel}
          success={dictionary.pages.login.success}
        />

        <div className="mt-8 grid gap-3">
          {dictionary.pages.login.securityPoints.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-zinc-200"
            >
              <ShieldCheck className="h-4 w-4 flex-none text-emerald-300" />
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
