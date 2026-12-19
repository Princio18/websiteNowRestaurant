import { Link } from 'react-router-dom';
import { Flame, Sprout, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { Img } from '../components/Img';
import { Reviews } from '../components/Reviews';
import { PressStrip } from '../components/PressStrip';
import { InstagramGrid } from '../components/InstagramGrid';
import { useI18n } from '../i18n/I18nContext';
import { usePageMeta } from '../hooks/usePageMeta';

// TODO: replace all PLACEHOLDER story, chef and signature copy with approved restaurant content.
const story = [
  { image: '/images/about-chef.jpg', title: 'about.storyChefTitle', text: 'about.storyChefText' },
  { image: '/images/about-kitchen.jpg', title: 'about.storyKitchenTitle', text: 'about.storyKitchenText' },
];

const values = [
  { icon: Flame, title: 'about.valueFire', text: 'about.valueFireText' },
  { icon: Sprout, title: 'about.valueLocal', text: 'about.valueLocalText' },
  { icon: Users, title: 'about.valueSharing', text: 'about.valueSharingText' },
];

const chef = {
  name: { en: 'PLACEHOLDER — Marcus Delaunay', fr: 'PLACEHOLDER — Marcus Delaunay' },
  quote: {
    en: 'PLACEHOLDER — “Cook with fire, serve with generosity.”',
    fr: 'PLACEHOLDER — « Cuisinez au feu, servez avec générosité. »',
  },
  signature: 'Marcus Delaunay',
};

export function About() {
  const { t, pick } = useI18n();
  usePageMeta({ title: t('page.about.title'), description: t('meta.about.description') });
  return (
    <>
      <Reveal><PageHeader title={{ en: t('about.title'), fr: t('about.title') }} subtitle={{ en: t('about.sub'), fr: t('about.sub') }} /></Reveal>

      {story.map((block, i) => (
        <Reveal as="section" className={`section about-story${i % 2 ? ' is-reversed' : ''}`} key={block.image}>
          <div className="about-story-media">
            <Img src={block.image} alt={t(block.title)} label={t(block.title)} width="800" height="600" className="about-story-img" />
          </div>
          <div className="about-story-body">
            <p className="eyebrow">0{i + 1}</p>
            <h2 className="h2">{t(block.title)}</h2>
            <p>{t(block.text)}</p>
          </div>
        </Reveal>
      ))}

      <Reveal as="section" className="section about-values">
        <h2 className="h2">{t('about.values')}</h2>
        <div className="about-values-grid">
          {values.map(({ icon: Icon, title, text }) => (
            <TiltCard className="about-value" key={title}>
              <Icon size={26} aria-hidden="true" />
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </TiltCard>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="section about-chef">
        <div className="about-chef-media">
          <Img src="/images/about-chef-portrait.jpg" alt={t('about.chefTitle')} label={pick(chef.name)} width="800" height="1000" className="about-chef-img" />
        </div>
        <div className="about-chef-body">
          <p className="eyebrow">{t('about.chefTitle')}</p>
          <h2 className="h2">{pick(chef.name)}</h2>
          <blockquote className="about-chef-quote">{pick(chef.quote)}</blockquote>
          <p className="about-chef-sign">{chef.signature}</p>
        </div>
      </Reveal>

      <Reveal as="section" className="section"><Reviews /></Reveal>
      <Reveal as="section" className="section"><PressStrip /></Reveal>
      <Reveal as="section" className="section"><InstagramGrid /></Reveal>

      <Reveal as="section" className="section about-cta">
        <p className="eyebrow">{t('about.ctaKicker')}</p>
        <h2 className="h2">{t('about.ctaTitle')}</h2>
        <Link className="btn-order" to="/contact#reserve">{t('reserve.cta')}</Link>
      </Reveal>

      <Reveal as="section" className="section about-gift">
        <div>
          <p className="eyebrow">{t('about.giftKicker')}</p>
          <h2 className="h2">{t('about.giftTitle')}</h2>
          <p>{t('about.giftText')}</p>
        </div>
        <Link className="btn-ghost" to="/gift-cards">{t('about.giftButton')}</Link>
      </Reveal>
    </>
  );
}

export default About;
