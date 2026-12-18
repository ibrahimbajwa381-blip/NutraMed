import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export const generateMetadata = () => metaFor("disclaimer", "/disclaimer");

export default async function Disclaimer() {
  const { t } = await getI18n();
  return <LegalPage eyebrow={t.footer.legal} title={t.meta.disclaimer.title} banner={t.legal.draftBanner} sections={t.legal.disclaimer} />;
}
