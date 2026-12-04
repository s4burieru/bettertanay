import { Link } from 'react-router-dom';
import {
  Home,
  Briefcase,
  Building2,
  BarChart3,
  Shield,
  MapPin,
  Phone,
  Map,
  ChevronRight,
} from 'lucide-react';
import SEO from '../components/seo/SEO';
import { serviceCategories as servicesData } from '../data/yamlLoader';
import { useTranslation } from 'react-i18next';

interface Category {
  category: string;
  slug: string;
}

const SECTIONS = [
  {
    icon: Home,
    labelKey: 'copy.sitemapPage.sections.home',
    label: 'Home',
    href: '/',
    children: [],
  },
  {
    icon: Briefcase,
    labelKey: 'copy.sitemapPage.sections.services',
    label: 'Services',
    href: '/services',
    children: (servicesData.categories as Category[]).map(c => ({
      label: c.category,
      labelKey: `services.categories.${c.slug}.name`,
      href: `/services/${c.slug}`,
    })),
  },
  {
    icon: Building2,
    labelKey: 'copy.sitemapPage.sections.government',
    label: 'Government',
    href: '/government',
    children: [
      {
        label: 'Departments & Officials',
        labelKey: 'copy.sitemapPage.children.departments',
        href: '/government/departments',
      },
      {
        label: 'Legislative (Municipal Council)',
        labelKey: 'copy.sitemapPage.children.legislative',
        href: '/government/legislative',
      },
      {
        label: 'Local Officials Directory',
        labelKey: 'copy.sitemapPage.children.localOfficials',
        href: '/government/departments/officials',
      },
    ],
  },
  {
    icon: Shield,
    labelKey: 'copy.sitemapPage.sections.transparency',
    label: 'Transparency',
    href: '/transparency',
    children: [
      {
        label: 'Full Disclosure Policy',
        labelKey: 'copy.sitemapPage.children.fullDisclosure',
        href: '/transparency',
      },
      {
        label: 'Transparency Documents',
        labelKey: 'copy.sitemapPage.children.transparencyDocs',
        href: '/government/transparency-documents',
      },
      {
        label: 'Reports & Statistics',
        labelKey: 'copy.sitemapPage.children.reports',
        href: '/government/reports-and-statistics',
      },
    ],
  },
  {
    icon: BarChart3,
    labelKey: 'copy.sitemapPage.sections.statistics',
    label: 'Statistics',
    href: '/statistics',
    children: [
      {
        label: 'Municipal Profile',
        labelKey: 'copy.sitemapPage.children.municipalProfile',
        href: '/statistics',
      },
      {
        label: 'Barangay Data',
        labelKey: 'copy.sitemapPage.children.barangayData',
        href: '/statistics',
      },
    ],
  },
  {
    icon: MapPin,
    labelKey: 'copy.sitemapPage.sections.tourism',
    label: 'Tourism',
    href: '/tourism',
    children: [
      {
        label: 'Heritage Sites',
        labelKey: 'copy.sitemapPage.children.heritageSites',
        href: '/tourism/heritage',
      },
      {
        label: 'Resorts',
        labelKey: 'copy.sitemapPage.children.resorts',
        href: '/tourism/resorts',
      },
      {
        label: 'Farms & Agri-Eco',
        labelKey: 'copy.sitemapPage.children.farms',
        href: '/tourism/farms',
      },
      {
        label: 'Events & Accommodations',
        labelKey: 'copy.sitemapPage.children.events',
        href: '/tourism/events',
      },
      {
        label: 'Restaurants & Cafés',
        labelKey: 'copy.sitemapPage.children.restaurants',
        href: '/tourism/restaurants',
      },
      {
        label: 'Adventure & Eco',
        labelKey: 'copy.sitemapPage.children.adventure',
        href: '/tourism/adventure',
      },
    ],
  },
  {
    icon: Phone,
    labelKey: 'copy.sitemapPage.sections.contact',
    label: 'Contact',
    href: '/#contact',
    children: [],
  },
  {
    icon: Map,
    labelKey: 'copy.sitemapPage.sections.quickLinks',
    label: 'Quick Links',
    href: '#',
    children: [
      {
        label: 'About the Portal',
        labelKey: 'copy.sitemapPage.children.aboutPortal',
        href: '/about',
      },
      {
        label: 'Accessibility',
        labelKey: 'copy.sitemapPage.children.accessibility',
        href: '/accessibility',
      },
      {
        label: 'Freedom of Information',
        labelKey: 'copy.sitemapPage.children.foi',
        href: 'https://www.foi.gov.ph',
      },
      {
        label: 'Open Data PH',
        labelKey: 'copy.sitemapPage.children.openData',
        href: 'https://data.gov.ph',
      },
    ],
  },
];

export default function Sitemap() {
  const { t } = useTranslation('common');

  return (
    <>
      <SEO
        title={t('copy.sitemapPage.seoTitle')}
        description={t('copy.sitemapPage.seoDescription')}
        keywords="sitemap, Tanay Rizal, Tanay portal, navigation, LGU Tanay, Rizal municipality, local government"
      />

      {/* Header */}
      <div className="bg-primary-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-primary-300 text-xs font-bold uppercase tracking-widest mb-2">
            BetterTanay
          </p>
          <h1 className="text-4xl font-black mb-2">
            {t('copy.sitemapPage.title')}
          </h1>
          <p className="text-primary-200 text-sm max-w-xl">
            {t('copy.sitemapPage.subtitle')}
          </p>
        </div>
      </div>

      {/* Sections */}
      <main className="bg-gray-50 py-12 grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTIONS.map(section => {
              const Icon = section.icon;
              return (
                <div
                  key={t(section.labelKey, section.label)}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    {section.href.startsWith('http') || section.href === '#' ? (
                      <span className="font-black text-gray-900 text-base">
                        {t(section.labelKey, section.label)}
                      </span>
                    ) : (
                      <Link
                        to={section.href}
                        className="font-black text-gray-900 text-base hover:text-primary-700 transition-colors"
                      >
                        {t(section.labelKey, section.label)}
                      </Link>
                    )}
                  </div>

                  {section.children.length > 0 && (
                    <ul className="space-y-1.5 border-t border-gray-50 pt-3">
                      {section.children.map(child => (
                        <li key={child.label}>
                          {child.href.startsWith('http') ? (
                            <a
                              href={child.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-primary-700 transition-colors"
                            >
                              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                              {t(child.labelKey ?? child.label, child.label)}
                            </a>
                          ) : (
                            <Link
                              to={child.href}
                              className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-primary-700 transition-colors"
                            >
                              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                              {t(child.labelKey ?? child.label, child.label)}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}
