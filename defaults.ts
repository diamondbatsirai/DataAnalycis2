import type { SiteSettings } from './types';

/** Fallback content used if the database has not been seeded yet. */
export const DEFAULT_SETTINGS: SiteSettings = {
  contact: {
    email: 'info@yourdomain.co.zw',
    phone: '+263 XX XXX XXXX',
    whatsapp: '',
    location: 'Zimbabwe',
    hours: 'Monday – Friday, 08:00 – 17:00',
  },
  social: { linkedin: '', facebook: '', instagram: '', x: '', youtube: '' },
  hero: {
    headline: 'Transforming Data into Intelligence. Empowering the Next Generation of Data Analysts.',
    subtext:
      'Data Analytics Zim offers practical, hands-on training in Excel, Power BI, SQL and Python, and helps organisations turn their data into clear, decision-ready insight.',
  },
  about: {
    intro:
      'Data Analytics Zim is a Zimbabwe-based data analytics training, business intelligence and consultancy firm. We help individuals build job-ready analytics skills and help organisations make better decisions with their data.',
    mission:
      'To equip students, graduates and professionals with practical data analytics skills, and to help organisations unlock the value in their data.',
    vision: 'To be a trusted name in data analytics training and business intelligence in Zimbabwe and the wider region.',
  },
  team: [],
  testimonials: [],
  intakes: ['Next available intake'],
  learning_methods: ['Online (live virtual classes)', 'In-person classes', 'Blended (online and in-person)'],
};

export const CONSULTANCY_SERVICES = [
  {
    slug: 'business-intelligence',
    title: 'Business Intelligence & Dashboard Development',
    summary:
      'Interactive Power BI and Excel dashboards that put your key numbers in one place, refreshed automatically and designed for the people who use them.',
    points: ['KPI and executive dashboards', 'Automated data refresh', 'Role-based report access'],
    icon: 'LayoutDashboard',
  },
  {
    slug: 'analytics-reporting',
    title: 'Data Analytics & Reporting',
    summary:
      'Clear, regular reporting that answers your business questions, from one-off deep dives to monthly management packs.',
    points: ['Ad-hoc analysis', 'Management reporting packs', 'Survey and M&E data analysis'],
    icon: 'BarChart3',
  },
  {
    slug: 'data-management',
    title: 'Data Management',
    summary:
      'Bring order to scattered spreadsheets and systems: data cleaning, consolidation, database design and data quality processes.',
    points: ['Data cleaning and consolidation', 'Database design', 'Data quality checks'],
    icon: 'Database',
  },
  {
    slug: 'predictive-analytics',
    title: 'Data Science & Predictive Analytics',
    summary:
      'Use historical data to forecast demand, anticipate churn or segment customers, explained in plain language.',
    points: ['Forecasting', 'Customer segmentation', 'Predictive models with clear explanations'],
    icon: 'BrainCircuit',
  },
  {
    slug: 'performance-analytics',
    title: 'Business Performance Analytics',
    summary:
      'Measure what matters: define KPIs, benchmark performance and identify the operational levers that move results.',
    points: ['KPI framework design', 'Performance benchmarking', 'Profitability and cost analysis'],
    icon: 'TrendingUp',
  },
] as const;
