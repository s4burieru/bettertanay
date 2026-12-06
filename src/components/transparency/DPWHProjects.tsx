import { useState, useMemo, useEffect, Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Search,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Building2,
  Route,
  Droplets,
  HardHat,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  FileSearch,
  BarChart3,
  Filter,
} from 'lucide-react';

interface DPWHProject {
  contractId: string;
  description: string;
  category: string;
  status: string;
  budget: number;
  amountPaid: number;
  progress: number;
  location: { province: string; region: string };
  contractor: string;
  startDate: string | null;
  completionDate: string | null;
  infraYear: string;
  programName: string;
  sourceOfFunds: string;
}

interface DPWHData {
  fetchedAt: string;
  summary: {
    totalProjects: number;
    completed: number;
    ongoing: number;
    notStarted: number;
    forProcurement: number;
    terminated: number;
    totalBudget: number;
  };
  projects: DPWHProject[];
}

const STATUS_COLORS: Record<string, string> = {
  Completed: 'bg-green-100 text-green-800 border-green-200',
  'On-Going': 'bg-blue-100 text-blue-800 border-blue-200',
  'Not Started': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Not Yet Started': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'For Procurement': 'bg-purple-100 text-purple-800 border-purple-200',
  Terminated: 'bg-red-100 text-red-800 border-red-200',
};

const STATUS_ICONS: Record<string, typeof CheckCircle2> = {
  Completed: CheckCircle2,
  'On-Going': HardHat,
  'Not Started': Clock,
  'Not Yet Started': Clock,
  'For Procurement': FileSearch,
  Terminated: XCircle,
};

const CATEGORY_ICONS: Record<string, typeof Building2> = {
  Roads: Route,
  Bridges: Route,
  'Flood Control and Drainage': Droplets,
  'Buildings and Facilities': Building2,
  'Water Provision and Storage': Droplets,
};

// Shortened display names for very long raw category values.
// Filtering still uses the original raw value; this only shortens the label.
const CATEGORY_LABELS: Record<string, string> = {
  'Buildings: Construction - without Piles - Low Rise - Concrete (Frame) (1 to 5 Storeys)':
    'Buildings: Construction - Low Rise Frame',
  'Roads: Construction - Drainage (e.g. Reinforced Concrete Pipe Culvert, Reinforced Concrete Box Culvert)':
    'Roads: Construction - Drainage',
  'Roads: Construction - Slope Protection using Structural Measures (e.g. Revetment, Retaining Structures, Rock Netting, Concrete Crib, Shotcrete, MSE Walls, Gabions, Riprap, Masonry)':
    'Roads: Construction - Slope Protection',
};

const MAX_CATEGORY_LABEL_LENGTH = 40;

function getCategoryLabel(category: string): string {
  const mapped = CATEGORY_LABELS[category];
  if (mapped) return mapped;
  // Drop trailing "(e.g. ...)" examples, then hard-truncate anything still long.
  let label = category.replace(/\s*\(e\.g\..*\)\s*$/i, '').trim();
  if (label.length > MAX_CATEGORY_LABEL_LENGTH) {
    label = `${label.slice(0, MAX_CATEGORY_LABEL_LENGTH - 1).trimEnd()}…`;
  }
  return label;
}

function formatCurrency(amount: number): string {
  if (amount >= 1e9) return `₱${(amount / 1e9).toFixed(2)}B`;
  if (amount >= 1e6) return `₱${(amount / 1e6).toFixed(2)}M`;
  if (amount >= 1e3) return `₱${(amount / 1e3).toFixed(1)}K`;
  return `₱${amount.toFixed(2)}`;
}

function getCategoryIcon(category: string) {
  for (const [key, Icon] of Object.entries(CATEGORY_ICONS)) {
    if (category.includes(key)) return Icon;
  }
  return Building2;
}

function getStatusIcon(status: string) {
  return STATUS_ICONS[status] || CheckCircle2;
}

