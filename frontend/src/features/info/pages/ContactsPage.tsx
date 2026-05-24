import { useI18n } from "../../../shared/i18n/useI18n";
import { InfoPageLayout } from "../../../app/layouts/InfoPageLayout";
import { ContentRenderer } from "../../../shared/components/content/ContentRenderer";
import { contactPageContent } from "../../../shared/i18n/info/contact-page.content";

export function ContactsPage() {
  const { t, language } = useI18n();

  return (
    <InfoPageLayout title={t("contacts")}>
      <ContentRenderer content={contactPageContent[language]} />
    </InfoPageLayout>
  );
}
