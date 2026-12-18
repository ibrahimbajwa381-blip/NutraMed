import type { Metadata } from "next";
import { getI18n } from "@/lib/dictionaries";
import { Section } from "@/components/ui/Section";
import { AccountView } from "@/components/site/AccountView";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.account.dashboardTitle, robots: { index: false, follow: false } };
}

// Visitor dashboard (profile). Signed-out visitors are sent to /account.
export default async function DashboardPage() {
  const { lang, t } = await getI18n();
  return (
    <Section>
      <div className="mx-auto w-full max-w-xl">
        <AccountView lang={lang} a={t.account} f={t.form} page="dashboard" />
      </div>
    </Section>
  );
}
