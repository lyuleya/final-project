import { useI18n } from "../../../shared/i18n/useI18n";
import { InfoPageLayout } from "../../../app/layouts/InfoPageLayout";
import { aboutPageContent } from "../../../shared/i18n/info/about-page.content";
import { ContentRenderer } from "../../../shared/components/content/ContentRenderer";

export function AboutPage() {
  const { t, language } = useI18n();

  return (
    <InfoPageLayout title={t("about")}>
      <ContentRenderer content={aboutPageContent[language]} />
    </InfoPageLayout>
  );
}
