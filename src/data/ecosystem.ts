export type SectorType = 'support' | 'government' | 'funders' | 'enterprise' | 'academia';
export type Province = 'ON' | 'BC' | 'QC' | 'AB' | 'NS' | 'MB' | 'SK' | 'NB' | 'NL' | 'PE' | 'NT' | 'YT' | 'NU' | 'National';
export type OrgStatus = 'active' | 'inactive' | 'evolved';
export type ResourceType = 'funding' | 'programs' | 'events' | 'reports' | 'workspace' | 'advisory' | 'online_platform' | 'curriculum';
export type FundingType = 'grants' | 'earned_revenue' | 'hybrid' | 'government' | 'corporate' | 'philanthropy' | 'investment';

export interface Actor {
  id: string;
  name: string;
  sector: SectorType;
  province: Province;
  city: string;
  description: string;
  url?: string;
  tags: string[];
  // Extended fields
  founded?: number;
  status?: OrgStatus;
  focusAreas?: string[];
  fundingType?: FundingType[];
  budgetRange?: 'micro' | 'small' | 'medium' | 'large';  // <100K, 100K-1M, 1M-10M, 10M+
  keyPeople?: { name: string; role: string }[];
  contact?: { email?: string; phone?: string; social?: string };
  resources?: ResourceType[];
}

export interface Relationship {
  source: string;
  target: string;
  type: 'funds' | 'supports' | 'partners' | 'governs' | 'incubates';
}

export const SECTOR_META: Record<SectorType, { label: string; color: string }> = {
  support: { label: 'Support Organizations', color: 'hsl(165, 60%, 50%)' },
  government: { label: 'Government Bodies', color: 'hsl(220, 70%, 60%)' },
  funders: { label: 'Funders & Investors', color: 'hsl(35, 90%, 55%)' },
  enterprise: { label: 'Social Enterprises', color: 'hsl(340, 65%, 55%)' },
  academia: { label: 'Academia & Research', color: 'hsl(280, 55%, 60%)' },
};

export const PROVINCE_LABELS: Record<Province, string> = {
  ON: 'Ontario', BC: 'British Columbia', QC: 'Quebec', AB: 'Alberta',
  NS: 'Nova Scotia', MB: 'Manitoba', SK: 'Saskatchewan', NB: 'New Brunswick',
  NL: 'Newfoundland & Labrador', PE: 'Prince Edward Island',
  NT: 'Northwest Territories', YT: 'Yukon', NU: 'Nunavut', National: 'National',
};

