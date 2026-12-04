import {
  BarChart3,
  Users,
  MapPin,
  Building2,
  Map,
  TrendingUp,
  FileText,
  ExternalLink,
  Trophy,
  Lightbulb,
  Shield,
  Zap,
  Globe,
} from 'lucide-react';
import SEO from '../components/seo/SEO';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import { useTranslation } from 'react-i18next';

const STATS = [
  {
    icon: Users,
    value: '139,420',
    labelKey: 'copy.statisticsPage.stats.population.label',
    descKey: 'copy.statisticsPage.stats.population.desc',
  },
  {
    icon: MapPin,
    value: '20',
    labelKey: 'copy.statisticsPage.stats.barangays.label',
    descKey: 'copy.statisticsPage.stats.barangays.desc',
  },
  {
    icon: Map,
    value: '200.00',
    suffix: ' km²',
    labelKey: 'copy.statisticsPage.stats.area.label',
    descKey: 'copy.statisticsPage.stats.area.desc',
  },
  {
    icon: Building2,
    value: '1',
    suffix: 'st Class',
    labelKey: 'copy.statisticsPage.stats.classification.label',
    descKey: 'copy.statisticsPage.stats.classification.desc',
  },
  {
    icon: TrendingUp,
    value: '3.60',
    suffix: '%',
    labelKey: 'copy.statisticsPage.stats.growth.label',
    descKey: 'copy.statisticsPage.stats.growth.desc',
  },
  {
    icon: Users,
    value: '69,466',
    labelKey: 'copy.statisticsPage.stats.voters.label',
    descKey: 'copy.statisticsPage.stats.voters.desc',
  },
  {
    icon: Map,
    value: '10.5',
    suffix: ' m',
    labelKey: 'copy.statisticsPage.stats.elevation.label',
    descKey: 'copy.statisticsPage.stats.elevation.desc',
  },
  {
    icon: Trophy,
    value: '76',
    suffix: 'th',
    labelKey: 'copy.statisticsPage.stats.cmciRank.label',
    descKey: 'copy.statisticsPage.stats.cmciRank.desc',
  },
];

const CMCI_PILLARS = [
  {
    icon: Zap,
    labelKey: 'copy.statisticsPage.pillars.economicDynamism',
    rank: '66th',
    score: '4.209',
    color: 'text-yellow-700 bg-yellow-50 border-yellow-200',
    iconColor: 'text-yellow-600 bg-yellow-100',
    highlights: [
      'Safety Compliant Business: 9th',
      'Financial Deepening: 14th',
      'Local Economy Growth: 64th',
    ],
  },

  {
    icon: Building2,
    labelKey: 'copy.statisticsPage.pillars.governmentEfficiency',
    rank: '66th',
    score: '9.2674',
    color: 'text-blue-700 bg-blue-50 border-blue-200',
    iconColor: 'text-blue-600 bg-blue-100',
    highlights: [
      'ARTA Citizens Charter: 1st',
      'Getting Business Permits: 1st',
      'Compliance to National Directives: 4th',
    ],
  },

  {
    icon: Globe,
    labelKey: 'copy.statisticsPage.pillars.infrastructure',
    rank: '35th',
    score: '3.2366',
    color: 'text-purple-700 bg-purple-50 border-purple-200',
    iconColor: 'text-purple-600 bg-purple-100',
    highlights: [
      'Information Technology Capacity: 13th',
      'Education: 18th',
      'Transportation Vehicles: 26th',
    ],
  },

  {
    icon: Shield,
    labelKey: 'copy.statisticsPage.pillars.resiliency',
    rank: '69th',
    score: '11.6864',
    color: 'text-green-700 bg-green-50 border-green-200',
    iconColor: 'text-green-600 bg-green-100',
    highlights: [
      'Local Risk Assessments: 1st',
      'Utilities: 2nd',
      'Land Use Plan: 4th',
    ],
  },

  {
    icon: Lightbulb,
    labelKey: 'copy.statisticsPage.pillars.innovation',
    rank: '57th',
    score: '7.5023',
    color: 'text-orange-700 bg-orange-50 border-orange-200',
    iconColor: 'text-orange-600 bg-orange-100',
    highlights: [
      'ICT Plan: 1st',
      'E-BPLS Software: 1st',
      'Online Payment Facilities: 1st',
    ],
  },
];

