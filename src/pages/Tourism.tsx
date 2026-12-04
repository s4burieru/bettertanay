import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Facebook,
  Waves,
  Utensils,
  Landmark,
  Tractor,
  BedDouble,
  Search,
  ExternalLink,
  Tent,
  Wheat,
  Droplets,
  Star,
  ChevronRight,
} from 'lucide-react';
import SEO from '../components/seo/SEO';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useTranslation } from 'react-i18next';
import establishmentsData from '../../content/tourism/establishments.json';

interface Establishment {
  name: string;
  category: string;
  address?: string;
  contact?: string;
  email?: string;
  facebook?: string;
  website?: string;
  image?: string;
  description?: string;
  tags?: string[];
}

interface Category {
  id: string;
  label: string;
  icon: string;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Waves,
  Utensils,
  Landmark,
  Tractor,
  BedDouble,
  MapPin,
};

const CATEGORY_COLORS: Record<
  string,
  { pill: string; placeholder: string; icon: string }
> = {
  heritage: {
    pill: 'bg-amber-100 text-amber-700',
    placeholder: 'bg-amber-50',
    icon: 'text-amber-300',
  },
  nature: {
    pill: 'bg-blue-100 text-blue-700',
    placeholder: 'bg-blue-50',
    icon: 'text-blue-300',
  },
  farms: {
    pill: 'bg-green-100 text-green-700',
    placeholder: 'bg-green-50',
    icon: 'text-green-300',
  },
  stay: {
    pill: 'bg-purple-100 text-purple-700',
    placeholder: 'bg-purple-50',
    icon: 'text-purple-300',
  },
  restaurants: {
    pill: 'bg-orange-100 text-orange-700',
    placeholder: 'bg-orange-50',
    icon: 'text-orange-300',
  },
  adventure: {
    pill: 'bg-red-100 text-red-700',
    placeholder: 'bg-red-50',
    icon: 'text-red-300',
  },
  others: {
    pill: 'bg-gray-100 text-gray-600',
    placeholder: 'bg-gray-50',
    icon: 'text-gray-300',
  },
};

const CULTURE_HIGHLIGHTS = [
  {
    icon: Landmark,
    color: 'bg-amber-50 border-amber-200 text-amber-800',
    iconColor: 'bg-amber-100 text-amber-700',
    key: 'identity',
  },
  {
    icon: Landmark,
    color: 'bg-stone-50 border-stone-200 text-stone-800',
    iconColor: 'bg-stone-100 text-stone-700',
    key: 'churches',
  },
  {
    icon: Tent,
    color: 'bg-green-50 border-green-200 text-green-800',
    iconColor: 'bg-green-100 text-green-700',
    key: 'festivals',
  },
  {
    icon: Wheat,
    color: 'bg-orange-50 border-orange-200 text-orange-800',
    iconColor: 'bg-orange-100 text-orange-700',
    key: 'nature',
  },
  {
    icon: Droplets,
    color: 'bg-blue-50 border-blue-200 text-blue-800',
    iconColor: 'bg-blue-100 text-blue-700',
    key: 'highlands',
  },
];

// ── Index Page ────────────────────────────────────────────────────────────────

