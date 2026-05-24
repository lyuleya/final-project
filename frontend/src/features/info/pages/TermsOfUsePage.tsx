import { ContentRenderer } from "../../../shared/components/content/ContentRenderer";
import { termsOfUseContent } from "../../../shared/i18n/legal/terms-of-use.content";
import { useI18n } from "../../../shared/i18n/useI18n";
import { InfoPageLayout } from "../../../app/layouts/InfoPageLayout";

export function TermsOfUsePage() {
  const { t, language } = useI18n();

  return (
    <InfoPageLayout title={t("termsOfUse")}>
      <ContentRenderer content={termsOfUseContent[language]} />
    </InfoPageLayout>
  );
}
