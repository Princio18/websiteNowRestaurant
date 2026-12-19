import { useI18n } from '../i18n/I18nContext';

export function PageHeader({ title, subtitle }) {
  const { pick } = useI18n();
  return (
    <header className="page-head">
      <h1 className="page-title">{pick(title)}</h1>
      <p className="page-sub">{pick(subtitle)}</p>
    </header>
  );
}

export default PageHeader;