function TourismIndex() {
  const { t } = useTranslation('common');
  const heroRef = useScrollReveal<HTMLDivElement>();
  const cultureRef = useScrollReveal<HTMLDivElement>();
  const catsRef = useScrollReveal<HTMLDivElement>();
  const catsGridRef = useScrollReveal<HTMLDivElement>();

  const categories: Category[] = establishmentsData.categories;
  const establishments: Establishment[] = establishmentsData.establishments;

  return (
    <>
      <SEO
        title={t('copy.tourismPage.seoTitle')}
        description={t('copy.tourismPage.seoDescription')}
        keywords="Tanay Rizal tourism, Tanay waterfalls, Daraitan River, Sierra Madre hiking, Tanay mountains, Rizal eco tourism, Regina Rica, Batlag Falls, Calinawan Cave, Tinipak River, Tanay adventure"
      />

      {/* Hero */}
      <div
        className="relative text-white py-20 overflow-hidden"
        style={{
          backgroundColor: '#003087',
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div
            className="flex items-center gap-3 mb-3 px-3 py-1.5 rounded-full w-fit"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.12)' }}
          >
            <MapPin className="h-5 w-5 text-blue-100" />
            <span className="text-blue-100 text-xs font-medium uppercase tracking-widest">
              Tanay, Rizal
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black mb-3 leading-tight">
            {t('copy.tourismPage.title')}
          </h1>
          <p className="text-2xl font-bold text-blue-200 mb-2">
            {t('copy.tourismPage.tagline')}
          </p>
          <p className="text-blue-100 text-lg max-w-xl mb-4">
            {t('copy.tourismPage.subtitle')}
          </p>
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="bg-white/10 border border-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
              {t('copy.tourismPage.unityBadge')}
            </span>
            <span className="bg-white/10 border border-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
              {t('copy.tourismPage.gatewayBadge')}
            </span>
            <span className="bg-white/10 border border-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
              {t('copy.tourismPage.establishmentsBadge', {
                count: establishments.length,
              })}
            </span>
          </div>
          <a
            href="https://www.facebook.com/tanaytourism"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-primary-700 font-bold text-sm rounded-lg hover:bg-blue-50 transition-colors"
          >
            <Facebook className="h-4 w-4" />
            {t('copy.tourismPage.follow')}
          </a>
        </div>
      </div>

      {/* Category Cards */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div ref={catsRef} className="reveal mb-8">
            <h2 className="text-2xl font-black text-gray-900">
              {t('copy.tourismPage.browseByCategory')}
            </h2>
          </div>
          <div
            ref={catsGridRef}
            className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {categories.map(cat => {
              const count = establishments.filter(
                e => e.category === cat.id
              ).length;
              const colors = CATEGORY_COLORS[cat.id] ?? CATEGORY_COLORS.others;
              const IconComp = ICON_MAP[cat.icon] ?? MapPin;
              return (
                <Link
                  key={cat.id}
                  to={`/tourism/${cat.id}`}
                  className="group bg-white rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all duration-200 p-6 flex items-start gap-4"
                >
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                    <IconComp className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-black text-base text-gray-900">
                        {t(`copy.tourismPage.categories.${cat.id}`, cat.label)}
                      </h3>
                      <ChevronRight className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                      {t(`copy.tourismPage.categoryDescs.${cat.id}`)}
                    </p>
                    <span
                      className={`inline-block mt-3 text-xs font-bold px-2 py-0.5 rounded-full ${colors.pill}`}
                    >
                      {t(
                        count === 1
                          ? 'copy.tourismPage.listingOne'
                          : 'copy.tourismPage.listingMany',
                        { count }
                      )}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Culture Highlights */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div ref={heroRef} className="reveal mb-8">
            <div className="flex items-center gap-2 mb-1">
              <Star className="h-4 w-4 text-amber-500" />
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
                {t('copy.tourismPage.cultureEyebrow')}
              </span>
            </div>
            <h2 className="text-2xl font-black text-gray-900">
              {t('copy.tourismPage.cultureTitle')}
            </h2>
          </div>
          <div
            ref={cultureRef}
            className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
          >
            {CULTURE_HIGHLIGHTS.map(({ icon: Icon, color, iconColor, key }) => (
              <div key={key} className={`rounded-xl border p-5 ${color}`}>
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${iconColor}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="font-black text-sm mb-0.5">
                  {t(`copy.tourismPage.culture.${key}.title`)}
                </h3>
                <p className="text-xs font-semibold opacity-70 mb-2 leading-relaxed">
                  {t(`copy.tourismPage.culture.${key}.subtitle`)}
                </p>
                <p className="text-xs leading-relaxed opacity-80">
                  {t(`copy.tourismPage.culture.${key}.body`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ── Category Page ─────────────────────────────────────────────────────────────

function TourismCategory() {
  const { t } = useTranslation('common');
  const { category } = useParams<{ category: string }>();
  const [search, setSearch] = useState('');
  const gridRef = useScrollReveal<HTMLDivElement>();

  const categories: Category[] = establishmentsData.categories;
  const establishments: Establishment[] = establishmentsData.establishments;

  const cat = categories.find(c => c.id === category);
  const colors = CATEGORY_COLORS[category ?? ''] ?? CATEGORY_COLORS.others;
  const IconComp = cat ? (ICON_MAP[cat.icon] ?? MapPin) : MapPin;

  const filtered = establishments.filter(item => {
    if (item.category !== category) return false;
    const q = search.toLowerCase();
    return (
      !q ||
      item.name.toLowerCase().includes(q) ||
      (item.description ?? '').toLowerCase().includes(q) ||
      (item.address ?? '').toLowerCase().includes(q) ||
      (item.tags ?? []).some(t => t.toLowerCase().includes(q))
    );
  });

  if (!cat) {
    return (
      <main className="grow flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-gray-500 mb-4">{t('copy.tourismPage.notFound')}</p>
          <Link
            to="/tourism"
            className="text-sm font-semibold text-primary-700 hover:text-primary-800"
          >
            {t('copy.tourismPage.viewAllCategories')}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <SEO
        title={`${t(`copy.tourismPage.categories.${cat.id}`, cat.label)} — ${t('copy.tourismPage.title')}`}
        description={`${cat.label} listings in Tanay, Rizal. Official 2026 tourism establishments.`}
        keywords={`Tanay ${cat.label.toLowerCase()}, Rizal tourism, ${cat.id}`}
      />
      <main className="grow">
        {/* Breadcrumb + Header */}
        <div className="bg-white border-b border-gray-100 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <Link to="/" className="hover:text-primary-700 transition-colors">
                {t('copy.common.home')}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link
                to="/tourism"
                className="hover:text-primary-700 transition-colors"
              >
                {t('copy.tourismPage.title')}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-semibold text-primary-700">
                {t(`copy.tourismPage.categories.${cat.id}`, cat.label)}
              </span>
            </nav>

            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-50 text-primary-700 mb-4">
              <IconComp className="h-6 w-6" />
            </div>
            <h1 className="text-4xl font-black text-gray-900 mb-2">
              {t(`copy.tourismPage.categories.${cat.id}`, cat.label)}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full ${colors.pill}`}
              >
                {t(`copy.tourismPage.categories.${cat.id}`, cat.label)}
              </span>
              <span className="text-gray-400 text-sm">
                {t(
                  filtered.length === 1
                    ? 'copy.tourismPage.establishmentOne'
                    : 'copy.tourismPage.establishmentMany',
                  { count: filtered.length }
                )}{' '}
                · Tanay, Rizal 2026
              </span>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={t('copy.tourismPage.searchPlaceholder', {
                  category: t(
                    `copy.tourismPage.categories.${cat.id}`,
                    cat.label
                  ).toLowerCase(),
                })}
                className="w-full border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Listings */}
        <section className="bg-gray-50 py-8 min-h-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {filtered.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <MapPin className="h-10 w-10 mx-auto mb-3 opacity-40" />
                <p className="font-semibold">
                  {t('copy.tourismPage.noResults')}
                </p>
                <p className="text-sm mt-1">
                  {t('copy.tourismPage.noResultsHint')}
                </p>
              </div>
            ) : (
              <div
                ref={gridRef}
                className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {filtered.map(item => (
                  <EstablishmentCard
                    key={item.name}
                    item={item}
                    cat={cat}
                    colors={colors}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <div className="bg-white border-t border-gray-100 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-end">
            <a
              href="https://www.facebook.com/tanaytourism"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
            >
              <Facebook className="h-4 w-4" />
              {t('copy.tourismPage.contactOffice')}
            </a>
          </div>
        </div>
      </main>
    </>
  );
}

// ── Establishment Card ────────────────────────────────────────────────────────

function EstablishmentCard({
  item,
  cat,
  colors,
}: {
  item: Establishment;
  cat: Category;
  colors: (typeof CATEGORY_COLORS)[string];
}) {
  const { t } = useTranslation('common');

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-primary-200 transition-all duration-200 overflow-hidden flex flex-col">
      {/* Thumbnail */}
      {item.image ? (
        <div className="w-full aspect-video overflow-hidden border-b border-gray-100">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div
          className={`w-full aspect-video flex items-center justify-center border-b border-gray-100 ${colors.placeholder}`}
        >
          {(() => {
            const IconComp = ICON_MAP[cat.icon] ?? MapPin;
            return <IconComp className={`h-14 w-14 ${colors.icon}`} />;
          })()}
        </div>
      )}

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <span
            className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-2 ${colors.pill}`}
          >
            {t(`copy.tourismPage.categories.${cat.id}`, cat.label)}
          </span>
          <h3 className="font-black text-sm leading-snug text-gray-900">
            {item.name}
          </h3>
        </div>

        {item.description && (
          <p className="text-xs text-gray-600 leading-relaxed">
            {item.description}
          </p>
        )}

        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tags.map(tag => (
              <span
                key={tag}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-1.5 pt-2 border-t border-gray-100 mt-auto">
          {item.address && (
            <span className="flex items-start gap-2 text-xs text-gray-500">
              <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-gray-400" />
              {item.address}
            </span>
          )}
          {item.contact && (
            <a
              href={`tel:${item.contact.replace(/\D/g, '')}`}
              className="flex items-center gap-2 text-xs text-primary-600 hover:text-primary-800 font-semibold transition-colors"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              {item.contact}
            </a>
          )}
          {item.email && (
            <a
              href={`mailto:${item.email}`}
              className="flex items-center gap-2 text-xs text-primary-600 hover:text-primary-800 font-semibold transition-colors"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              {item.email}
            </a>
          )}
          {item.facebook && (
            <a
              href={item.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-blue-600 hover:text-blue-800 font-semibold transition-colors"
            >
              <Facebook className="h-3.5 w-3.5 shrink-0" />
              {t('copy.tourismPage.facebookPage')}
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          )}
          {item.website && item.website !== '#' && (
            <a
              href={item.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-primary-600 hover:text-primary-800 font-semibold transition-colors"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" />
              {t('copy.tourismPage.visitWebsite')}
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Router ────────────────────────────────────────────────────────────────────

export default function Tourism() {
  const { category } = useParams<{ category: string }>();
  return category ? <TourismCategory /> : <TourismIndex />;
}
