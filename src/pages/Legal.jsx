import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { useI18n } from '../i18n/I18nContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function Legal() {
  const { t } = useI18n();
  usePageMeta({ title: t('page.legal.title'), description: t('meta.legal.description') });

  return (
    <>
      <PageHeader
        title={{ en: t('page.legal.title'), fr: t('page.legal.title') }}
        subtitle={{ en: t('page.legal.sub'), fr: t('page.legal.sub') }}
      />
      <div className="container legal-doc">
        <p className="legal-intro">{t('legal.intro')}</p>
        {[1, 2, 3].map((n) => (
          <Reveal as="section" className="legal-section" key={n}>
            <h2 className="h2">{t(`legal.section${n}.title`)}</h2>
            <p>{t(`legal.section${n}.text`)}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}

export default Legal;