export const actors: Actor[] = [
  // Support Organizations
  { id: 'ses', name: 'Social Enterprise Support', sector: 'support', province: 'ON', city: 'Toronto', description: 'Provides capacity building and advisory services for social enterprises across Ontario.', tags: ['capacity building', 'advisory'] },
  { id: 'cse', name: 'Centre for Social Enterprise', sector: 'support', province: 'ON', city: 'Toronto', description: 'Hub for social enterprise development, offering programming and workspace.', tags: ['hub', 'workspace'] },
  { id: 'svx', name: 'SVX (Social Venture Exchange)', sector: 'support', province: 'ON', city: 'Toronto', description: 'Platform connecting social ventures with impact investors.', tags: ['platform', 'impact investing'] },
  { id: 'radius', name: 'RADIUS SFU', sector: 'support', province: 'BC', city: 'Vancouver', description: 'Social innovation lab and incubator at Simon Fraser University.', tags: ['incubator', 'university'] },
  { id: 'esplanade', name: 'Esplanade', sector: 'support', province: 'ON', city: 'Toronto', description: 'Venture development hub for social purpose organizations.', tags: ['venture development', 'hub'] },
  { id: 'mowat', name: 'Mowat Centre', sector: 'support', province: 'ON', city: 'Toronto', description: 'Independent public policy think tank based at the University of Toronto.', tags: ['policy', 'think tank'] },
  { id: 'siscan', name: 'SiSCan', sector: 'support', province: 'National', city: 'Ottawa', description: 'Social Innovation and Social Finance Strategy for Canada.', tags: ['national strategy', 'social finance'] },
  { id: 'mcconnell', name: 'McConnell Foundation', sector: 'support', province: 'QC', city: 'Montreal', description: 'Private foundation that catalyzed Canada\'s social innovation ecosystem. Founded SiG partnership and invested in systems change infrastructure.', tags: ['foundation', 'national', 'systems change'] },
  { id: 'momentum', name: 'Momentum', sector: 'support', province: 'AB', city: 'Calgary', description: 'Community economic development organization supporting entrepreneurs.', tags: ['community development', 'entrepreneurship'] },
  { id: 'csi', name: 'Centre for Social Innovation', sector: 'support', province: 'ON', city: 'Toronto', description: 'Co-working space and community for social innovators. Vision: a world where we put people and planet first.', tags: ['co-working', 'community'] },
  { id: 'tamarack', name: 'Tamarack Institute', sector: 'support', province: 'ON', city: 'Waterloo', description: 'Community changemaking organization co-founded by Paul Born. Mobilizes collective impact strategies for place-based change.', tags: ['collective impact', 'community change'] },
  { id: 'sig_national', name: 'SiG National', sector: 'support', province: 'ON', city: 'Toronto', description: 'Coordinating node of the Social Innovation Generation partnership, led by Tim Draimin. Convened cross-sector social innovation efforts nationally.', tags: ['convening', 'national strategy', 'social finance'] },
  { id: 'tides', name: 'Tides Canada', sector: 'support', province: 'BC', city: 'Vancouver', description: 'Foundation providing charitable infrastructure for social and environmental initiatives across Canada.', tags: ['fiscal sponsorship', 'environment'] },
  { id: 'innoweave', name: 'Innoweave', sector: 'support', province: 'National', city: 'Montreal', description: 'McConnell-backed platform offering practical tools and coaching for social innovation adoption in nonprofits.', tags: ['tools', 'capacity building', 'nonprofits'] },
  { id: 'plan_institute', name: 'Plan Institute', sector: 'support', province: 'BC', city: 'Vancouver', description: 'Co-founded by Al Etmanski and Vickie Cammack. Pioneered caring citizenship and social innovation for disability inclusion.', tags: ['disability', 'citizenship', 'inclusion'] },
  { id: 'winnipeg_boldness', name: 'Winnipeg Boldness Project', sector: 'support', province: 'MB', city: 'Winnipeg', description: 'Community-led initiative testing bold approaches to improving outcomes for children and families in Winnipeg\'s Point Douglas neighbourhood.', tags: ['community-led', 'children', 'Indigenous'] },
  { id: 'community_forward', name: 'Community Forward Fund', sector: 'support', province: 'National', city: 'Toronto', description: 'National fund providing affordable loans to charities, nonprofits and social enterprises across Canada.', tags: ['social finance', 'lending'] },
  { id: 'socialfinance_ca', name: 'SocialFinance.ca', sector: 'support', province: 'National', city: 'Toronto', description: 'Online platform and community of practice for social finance education, collaboration and field-building in Canada.', tags: ['social finance', 'education', 'platform'] },
  { id: 'mars_solutions', name: 'MaRS Solutions Lab', sector: 'support', province: 'ON', city: 'Toronto', description: 'Social innovation lab at MaRS using design thinking and systems approaches to tackle complex challenges.', tags: ['social lab', 'design thinking', 'systems change'] },

  // Government Bodies
  { id: 'esdc', name: 'ESDC', sector: 'government', province: 'National', city: 'Ottawa', description: 'Employment and Social Development Canada — federal ministry for social programs.', tags: ['federal', 'social programs'] },
  { id: 'ised', name: 'ISED', sector: 'government', province: 'National', city: 'Ottawa', description: 'Innovation, Science and Economic Development Canada.', tags: ['federal', 'innovation'] },
  { id: 'osie', name: 'Ontario Social Innovation Exchange', sector: 'government', province: 'ON', city: 'Toronto', description: 'Provincial government initiative supporting social innovation.', tags: ['provincial', 'social innovation'] },
  { id: 'bc_sei', name: 'BC Social Enterprise Initiative', sector: 'government', province: 'BC', city: 'Victoria', description: 'British Columbia\'s strategy for social enterprise development.', tags: ['provincial', 'social enterprise'] },
  { id: 'nrc', name: 'NRC IRAP', sector: 'government', province: 'National', city: 'Ottawa', description: 'National Research Council\'s Industrial Research Assistance Program.', tags: ['federal', 'research', 'funding'] },

  // Funders & Investors
  { id: 'marsdd', name: 'MaRS Discovery District', sector: 'funders', province: 'ON', city: 'Toronto', description: 'Innovation hub connecting startups with capital and expertise. SiG founding partner that bridged social and tech innovation.', tags: ['innovation hub', 'capital', 'SiG partner'] },
  { id: 'bdc', name: 'BDC', sector: 'funders', province: 'National', city: 'Montreal', description: 'Business Development Bank of Canada — financing for entrepreneurs.', tags: ['bank', 'financing'] },
  { id: 'community_fdn', name: 'Community Foundations of Canada', sector: 'funders', province: 'National', city: 'Ottawa', description: 'National network of community foundations investing locally.', tags: ['community', 'philanthropy'] },
  { id: 'rbc_future', name: 'RBC Future Launch', sector: 'funders', province: 'National', city: 'Toronto', description: 'RBC\'s commitment to preparing youth for the future of work.', tags: ['corporate', 'youth'] },
  { id: 'inspirit', name: 'Inspirit Foundation', sector: 'funders', province: 'ON', city: 'Toronto', description: 'Foundation supporting inclusion and pluralism through media and arts.', tags: ['inclusion', 'media'] },
  { id: 'suncor_fdn', name: 'Suncor Energy Foundation', sector: 'funders', province: 'AB', city: 'Calgary', description: 'Corporate foundation that co-invested in social innovation curricula, including the Getting to Maybe Residency at Banff Centre.', tags: ['corporate', 'energy', 'social innovation'] },

  // Social Enterprises
  { id: 'lufa', name: 'Lufa Farms', sector: 'enterprise', province: 'QC', city: 'Montreal', description: 'Rooftop greenhouse farms delivering fresh food directly to customers.', tags: ['agriculture', 'sustainability'] },
  { id: 'bullfrog', name: 'Bullfrog Power', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Canada\'s leading green energy provider.', tags: ['energy', 'green'] },
  { id: 'eva', name: 'Eva Coop', sector: 'enterprise', province: 'QC', city: 'Montreal', description: 'Driver-owned cooperative ride-sharing platform.', tags: ['cooperative', 'mobility'] },
  { id: 'hippy', name: 'HIPPY Canada', sector: 'enterprise', province: 'National', city: 'Ottawa', description: 'Home Instruction for Parents of Preschool Youngsters — family literacy program.', tags: ['education', 'families'] },
  { id: 'chefsbooth', name: 'ChefsPlate', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Meal kit delivery focusing on reducing food waste.', tags: ['food', 'sustainability'] },
  { id: 'roots_empathy', name: 'Roots of Empathy', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Founded by Mary Gordon. Classroom program developing empathy in children by exposing them to parent-baby relationships. Scaled internationally with proven impact on reducing aggression.', tags: ['education', 'empathy', 'children', 'systems change'] },
  { id: 'jump_math', name: 'JUMP Math', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Founded by John Mighton. Evidence-based math program demonstrating that all children can learn math through guided discovery.', tags: ['education', 'math', 'equity'] },
  { id: 'snap', name: 'SNAP (Stop Now And Plan)', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Created by Leena Augimeri at Child Development Institute. Evidence-based program helping children with behaviour problems before they escalate.', tags: ['children', 'behaviour', 'early intervention'] },
  { id: 'efl', name: 'Energy Futures Lab', sector: 'enterprise', province: 'AB', city: 'Calgary', description: 'Multi-stakeholder platform convening diverse actors to advance Canada\'s energy transition through social innovation.', tags: ['energy transition', 'convening', 'systems change'] },

  // Academia
  { id: 'waterloo_sil', name: 'WISIR (Waterloo Institute)', sector: 'academia', province: 'ON', city: 'Waterloo', description: 'Waterloo Institute for Social Innovation and Resilience. SiG founding partner led by Frances Westley, pioneering systems-level social change research and the SiG definition of social innovation.', tags: ['research', 'systems change', 'SiG partner', 'resilience'] },
  { id: 'sauder', name: 'Sauder S3i', sector: 'academia', province: 'BC', city: 'Vancouver', description: 'Centre for Social Innovation & Impact Investing at UBC.', tags: ['university', 'impact investing'] },
  { id: 'munk', name: 'Munk School', sector: 'academia', province: 'ON', city: 'Toronto', description: 'School of Global Affairs and Public Policy at University of Toronto.', tags: ['policy', 'global affairs'] },
  { id: 'mcgill_mcconnell', name: 'McGill-McConnell Program', sector: 'academia', province: 'QC', city: 'Montreal', description: 'First graduate program for voluntary sector leaders in Canada. Co-designed by Frances Westley at McGill University, it seeded the complexity and systems thinking that became SiG.', tags: ['graduate program', 'voluntary sector', 'leadership'] },
  { id: 'banff_centre', name: 'Banff Centre (Getting to Maybe)', sector: 'academia', province: 'AB', city: 'Banff', description: 'Hosts the Getting to Maybe Social Innovation Residency, evolved from the Waterloo Graduate Diploma. Combines arts, nature and academic rigour for practitioner learning.', tags: ['residency', 'arts', 'practitioner learning'] },
];

export const relationships: Relationship[] = [
  // McConnell Foundation relationships
  { source: 'mcconnell', target: 'csi', type: 'funds' },
  { source: 'mcconnell', target: 'radius', type: 'funds' },
  { source: 'mcconnell', target: 'esplanade', type: 'funds' },
  { source: 'mcconnell', target: 'siscan', type: 'supports' },
  { source: 'mcconnell', target: 'waterloo_sil', type: 'funds' },
  { source: 'mcconnell', target: 'marsdd', type: 'partners' },
  { source: 'mcconnell', target: 'plan_institute', type: 'partners' },
  { source: 'mcconnell', target: 'sig_national', type: 'funds' },
  { source: 'mcconnell', target: 'innoweave', type: 'funds' },
  { source: 'mcconnell', target: 'mcgill_mcconnell', type: 'funds' },
  { source: 'mcconnell', target: 'roots_empathy', type: 'funds' },
  { source: 'mcconnell', target: 'jump_math', type: 'funds' },
  { source: 'mcconnell', target: 'snap', type: 'funds' },
  { source: 'mcconnell', target: 'winnipeg_boldness', type: 'funds' },
  { source: 'mcconnell', target: 'community_forward', type: 'funds' },

  // SiG partnership structure
  { source: 'sig_national', target: 'marsdd', type: 'partners' },
  { source: 'sig_national', target: 'waterloo_sil', type: 'partners' },
  { source: 'sig_national', target: 'plan_institute', type: 'partners' },
  { source: 'sig_national', target: 'socialfinance_ca', type: 'supports' },

  // MaRS ecosystem
  { source: 'svx', target: 'marsdd', type: 'partners' },
  { source: 'marsdd', target: 'bullfrog', type: 'supports' },
  { source: 'marsdd', target: 'mars_solutions', type: 'supports' },
  { source: 'ised', target: 'marsdd', type: 'funds' },

  // Government relationships
  { source: 'esdc', target: 'siscan', type: 'governs' },
  { source: 'esdc', target: 'community_fdn', type: 'funds' },
  { source: 'ised', target: 'nrc', type: 'governs' },
  { source: 'bc_sei', target: 'radius', type: 'supports' },
  { source: 'osie', target: 'cse', type: 'supports' },

  // Academic partnerships
  { source: 'radius', target: 'sauder', type: 'partners' },
  { source: 'waterloo_sil', target: 'mowat', type: 'partners' },
  { source: 'munk', target: 'mowat', type: 'partners' },
  { source: 'sauder', target: 'svx', type: 'partners' },
  { source: 'nrc', target: 'waterloo_sil', type: 'funds' },
  { source: 'waterloo_sil', target: 'banff_centre', type: 'partners' },
  { source: 'waterloo_sil', target: 'tamarack', type: 'partners' },
  { source: 'mcgill_mcconnell', target: 'waterloo_sil', type: 'supports' },

  // Support org partnerships
  { source: 'csi', target: 'ses', type: 'partners' },
  { source: 'csi', target: 'cse', type: 'partners' },
  { source: 'esplanade', target: 'lufa', type: 'incubates' },
  { source: 'esplanade', target: 'eva', type: 'incubates' },
  { source: 'momentum', target: 'chefsbooth', type: 'supports' },
  { source: 'tides', target: 'sig_national', type: 'supports' },
  { source: 'plan_institute', target: 'roots_empathy', type: 'supports' },

  // Funder relationships
  { source: 'bdc', target: 'lufa', type: 'funds' },
  { source: 'bdc', target: 'bullfrog', type: 'funds' },
  { source: 'community_fdn', target: 'hippy', type: 'funds' },
  { source: 'inspirit', target: 'csi', type: 'funds' },
  { source: 'rbc_future', target: 'esplanade', type: 'funds' },
  { source: 'suncor_fdn', target: 'banff_centre', type: 'funds' },
  { source: 'suncor_fdn', target: 'efl', type: 'funds' },
  { source: 'efl', target: 'tamarack', type: 'partners' },
];
