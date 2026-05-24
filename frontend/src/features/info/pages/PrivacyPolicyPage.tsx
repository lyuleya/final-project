import { useI18n } from "../../../shared/i18n/useI18n";
import { InfoPageLayout } from "../../../app/layouts/InfoPageLayout";
import { privacyPolicyContent } from "../../../shared/i18n/legal/privacy-policy.content";
import { ContentRenderer } from "../../../shared/components/content/ContentRenderer";

export function PrivacyPolicyPage() {
  const { t, language } = useI18n();

  return (
    <InfoPageLayout title={t("privacyPolicy")}>
      <ContentRenderer content={privacyPolicyContent[language]} />
    </InfoPageLayout>
  );
}
