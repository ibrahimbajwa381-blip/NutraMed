import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export const generateMetadata = () => metaFor("appointmentPolicy", "/appointment-policy");

export default async function Policy() {
  const { t } = await getI18n();
  return <LegalPage eyebrow={t.footer.legal} title={t.meta.appointmentPolicy.title} banner={t.legal.draftBanner} sections={t.legal.appointmentPolicy} />;
}
