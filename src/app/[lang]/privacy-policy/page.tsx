import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export const generateMetadata = () => metaFor("privacy", "/privacy-policy");

export default async function Privacy() {
  const { t } = await getI18n();
  return <LegalPage eyebrow={t.footer.legal} title={t.meta.privacy.title} banner={t.legal.draftBanner} sections={t.legal.privacy} />;
}
