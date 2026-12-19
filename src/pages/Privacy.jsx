import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { useI18n } from '../i18n/I18nContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function Privacy() {
  const { t } = useI18n();
  usePageMeta({ title: t('page.privacy.title'), description: t('meta.privacy.description') });

  return (
    <>
      <PageHeader
        title={{ en: t('page.privacy.title'), fr: t('page.privacy.title') }}
        subtitle={{ en: t('page.privacy.sub'), fr: t('page.privacy.sub') }}
      />
      <div className="container legal-doc">
        <p className="legal-intro">{t('privacy.intro')}</p>
        {[1, 2, 3].map((n) => (
          <Reveal as="section" className="legal-section" key={n}>
            <h2 className="h2">{t(`privacy.section${n}.title`)}</h2>
            <p>{t(`privacy.section${n}.text`)}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}

export default Privacy;