export default function DPWHProjects() {
  const { t } = useTranslation('common');
  const [data, setData] = useState<DPWHData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [sortField, setSortField] = useState<keyof DPWHProject>('infraYear');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const perPage = 10;

  // Load data
  useEffect(() => {
    fetch('/data/dpwh-tanay-projects.json')
      .then(r => r.json())
      .then((d: DPWHData) => {
        setData(d);
        setLoading(false);
      })
      .catch(e => {
        setError(e.message);
        setLoading(false);
      });
  }, []);

  // Extract unique categories and years
  const categories = useMemo(() => {
    if (!data) return [];
    const cats = new Set(data.projects.map(p => p.category));
    return ['All', ...Array.from(cats).sort()];
  }, [data]);

  const years = useMemo(() => {
    if (!data) return [];
    const yrs = new Set(data.projects.map(p => p.infraYear));
    return ['All', ...Array.from(yrs).sort()];
  }, [data]);

  // Filter and sort
  const filtered = useMemo(() => {
    if (!data) return [];
    let items = [...data.projects];

    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        p =>
          p.description.toLowerCase().includes(q) ||
          p.contractId.toLowerCase().includes(q) ||
          p.contractor.toLowerCase().includes(q) ||
          p.location.province.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'All') {
      items = items.filter(p => p.status === statusFilter);
    }
    if (categoryFilter !== 'All') {
      items = items.filter(p => p.category === categoryFilter);
    }
    if (yearFilter !== 'All') {
      items = items.filter(p => p.infraYear === yearFilter);
    }

    items.sort((a, b) => {
      const aVal = a[sortField] ?? '';
      const bVal = b[sortField] ?? '';
      const cmp =
        typeof aVal === 'number'
          ? aVal - (bVal as number)
          : String(aVal).localeCompare(String(bVal));
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return items;
  }, [
    data,
    search,
    statusFilter,
    categoryFilter,
    yearFilter,
    sortField,
    sortDir,
  ]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  function toggleSort(field: keyof DPWHProject) {
    if (sortField === field) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
    setPage(1);
  }

  function SortHeader({
    field,
    children,
  }: {
    field: keyof DPWHProject;
    children: React.ReactNode;
  }) {
    const active = sortField === field;
    return (
      <th
        className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 select-none"
        onClick={() => toggleSort(field)}
      >
        <div className="flex items-center gap-1">
          {children}
          {active &&
            (sortDir === 'asc' ? (
              <ChevronUp className="h-3 w-3" />
            ) : (
              <ChevronDown className="h-3 w-3" />
            ))}
        </div>
      </th>
    );
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600" />
          <span className="ml-3 text-gray-500">{t('copy.dpwh.loading')}</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <AlertTriangle className="h-8 w-8 text-red-500 mx-auto mb-2" />
          <p className="text-red-700 font-medium">
            {t('copy.dpwh.loadFailed')}
          </p>
          <p className="text-red-500 text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { summary } = data;

  return (
    <section className="bg-white py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex items-start sm:items-center gap-3 mb-2">
          <Building2 className="h-6 w-6 text-primary-600 shrink-0" />
          <h2 className="text-xl font-black text-gray-900 min-w-0">
            {t('copy.dpwh.title')}
          </h2>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          {t('copy.dpwh.dataSourcedFrom')}{' '}
          <a
            href="https://transparency.dpwh.gov.ph"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline inline-flex items-center gap-1"
          >
            transparency.dpwh.gov.ph <ExternalLink className="h-3 w-3" />
          </a>
          . {t('copy.dpwh.lastUpdated')}{' '}
          {new Date(data.fetchedAt).toLocaleDateString('en-PH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 mb-8">
          <div className="bg-gray-50 rounded-xl p-3 sm:p-4 border border-gray-100">
            <div className="text-xl sm:text-2xl font-black text-gray-900">
              {summary.totalProjects}
            </div>
            <div className="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1 leading-tight">
              {t('copy.dpwh.totalProjects')}
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-3 sm:p-4 border border-green-100">
            <div className="text-xl sm:text-2xl font-black text-green-700">
              {summary.completed}
            </div>
            <div className="text-[10px] sm:text-xs text-green-600 mt-0.5 sm:mt-1 leading-tight">
              {t('copy.dpwh.completed')}
            </div>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 sm:p-4 border border-blue-100">
            <div className="text-xl sm:text-2xl font-black text-blue-700">
              {summary.ongoing}
            </div>
            <div className="text-[10px] sm:text-xs text-blue-600 mt-0.5 sm:mt-1 leading-tight">
              {t('copy.dpwh.ongoing')}
            </div>
          </div>
          <div className="bg-purple-50 rounded-xl p-3 sm:p-4 border border-purple-100">
            <div className="text-xl sm:text-2xl font-black text-purple-700">
              {summary.forProcurement}
            </div>
            <div className="text-[10px] sm:text-xs text-purple-600 mt-0.5 sm:mt-1 leading-tight">
              {t('copy.dpwh.forProcurement')}
            </div>
          </div>
          <div className="bg-yellow-50 rounded-xl p-3 sm:p-4 border border-yellow-100">
            <div className="text-xl sm:text-2xl font-black text-yellow-700">
              {summary.notStarted}
            </div>
            <div className="text-[10px] sm:text-xs text-yellow-600 mt-0.5 sm:mt-1 leading-tight">
              {t('copy.dpwh.notStarted')}
            </div>
          </div>
          <div className="bg-indigo-50 rounded-xl p-3 sm:p-4 border border-indigo-100">
            <div className="text-xl sm:text-2xl font-black text-indigo-700">
              {formatCurrency(summary.totalBudget)}
            </div>
            <div className="text-[10px] sm:text-xs text-indigo-600 mt-0.5 sm:mt-1 leading-tight">
              {t('copy.dpwh.totalBudget')}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:flex-wrap lg:items-center gap-2 sm:gap-3 mb-6">
          {/* Search */}
          <div className="relative w-full lg:w-auto lg:flex-1 lg:min-w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder={t('copy.dpwh.searchPlaceholder')}
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            />
          </div>

          {/* Filter dropdowns: always in a row, never stacked */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full lg:flex lg:w-auto">
            <div className="relative w-full min-w-0 lg:w-40">
              <select
                value={statusFilter}
                onChange={e => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full min-w-0 appearance-none text-xs sm:text-sm border border-gray-200 rounded-lg pl-2 pr-8 sm:pl-3 sm:pr-9 py-2 focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="All">{t('copy.dpwh.allStatuses')}</option>
                <option value="Completed">
                  {t('copy.dpwh.statuses.Completed')}
                </option>
                <option value="On-Going">
                  {t('copy.dpwh.statuses.On-Going')}
                </option>
                <option value="For Procurement">
                  {t('copy.dpwh.statuses.For Procurement')}
                </option>
                <option value="Not Started">
                  {t('copy.dpwh.statuses.Not Started')}
                </option>
                <option value="Not Yet Started">
                  {t('copy.dpwh.statuses.Not Yet Started')}
                </option>
                <option value="Terminated">
                  {t('copy.dpwh.statuses.Terminated')}
                </option>
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 pr-1 text-gray-400"
              />
            </div>
            <div className="relative w-full min-w-0 lg:w-48">
              <select
                value={categoryFilter}
                onChange={e => {
                  setCategoryFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full min-w-0 appearance-none text-xs sm:text-sm border border-gray-200 rounded-lg pl-2 pr-8 sm:pl-3 sm:pr-9 py-2 focus:ring-2 focus:ring-primary-500 outline-none"
              >
                {categories.map(c => (
                  <option key={c} value={c} title={c}>
                    {c === 'All'
                      ? t('copy.dpwh.allCategories')
                      : getCategoryLabel(c)}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 pr-1 text-gray-400"
              />
            </div>
            <div className="relative w-full min-w-0 lg:w-32">
              <select
                value={yearFilter}
                onChange={e => {
                  setYearFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full min-w-0 appearance-none text-xs sm:text-sm border border-gray-200 rounded-lg pl-2 pr-8 sm:pl-3 sm:pr-9 py-2 focus:ring-2 focus:ring-primary-500 outline-none"
              >
                {years.map(y => (
                  <option key={y} value={y}>
                    {y === 'All' ? t('copy.dpwh.allYears') : y}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 pr-1 text-gray-400"
              />
            </div>
          </div>

          {/* Result count */}
          <div className="flex items-center text-sm text-gray-500 px-1 whitespace-nowrap lg:ml-auto">
            <Filter className="h-4 w-4 mr-1 shrink-0" />
            <span>
              {filtered.length} of {summary.totalProjects}
            </span>
          </div>
        </div>

        {/* Mobile sort control */}
        <div className="lg:hidden flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider shrink-0">
            {t('copy.dpwh.sort')}
          </span>
          <select
            value={sortField}
            onChange={e => {
              setSortField(e.target.value as keyof DPWHProject);
              setPage(1);
            }}
            className="flex-1 min-w-0 text-sm border border-gray-200 rounded-lg pl-3 pr-8 py-2 focus:ring-2 focus:ring-primary-500 outline-none"
          >
            <option value="infraYear">{t('copy.dpwh.fields.year')}</option>
            <option value="contractId">
              {t('copy.dpwh.fields.contractId')}
            </option>
            <option value="description">
              {t('copy.dpwh.fields.description')}
            </option>
            <option value="status">{t('copy.dpwh.fields.status')}</option>
            <option value="budget">{t('copy.dpwh.fields.budget')}</option>
            <option value="progress">{t('copy.dpwh.fields.progress')}</option>
            <option value="contractor">
              {t('copy.dpwh.fields.contractor')}
            </option>
          </select>
          <button
            onClick={() => setSortDir(d => (d === 'asc' ? 'desc' : 'asc'))}
            className="flex items-center gap-1 px-3 py-2 text-xs font-medium border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shrink-0"
            aria-label={t('copy.dpwh.toggleSort')}
          >
            {sortDir === 'asc' ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
            <span>
              {sortDir === 'asc' ? t('copy.dpwh.asc') : t('copy.dpwh.desc')}
            </span>
          </button>
        </div>

        {/* Mobile project cards */}
        <div className="lg:hidden flex flex-col gap-3">
          {paginated.map(project => {
            const StatusIcon = getStatusIcon(project.status);
            const CatIcon = getCategoryIcon(project.category);
            const isExpanded = expandedRow === project.contractId;
            return (
              <article
                key={project.contractId}
                onClick={() =>
                  setExpandedRow(isExpanded ? null : project.contractId)
                }
                className="bg-white rounded-xl border border-gray-200 p-4 hover:border-primary-200 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-primary-700 font-medium">
                      {project.contractId}
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900 mt-0.5 leading-snug line-clamp-2">
                      {project.description}
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border shrink-0 ${
                      STATUS_COLORS[project.status] ||
                      'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <StatusIcon className="h-3 w-3" />
                    {project.status}
                  </span>
                </div>

                <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                  <div className="min-w-0">
                    <dt className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      {t('copy.dpwh.fields.category')}
                    </dt>
                    <dd className="text-gray-700 mt-0.5 flex items-center gap-1">
                      <CatIcon className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                      <span className="line-clamp-1">{project.category}</span>
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      {t('copy.dpwh.fields.budget')}
                    </dt>
                    <dd className="text-gray-700 mt-0.5 font-medium">
                      {formatCurrency(project.budget)}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      {t('copy.dpwh.fields.progress')}
                    </dt>
                    <dd className="mt-0.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              project.progress === 100
                                ? 'bg-green-500'
                                : project.progress > 50
                                  ? 'bg-blue-500'
                                  : 'bg-yellow-500'
                            }`}
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">
                          {project.progress}%
                        </span>
                      </div>
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      {t('copy.dpwh.fields.year')}
                    </dt>
                    <dd className="text-gray-700 mt-0.5">
                      {project.infraYear}
                    </dd>
                  </div>
                  <div className="col-span-2 min-w-0">
                    <dt className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      {t('copy.dpwh.fields.contractor')}
                    </dt>
                    <dd
                      className="text-gray-700 mt-0.5 line-clamp-1"
                      title={project.contractor}
                    >
                      {project.contractor}
                    </dd>
                  </div>
                </dl>

                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                    <div>
                      <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                        {t('copy.dpwh.fields.program')}
                      </span>
                      <p className="text-gray-700 mt-0.5 text-xs">
                        {project.programName || '\u2014'}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                        {t('copy.dpwh.fields.sourceOfFunds')}
                      </span>
                      <p className="text-gray-700 mt-0.5 text-xs">
                        {project.sourceOfFunds || '\u2014'}
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-3 flex items-center justify-center gap-1 text-xs font-semibold text-primary-600">
                  {isExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                  <span className="uppercase tracking-wider text-[10px]">
                    {isExpanded
                      ? t('copy.dpwh.hideDetails')
                      : t('copy.dpwh.viewDetails')}
                  </span>
                </div>
              </article>
            );
          })}
          {paginated.length === 0 && (
            <div className="bg-white rounded-xl border border-gray-200 py-12 text-center text-gray-500">
              <BarChart3 className="h-8 w-8 mx-auto mb-2 text-gray-300" />
              {t('copy.dpwh.noMatches')}
            </div>
          )}
        </div>

        {/* Table (lg and up) */}
        <div className="hidden lg:block overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full table-fixed divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <SortHeader field="contractId">
                  {t('copy.dpwh.fields.contractId')}
                </SortHeader>
                <SortHeader field="description">
                  {t('copy.dpwh.fields.description')}
                </SortHeader>
                <SortHeader field="category">
                  {t('copy.dpwh.fields.category')}
                </SortHeader>
                <SortHeader field="status">
                  {t('copy.dpwh.fields.status')}
                </SortHeader>
                <SortHeader field="budget">
                  {t('copy.dpwh.fields.budget')}
                </SortHeader>
                <SortHeader field="progress">
                  {t('copy.dpwh.fields.progress')}
                </SortHeader>
                <SortHeader field="infraYear">
                  {t('copy.dpwh.fields.year')}
                </SortHeader>
                <SortHeader field="contractor">
                  {t('copy.dpwh.fields.contractor')}
                </SortHeader>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {paginated.map(project => {
                const StatusIcon = getStatusIcon(project.status);
                const CatIcon = getCategoryIcon(project.category);
                const isExpanded = expandedRow === project.contractId;
                return (
                  <Fragment key={project.contractId}>
                    <tr
                      onClick={() =>
                        setExpandedRow(isExpanded ? null : project.contractId)
                      }
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <td className="px-3 py-3 text-sm font-mono text-primary-700 font-medium whitespace-nowrap">
                        {project.contractId}
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-700 max-w-xs">
                        <div className="line-clamp-2">
                          {project.description}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <CatIcon className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                          <span className="truncate" title={project.category}>
                            {getCategoryLabel(project.category)}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            STATUS_COLORS[project.status] ||
                            'bg-gray-100 text-gray-800'
                          }`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {project.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-700 font-medium whitespace-nowrap">
                        {formatCurrency(project.budget)}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                project.progress === 100
                                  ? 'bg-green-500'
                                  : project.progress > 50
                                    ? 'bg-blue-500'
                                    : 'bg-yellow-500'
                              }`}
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500">
                            {project.progress}%
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-600 whitespace-nowrap">
                        {project.infraYear}
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-600 max-w-50">
                        <div
                          className="line-clamp-1"
                          title={project.contractor}
                        >
                          {project.contractor}
                        </div>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr className="bg-gray-50/50">
                        <td colSpan={8} className="px-3 py-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                            <div>
                              <span className="font-semibold text-gray-500 text-xs uppercase tracking-wider">
                                {t('copy.dpwh.fields.description')}
                              </span>
                              <p className="text-gray-700 mt-1">
                                {project.description || '\u2014'}
                              </p>
                            </div>
                            <div>
                              <span className="font-semibold text-gray-500 text-xs uppercase tracking-wider">
                                {t('copy.dpwh.fields.contractor')}
                              </span>
                              <p className="text-gray-700 mt-1">
                                {project.contractor || '\u2014'}
                              </p>
                            </div>
                            <div>
                              <span className="font-semibold text-gray-500 text-xs uppercase tracking-wider">
                                {t('copy.dpwh.fields.program')}
                              </span>
                              <p className="text-gray-700 mt-1">
                                {project.programName || '\u2014'}
                              </p>
                            </div>
                            <div>
                              <span className="font-semibold text-gray-500 text-xs uppercase tracking-wider">
                                {t('copy.dpwh.fields.sourceOfFunds')}
                              </span>
                              <p className="text-gray-700 mt-1">
                                {project.sourceOfFunds || '\u2014'}
                              </p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
              {paginated.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-3 py-12 text-center text-gray-500"
                  >
                    <BarChart3 className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                    {t('copy.dpwh.noMatches')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
            <p className="text-sm text-gray-500">
              {t('copy.dpwh.showing', {
                start: (page - 1) * perPage + 1,
                end: Math.min(page * perPage, filtered.length),
                total: filtered.length,
              })}
            </p>
            <div className="flex flex-wrap gap-1">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-colors"
              >
                {t('copy.dpwh.previous')}
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const start = Math.max(1, Math.min(page - 2, totalPages - 4));
                const p = start + i;
                if (p > totalPages) return null;
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-3 py-1.5 text-sm border rounded-lg transition-colors ${
                      p === page
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-colors"
              >
                {t('copy.dpwh.next')}
              </button>
            </div>
          </div>
        )}

        {/* Footer note */}
        <p className="text-xs text-gray-400 mt-4">
          {t('copy.dpwh.footerNote')}{' '}
          <a
            href="https://transparency.dpwh.gov.ph"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            transparency.dpwh.gov.ph
          </a>
          .
        </p>
      </div>
    </section>
  );
}