const RESOURCES = [
  {
    label: 'Philippine Statistics Authority',
    href: 'https://psa.gov.ph',
    descKey: 'copy.statisticsPage.resourceDescs.psa',
  },
  {
    label: 'PhilAtlas – Tanay',
    href: 'https://www.philatlas.com/luzon/r04a/rizal/tanay.html',
    descKey: 'copy.statisticsPage.resourceDescs.philatlas',
  },
  {
    label: 'DTI CMCI Profile – Tanay',
    href: 'https://cmci.dti.gov.ph/lgu-profile.php?lgu=Tanay',
    descKey: 'copy.statisticsPage.resourceDescs.dti',
  },
  {
    label: 'Open Data Philippines',
    href: 'https://data.gov.ph',
    descKey: 'copy.statisticsPage.resourceDescs.openData',
  },
  {
    label: 'BLGF – Local Finance',
    href: 'https://blgf.gov.ph',
    descKey: 'copy.statisticsPage.resourceDescs.blgf',
  },
];

export default function Statistics() {
  const { t } = useTranslation('common');

  return (
    <>
      <SEO
        title={t('copy.statisticsPage.seoTitle')}
        description={t('copy.statisticsPage.seoDescription')}
        keywords="Tanay statistics, Rizal demographics, population data, municipality profile, CMCI"
      />
      <main className="grow">
        {/* Page Header */}
        <div
          className="relative text-white py-16 overflow-hidden"
          style={{
            backgroundColor: '#003087',
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <div
              className="flex items-center justify-center gap-2 mb-2 w-fit mx-auto px-3 py-1.5 rounded-full"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.12)' }}
            >
              <BarChart3 className="h-5 w-5 text-blue-100" />
              <span className="text-blue-100 text-xs font-medium uppercase tracking-widest">
                {t('copy.statisticsPage.eyebrow')}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-3">
              {t('copy.statisticsPage.title')}
            </h1>
            <p className="text-blue-100 text-lg max-w-xl mx-auto">
              {t('copy.statisticsPage.subtitle')}
            </p>
          </div>
        </div>

        {/* Municipality Profile */}
        <section className="bg-white py-12 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-black text-gray-900">
                  {t('copy.statisticsPage.municipalProfile')}
                </h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  Mayor Rex Manuel C. Tanjuatco · M.H. Del Pilar Street, Plaza
                  Aldea, Tanay, Rizal 1980 · Tel: (02) 8924-7174
                </p>
              </div>
              <a
                href="https://cmci.dti.gov.ph/lgu-profile.php?lgu=Tanay"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800 transition-colors"
              >
                DTI CMCI Profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {STATS.map(({ icon: Icon, value, suffix, labelKey, descKey }) => (
                <div
                  key={labelKey}
                  className="bg-gray-50 rounded-xl p-5 border border-gray-100 border-t-5 border-t-primary-700 hover:shadow-md transition-shadow"
                >
                  <div className="bg-primary-100 text-primary-700 w-9 h-9 rounded-lg flex items-center justify-center mb-3">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="text-xl font-black text-gray-900 leading-tight mb-1">
                    <AnimatedNumber
                      value={value}
                      startFromPercent={50}
                      className="inline-block"
                    />
                    {suffix}
                  </div>
                  <div className="text-sm font-semibold text-gray-800 mb-0.5">
                    {t(labelKey)}
                  </div>
                  <div className="text-xs text-gray-500">{t(descKey)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CMCI 2024 */}
        <section className="bg-gray-50 py-12 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <h2 className="text-xl font-black text-gray-900">
                  {t('copy.statisticsPage.cmciTitle')}
                </h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  Cities &amp; Municipalities Competitiveness Index · 149th
                  overall out of 509 municipalities (1st–2nd Class)
                </p>
              </div>
              <a
                href="https://cmci.dti.gov.ph/lgu-profile.php?lgu=Indang"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800 transition-colors"
              >
                {t('copy.statisticsPage.fullProfile')}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Innovation callout */}
            <div className="bg-orange-50 border border-orange-200 rounded-xl px-5 py-4 mb-6 flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-orange-800">
                  {t('copy.statisticsPage.calloutTitle')}
                </p>
                <p className="text-xs text-orange-700 mt-0.5">
                  {t('copy.statisticsPage.calloutDesc')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CMCI_PILLARS.map(
                ({
                  icon: Icon,
                  labelKey,
                  rank,
                  score,
                  color,
                  iconColor,
                  highlights,
                }) => (
                  <div
                    key={labelKey}
                    className={`rounded-xl border p-5 ${color}`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${iconColor}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-black text-sm leading-tight">
                          {t(labelKey)}
                        </div>
                        <div className="text-xs opacity-70 font-medium">
                          {t('copy.statisticsPage.score', { score })}
                        </div>
                      </div>
                      <div className="ml-auto text-right">
                        <div className="text-lg font-black leading-none">
                          {rank}
                        </div>
                        <div className="text-xs opacity-60">
                          {t('copy.statisticsPage.rank')}
                        </div>
                      </div>
                    </div>
                    <ul className="space-y-1">
                      {highlights.map(h => (
                        <li
                          key={h}
                          className="text-xs opacity-80 flex items-start gap-1.5"
                        >
                          <span className="mt-1 w-1 h-1 rounded-full bg-current shrink-0 opacity-60" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* Barangay list */}
        <section className="bg-white py-12 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl font-black text-gray-900 mb-2">
              {t('copy.statisticsPage.barangaysTitle')}
            </h2>

            <p className="text-sm text-gray-500 mb-6">
              {t('copy.statisticsPage.barangaysDesc')}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                ['Cayabu', '1,013'],
                ['Cuyambay', '4,112'],
                ['Daraitan', '5,743'],
                ['Katipunan-Bayan (Poblacion)', '6,100'],
                ['Kaybuto (Poblacion)', '9,166'],
                ['Laiban', '2,425'],
                ['Mag-Ampon (Poblacion)', '1,989'],
                ['Mamuyao', '919'],
                ['Pinagkamaligan (Poblacion)', '3,629'],
                ['Plaza Aldea (Poblacion)', '33,322'],
                ['Sampaloc', '31,000'],
                ['San Andres', '1,477'],
                ['San Isidro (Poblacion)', '3,288'],
                ['Santa Inez', '2,460'],
                ['Santo Niño', '1,549'],
                ['Tabing Ilog (Poblacion)', '1,891'],
                ['Tandang Kutyo (Poblacion)', '21,243'],
                ['Tinucan', '1,230'],
                ['Wawa (Poblacion)', '8,394'],
                ['Madilay-dilay', '2,842'],
              ].map(([name, pop]) => (
                <div
                  key={name}
                  className="bg-gray-50 rounded-lg border border-gray-100 p-5 hover:border-primary-200 transition-colors"
                >
                  <div className="text-sm font-semibold text-gray-800 leading-tight">
                    {name}
                  </div>

                  <div className="text-sm text-primary-600 font-bold mt-1">
                    <AnimatedNumber
                      value={pop}
                      startFromPercent={50}
                      className="inline-block"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Data Sources */}
        <section className="bg-gray-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl font-black text-gray-900 mb-6">
              {t('copy.statisticsPage.dataSourcesTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {RESOURCES.map(r => (
                <a
                  key={r.label}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md hover:border-primary-200 transition-all group"
                >
                  <FileText className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-gray-900 group-hover:text-primary-700 transition-colors">
                      {r.label}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {t(r.descKey)}
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-gray-400 shrink-0 mt-0.5" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Back link */}
      </main>
    </>
  );
}
