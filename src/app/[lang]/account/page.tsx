import type { Metadata } from "next";
import { getI18n } from "@/lib/dictionaries";
import { Section } from "@/components/ui/Section";
import { AccountView } from "@/components/site/AccountView";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.account.title, robots: { index: false, follow: false } };
}

// Visitor account: sign in / sign up when signed out, profile dashboard when signed in.
export default async function AccountPage() {
  const { lang, t } = await getI18n();
  return (
    <Section>
      <div className="mx-auto w-full max-w-xl">
        <AccountView lang={lang} a={t.account} f={t.form} page="account" />
      </div>
    </Section>
  );
}
