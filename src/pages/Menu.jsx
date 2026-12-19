import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Flame, Leaf, Share2, Star, WheatOff } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { Img } from '../components/Img';
import { Newsletter } from '../components/Newsletter';
import { useI18n } from '../i18n/I18nContext';
import { useToast } from '../context/ToastContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { categories, menu, seasonal, tagKeys } from '../data/menu';

const TAG_ICONS = { vegetarian: Leaf, glutenFree: WheatOff, spicy: Flame, chefPick: Star, new: Star };
const FILTERS = ['vegetarian', 'glutenFree', 'spicy'];

function Tag({ tag }) {
  const { t } = useI18n();
  const Icon = TAG_ICONS[tag];
  return <span className="menu-tag" title={t(`tag.${tag}`)} aria-label={t(`tag.${tag}`)}><Icon size={14} aria-hidden="true" /></span>;
}

function MenuCard({ item, onShare }) {
  const { t, pick } = useI18n();
  const name = pick(item.name);
  return (
    <Reveal>
      <TiltCard className="menu-card">
        <div className="menu-media">
          <Img src={item.image} alt={name} label={name} width="800" height="533" className="menu-img" />
          <button type="button" className="menu-share" onClick={() => onShare(item)} aria-label={t('menu.shareItem', { name })}>
            <Share2 size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="menu-body">
          <div className="menu-name-row">
            <h3 className="menu-name">{name}</h3>
            <span className="menu-price">${item.price}</span>
          </div>
          {item.tags.length > 0 && (
            <div className="menu-tags">{item.tags.map((tag) => <Tag key={tag} tag={tag} />)}</div>
          )}
          <p className="menu-desc">{pick(item.description)}</p>
        </div>
      </TiltCard>
    </Reveal>
  );
}

/** Builds a local date string (YYYY-MM-DD) so the seasonal date is not shifted by the timezone. */
function localISO(d) {
  const p = new Date(d.getTime() - d.getTimezoneOffset() * 60_000);
  return p.toISOString().slice(0, 10);
}

export function Menu() {
  const { t, lang, pick } = useI18n();
  usePageMeta({ title: t('page.menu.title'), description: t('meta.menu.description') });
  const showToast = useToast();
  const [active, setActive] = useState(categories[0]);
  const [filters, setFilters] = useState([]);
  const sectionRefs = useRef({});
  const allItems = useMemo(() => categories.flatMap((c) => menu[c]), []);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.dataset.category);
    }, { rootMargin: '-100px 0px -60% 0px', threshold: [0, 0.1, 0.5] });
    Object.values(sectionRefs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const goto = (category) => {
    setActive(category);
    sectionRefs.current[category]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggle = (tag) => setFilters((f) => (f.includes(tag) ? f.filter((x) => x !== tag) : [...f, tag]));
  const matches = (item) => filters.every((f) => item.tags.includes(f));

  const share = async (item) => {
    const name = pick(item.name);
    const text = pick(item.description);
    const url = `${window.location.origin}/menu#${item.id}`;
    if (navigator.share) {
      try { await navigator.share({ title: name, text, url }); return; } catch { /* fall back to copy */ }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const el = document.createElement('textarea');
      el.value = url;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      el.remove();
    }
    showToast('toast.linkCopied');
  };

  const seasonalItem = allItems.find((i) => i.id === seasonal.itemId);
  const seasonalVisible = seasonalItem && seasonal.until >= localISO(new Date());
  const until = new Date(`${seasonal.until}T12:00:00`);
  const untilText = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(until);

  return (
    <>
      <PageHeader title={{ en: t('menu.title'), fr: t('menu.title') }} subtitle={{ en: t('menu.sub'), fr: t('menu.sub') }} />

      {seasonalVisible && (
        <section className="menu-feature section">
          <div className="menu-feature-media">
            <Img src={seasonalItem.image} alt={pick(seasonalItem.name)} label={pick(seasonalItem.name)} width="800" height="533" className="menu-feature-img" />
          </div>
          <div className="menu-feature-body">
            <p className="eyebrow">{t('menu.dishOfMonth')}</p>
            <h2 className="h2">{pick(seasonalItem.name)}</h2>
            <p className="page-sub">{pick(seasonalItem.description)}</p>
            <p className="menu-feature-meta">
              <span className="menu-badge"><Star size={14} aria-hidden="true" /> {t('tag.chefPick')}</span>
              <span className="menu-price">${seasonalItem.price}</span>
              <span className="eyebrow">{t('menu.until', { date: untilText })}</span>
            </p>
          </div>
        </section>
      )}

      <div className="menu-controls">
        <nav className="menu-tabs" aria-label={t('menu.categories')}>
          {categories.map((c) => (
            <button key={c} type="button" className={`menu-tab${active === c ? ' is-active' : ''}`} onClick={() => goto(c)}>
              {t(`category.${c}`)}
            </button>
          ))}
        </nav>
        <div className="menu-filters" aria-label={t('menu.filters')}>
          {FILTERS.map((tag) => {
            const Icon = TAG_ICONS[tag];
            return (
              <button key={tag} type="button" className={`menu-filter${filters.includes(tag) ? ' is-on' : ''}`} onClick={() => toggle(tag)} aria-pressed={filters.includes(tag)}>
                <Icon size={14} aria-hidden="true" /> {t(`tag.${tag}`)}
                {filters.includes(tag) && <Check size={13} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {categories.map((category) => {
        const items = menu[category].filter(matches);
        return (
          <section
            key={category}
            id={category}
            data-category={category}
            ref={(el) => { sectionRefs.current[category] = el; }}
            className="menu-section section"
          >
            <h2 className="h2">{t(`category.${category}`)}</h2>
            {items.length ? (
              <div className="menu-grid">
                {items.map((item) => <MenuCard key={item.id} item={item} onShare={share} />)}
              </div>
            ) : (
              <p className="menu-empty">{t('menu.empty')}</p>
            )}
          </section>
        );
      })}

      <section className="menu-cta section">
        <p className="eyebrow">{t('menu.ctaKicker')}</p>
        <h2 className="h2">{t('menu.ctaTitle')}</h2>
        <Link className="btn-order" to="/contact#reserve">{t('reserve.cta')}</Link>
      </section>

      <section className="section menu-newsletter"><Newsletter compact /></section>
    </>
  );
}

export default Menu;
