import { Eye, ExternalLink, ShieldCheck } from 'lucide-react';
import SEO from '../components/seo/SEO';
import DPWHProjects from '../components/transparency/DPWHProjects';
import { useTranslation } from 'react-i18next';

const EXTERNAL = [
  {
    label: 'Freedom of Information',
    href: 'https://www.foi.gov.ph',
    descKey: 'copy.transparencyPage.externalDescs.foi',
  },
  {
    label: 'PhilGEPS',
    href: 'https://www.philgeps.gov.ph',
    descKey: 'copy.transparencyPage.externalDescs.philgeps',
  },
  {
    label: 'Open Data Philippines',
    href: 'https://data.gov.ph',
    descKey: 'copy.transparencyPage.externalDescs.openData',
  },
  {
    label: 'BLGF – Local Finance',
    href: 'https://blgf.gov.ph',
    descKey: 'copy.transparencyPage.externalDescs.blgf',
  },
  {
    label: 'COA – Audit Reports',
    href: 'https://www.coa.gov.ph',
    descKey: 'copy.transparencyPage.externalDescs.coa',
  },
  {
    label: 'DBM – Budget',
    href: 'https://www.dbm.gov.ph',
    descKey: 'copy.transparencyPage.externalDescs.dbm',
  },
];

export default function Transparency() {
  const { t } = useTranslation('common');

  return (
    <>
      <SEO
        title={t('copy.transparencyPage.seoTitle')}
        description={t('copy.transparencyPage.seoDescription')}
        keywords="Tanay transparency, budget, FOI, public documents, accountability, Cavite"
      />
      <main className="grow">
        {/* Page Header */}
        <div
          className="relative text-white py-12 sm:py-16 overflow-hidden"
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
              <Eye className="h-5 w-5 text-blue-100" />
              <span className="text-blue-100 text-xs font-medium uppercase tracking-widest whitespace-nowrap">
                {t('copy.transparencyPage.eyebrow')}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-3">
              {t('copy.transparencyPage.title')}
            </h1>
            <p className="text-blue-100 text-lg max-w-xl mx-auto">
              {t('copy.transparencyPage.subtitle')}
            </p>
          </div>
        </div>

        {/* Commitment banner */}
        <section className="bg-primary-50 border-b border-primary-100 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <ShieldCheck className="h-8 w-8 text-primary-600 shrink-0" />
            <div>
              <h2 className="font-black text-gray-900 text-base">
                {t('copy.transparencyPage.commitmentTitle')}
              </h2>
              <p className="text-sm text-gray-600 mt-0.5">
                {t('copy.transparencyPage.commitmentDesc')}
              </p>
            </div>
          </div>
        </section>

        {/* DPWH Infrastructure Projects */}
        <DPWHProjects />

        {/* External links */}
        <section className="bg-gray-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl font-black text-gray-900 mb-6">
              {t('copy.transparencyPage.externalTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {EXTERNAL.map(r => (
                <a
                  key={r.label}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md hover:border-primary-200 transition-all group"
                >
                  <ExternalLink className="h-4 w-4 text-primary-500 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-gray-900 group-hover:text-primary-700 transition-colors">
                      {r.label}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {t(r.descKey)}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
