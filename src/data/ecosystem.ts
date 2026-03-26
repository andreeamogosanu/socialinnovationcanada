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
  { id: 'ses', name: 'Social Enterprise Support', sector: 'support', province: 'ON', city: 'Toronto', description: 'Provides capacity building and advisory services for social enterprises across Ontario.', tags: ['capacity building', 'advisory'], status: 'active', resources: ['advisory', 'programs'] },
  { id: 'cse', name: 'Centre for Social Enterprise', sector: 'support', province: 'ON', city: 'Toronto', description: 'Hub for social enterprise development, offering programming and workspace.', tags: ['hub', 'workspace'], status: 'active', resources: ['workspace', 'programs'] },
  { id: 'svx', name: 'SVX (Social Venture Exchange)', sector: 'support', province: 'ON', city: 'Toronto', description: 'Platform connecting social ventures with impact investors.', tags: ['platform', 'impact investing'], founded: 2013, status: 'active', resources: ['online_platform'], fundingType: ['earned_revenue'], focusAreas: ['impact investing', 'social finance'] },
  { id: 'radius', name: 'RADIUS SFU', sector: 'support', province: 'BC', city: 'Vancouver', description: 'Social innovation lab and incubator at Simon Fraser University.', tags: ['incubator', 'university'], founded: 2012, status: 'active', resources: ['programs', 'events', 'reports'], focusAreas: ['social innovation', 'systems change'] },
  { id: 'esplanade', name: 'Esplanade', sector: 'support', province: 'ON', city: 'Toronto', description: 'Venture development hub for social purpose organizations.', tags: ['venture development', 'hub'], status: 'active', resources: ['programs', 'advisory'], focusAreas: ['venture development', 'social enterprise'] },
  { id: 'mowat', name: 'Mowat Centre', sector: 'support', province: 'ON', city: 'Toronto', description: 'Independent public policy think tank based at the University of Toronto.', tags: ['policy', 'think tank'], status: 'inactive', resources: ['reports'], focusAreas: ['public policy', 'social innovation'] },
  { id: 'siscan', name: 'SiSCan', sector: 'support', province: 'National', city: 'Ottawa', description: 'Social Innovation and Social Finance Strategy for Canada.', tags: ['national strategy', 'social finance'], status: 'active', resources: ['reports', 'events'], focusAreas: ['social finance', 'social innovation', 'policy'] },
  { id: 'mcconnell', name: 'McConnell Foundation', sector: 'support', province: 'QC', city: 'Montreal', description: 'Private foundation that catalyzed Canada\'s social innovation ecosystem. Founded SiG partnership and invested in systems change infrastructure.', tags: ['foundation', 'national', 'systems change'], founded: 1937, status: 'active', url: 'https://mcconnellfoundation.ca', budgetRange: 'large', fundingType: ['philanthropy'], focusAreas: ['social innovation', 'reconciliation', 'climate', 'community resilience'], keyPeople: [{ name: 'Stephen Huddart', role: 'President & CEO' }, { name: 'Tim Brodhead', role: 'Former President' }], resources: ['funding', 'reports', 'programs', 'events'] },
  { id: 'momentum', name: 'Momentum', sector: 'support', province: 'AB', city: 'Calgary', description: 'Community economic development organization supporting entrepreneurs.', tags: ['community development', 'entrepreneurship'], status: 'active', resources: ['programs', 'advisory'], focusAreas: ['entrepreneurship', 'financial literacy'] },
  { id: 'csi', name: 'Centre for Social Innovation', sector: 'support', province: 'ON', city: 'Toronto', description: 'Co-working space and community for social innovators. Vision: a world where we put people and planet first.', tags: ['co-working', 'community'], founded: 2004, status: 'active', url: 'https://socialinnovation.org', resources: ['workspace', 'events', 'programs'], focusAreas: ['social innovation', 'community building'] },
  { id: 'tamarack', name: 'Tamarack Institute', sector: 'support', province: 'ON', city: 'Waterloo', description: 'Community changemaking organization co-founded by Paul Born. Mobilizes collective impact strategies for place-based change.', tags: ['collective impact', 'community change'], founded: 2001, status: 'active', url: 'https://tamarackcommunity.ca', keyPeople: [{ name: 'Paul Born', role: 'Co-founder' }], resources: ['programs', 'events', 'reports', 'online_platform'], focusAreas: ['collective impact', 'poverty reduction', 'community engagement'] },
  { id: 'sig_national', name: 'SiG National', sector: 'support', province: 'ON', city: 'Toronto', description: 'Coordinating node of the Social Innovation Generation partnership, led by Tim Draimin. Convened cross-sector social innovation efforts nationally.', tags: ['convening', 'national strategy', 'social finance'], founded: 2007, status: 'evolved', keyPeople: [{ name: 'Tim Draimin', role: 'Executive Director' }], resources: ['events', 'reports', 'online_platform'], focusAreas: ['social finance', 'social innovation', 'ecosystem building'] },
  { id: 'tides', name: 'Tides Canada', sector: 'support', province: 'BC', city: 'Vancouver', description: 'Foundation providing charitable infrastructure for social and environmental initiatives across Canada.', tags: ['fiscal sponsorship', 'environment'], founded: 2000, status: 'active', resources: ['funding', 'advisory'], focusAreas: ['environment', 'Indigenous rights', 'social innovation'] },
  { id: 'innoweave', name: 'Innoweave', sector: 'support', province: 'National', city: 'Montreal', description: 'McConnell-backed platform offering practical tools and coaching for social innovation adoption in nonprofits.', tags: ['tools', 'capacity building', 'nonprofits'], status: 'active', resources: ['online_platform', 'advisory', 'programs'], focusAreas: ['capacity building', 'nonprofit innovation'] },
  { id: 'plan_institute', name: 'Plan Institute', sector: 'support', province: 'BC', city: 'Vancouver', description: 'Co-founded by Al Etmanski and Vickie Cammack. Pioneered caring citizenship and social innovation for disability inclusion.', tags: ['disability', 'citizenship', 'inclusion'], founded: 1989, status: 'active', keyPeople: [{ name: 'Al Etmanski', role: 'Co-founder' }, { name: 'Vickie Cammack', role: 'Co-founder' }], resources: ['programs', 'reports', 'events'], focusAreas: ['disability inclusion', 'caring citizenship'] },
  { id: 'winnipeg_boldness', name: 'Winnipeg Boldness Project', sector: 'support', province: 'MB', city: 'Winnipeg', description: 'Community-led initiative testing bold approaches to improving outcomes for children and families in Winnipeg\'s Point Douglas neighbourhood.', tags: ['community-led', 'children', 'Indigenous'], status: 'active', resources: ['programs', 'reports'], focusAreas: ['early childhood', 'Indigenous wellbeing', 'community-led design'] },
  { id: 'community_forward', name: 'Community Forward Fund', sector: 'support', province: 'National', city: 'Toronto', description: 'National fund providing affordable loans to charities, nonprofits and social enterprises across Canada.', tags: ['social finance', 'lending'], status: 'active', resources: ['funding'], fundingType: ['investment'], focusAreas: ['social finance', 'affordable lending'] },
  { id: 'socialfinance_ca', name: 'SocialFinance.ca', sector: 'support', province: 'National', city: 'Toronto', description: 'Online platform and community of practice for social finance education, collaboration and field-building in Canada.', tags: ['social finance', 'education', 'platform'], status: 'evolved', resources: ['online_platform', 'reports'], focusAreas: ['social finance'] },
  { id: 'mars_solutions', name: 'MaRS Solutions Lab', sector: 'support', province: 'ON', city: 'Toronto', description: 'Social innovation lab at MaRS using design thinking and systems approaches to tackle complex challenges.', tags: ['social lab', 'design thinking', 'systems change'], status: 'active', resources: ['programs', 'reports', 'advisory'], focusAreas: ['systems change', 'design thinking', 'public innovation'] },

  // Government Bodies
  { id: 'esdc', name: 'ESDC', sector: 'government', province: 'National', city: 'Ottawa', description: 'Employment and Social Development Canada — federal ministry for social programs.', tags: ['federal', 'social programs'] },
  { id: 'ised', name: 'ISED', sector: 'government', province: 'National', city: 'Ottawa', description: 'Innovation, Science and Economic Development Canada.', tags: ['federal', 'innovation'] },
  { id: 'osie', name: 'Ontario Social Innovation Exchange', sector: 'government', province: 'ON', city: 'Toronto', description: 'Provincial government initiative supporting social innovation.', tags: ['provincial', 'social innovation'] },
  { id: 'bc_sei', name: 'BC Social Enterprise Initiative', sector: 'government', province: 'BC', city: 'Victoria', description: 'British Columbia\'s strategy for social enterprise development.', tags: ['provincial', 'social enterprise'] },
  { id: 'nrc', name: 'NRC IRAP', sector: 'government', province: 'National', city: 'Ottawa', description: 'National Research Council\'s Industrial Research Assistance Program.', tags: ['federal', 'research', 'funding'] },

  // Funders & Investors
  { id: 'marsdd', name: 'MaRS Discovery District', sector: 'funders', province: 'ON', city: 'Toronto', description: 'Innovation hub connecting startups with capital and expertise. SiG founding partner that bridged social and tech innovation.', tags: ['innovation hub', 'capital', 'SiG partner'], founded: 2000, status: 'active', url: 'https://mars.com', budgetRange: 'large', keyPeople: [{ name: 'Ilse Treurnicht', role: 'Former CEO' }, { name: 'Allyson Hewitt', role: 'SiG@MaRS Director' }], resources: ['funding', 'programs', 'workspace', 'events', 'advisory'], focusAreas: ['tech innovation', 'social innovation', 'cleantech', 'health'] },
  { id: 'bdc', name: 'BDC', sector: 'funders', province: 'National', city: 'Montreal', description: 'Business Development Bank of Canada — financing for entrepreneurs.', tags: ['bank', 'financing'], status: 'active', resources: ['funding', 'advisory'], fundingType: ['government'], focusAreas: ['entrepreneurship', 'SME financing'] },
  { id: 'community_fdn', name: 'Community Foundations of Canada', sector: 'funders', province: 'National', city: 'Ottawa', description: 'National network of community foundations investing locally.', tags: ['community', 'philanthropy'], status: 'active', resources: ['funding', 'reports', 'events'], fundingType: ['philanthropy'], focusAreas: ['community development', 'local philanthropy'] },
  { id: 'rbc_future', name: 'RBC Future Launch', sector: 'funders', province: 'National', city: 'Toronto', description: 'RBC\'s commitment to preparing youth for the future of work.', tags: ['corporate', 'youth'], status: 'active', resources: ['funding', 'programs'], fundingType: ['corporate'], focusAreas: ['youth employment', 'skills development'] },
  { id: 'inspirit', name: 'Inspirit Foundation', sector: 'funders', province: 'ON', city: 'Toronto', description: 'Foundation supporting inclusion and pluralism through media and arts.', tags: ['inclusion', 'media'], status: 'active', resources: ['funding'], fundingType: ['philanthropy'], focusAreas: ['inclusion', 'media', 'pluralism'] },
  { id: 'suncor_fdn', name: 'Suncor Energy Foundation', sector: 'funders', province: 'AB', city: 'Calgary', description: 'Corporate foundation that co-invested in social innovation curricula, including the Getting to Maybe Residency at Banff Centre.', tags: ['corporate', 'energy', 'social innovation'], status: 'active', resources: ['funding'], fundingType: ['corporate'], focusAreas: ['energy transition', 'social innovation', 'Indigenous communities'] },

  // Social Enterprises
  { id: 'lufa', name: 'Lufa Farms', sector: 'enterprise', province: 'QC', city: 'Montreal', description: 'Rooftop greenhouse farms delivering fresh food directly to customers.', tags: ['agriculture', 'sustainability'], founded: 2009, status: 'active', resources: ['programs'], fundingType: ['earned_revenue', 'investment'], focusAreas: ['urban agriculture', 'food systems', 'sustainability'] },
  { id: 'bullfrog', name: 'Bullfrog Power', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Canada\'s leading green energy provider.', tags: ['energy', 'green'], founded: 2005, status: 'active', resources: ['programs'], fundingType: ['earned_revenue'], focusAreas: ['renewable energy', 'climate'] },
  { id: 'eva', name: 'Eva Coop', sector: 'enterprise', province: 'QC', city: 'Montreal', description: 'Driver-owned cooperative ride-sharing platform.', tags: ['cooperative', 'mobility'], founded: 2016, status: 'active', resources: ['online_platform'], fundingType: ['earned_revenue'], focusAreas: ['cooperative economy', 'mobility', 'gig economy'] },
  { id: 'hippy', name: 'HIPPY Canada', sector: 'enterprise', province: 'National', city: 'Ottawa', description: 'Home Instruction for Parents of Preschool Youngsters — family literacy program.', tags: ['education', 'families'], status: 'active', resources: ['programs'], focusAreas: ['early childhood', 'family literacy', 'inclusion'] },
  { id: 'chefsbooth', name: 'ChefsPlate', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Meal kit delivery focusing on reducing food waste.', tags: ['food', 'sustainability'], status: 'active', resources: ['programs'], fundingType: ['earned_revenue'], focusAreas: ['food waste', 'sustainability'] },
  { id: 'roots_empathy', name: 'Roots of Empathy', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Founded by Mary Gordon. Classroom program developing empathy in children by exposing them to parent-baby relationships. Scaled internationally with proven impact on reducing aggression.', tags: ['education', 'empathy', 'children', 'systems change'], founded: 1996, status: 'active', url: 'https://rootsofempathy.org', keyPeople: [{ name: 'Mary Gordon', role: 'Founder & President' }], resources: ['programs', 'reports', 'curriculum'], fundingType: ['hybrid'], focusAreas: ['empathy education', 'violence prevention', 'child development'] },
  { id: 'jump_math', name: 'JUMP Math', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Founded by John Mighton. Evidence-based math program demonstrating that all children can learn math through guided discovery.', tags: ['education', 'math', 'equity'], founded: 1998, status: 'active', keyPeople: [{ name: 'John Mighton', role: 'Founder' }], resources: ['curriculum', 'reports', 'programs'], fundingType: ['hybrid'], focusAreas: ['math education', 'equity', 'evidence-based learning'] },
  { id: 'snap', name: 'SNAP (Stop Now And Plan)', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Created by Leena Augimeri at Child Development Institute. Evidence-based program helping children with behaviour problems before they escalate.', tags: ['children', 'behaviour', 'early intervention'], status: 'active', keyPeople: [{ name: 'Leena Augimeri', role: 'Creator' }], resources: ['programs', 'reports', 'curriculum'], focusAreas: ['early intervention', 'child behaviour', 'youth justice'] },
  { id: 'efl', name: 'Energy Futures Lab', sector: 'enterprise', province: 'AB', city: 'Calgary', description: 'Multi-stakeholder platform convening diverse actors to advance Canada\'s energy transition through social innovation.', tags: ['energy transition', 'convening', 'systems change'], founded: 2014, status: 'active', resources: ['events', 'reports', 'programs'], focusAreas: ['energy transition', 'systems change', 'multi-stakeholder collaboration'] },

  // Academia
  { id: 'waterloo_sil', name: 'WISIR (Waterloo Institute)', sector: 'academia', province: 'ON', city: 'Waterloo', description: 'Waterloo Institute for Social Innovation and Resilience. SiG founding partner led by Frances Westley, pioneering systems-level social change research and the SiG definition of social innovation.', tags: ['research', 'systems change', 'SiG partner', 'resilience'], founded: 2007, status: 'active', keyPeople: [{ name: 'Frances Westley', role: 'J.W. McConnell Chair in Social Innovation' }, { name: 'Cheryl Rose', role: 'Former Director of Programs' }], resources: ['curriculum', 'reports', 'programs', 'events'], focusAreas: ['social innovation', 'resilience theory', 'systems change', 'complexity'] },
  { id: 'sauder', name: 'Sauder S3i', sector: 'academia', province: 'BC', city: 'Vancouver', description: 'Centre for Social Innovation & Impact Investing at UBC.', tags: ['university', 'impact investing'], status: 'active', resources: ['curriculum', 'reports'], focusAreas: ['impact investing', 'social innovation'] },
  { id: 'munk', name: 'Munk School', sector: 'academia', province: 'ON', city: 'Toronto', description: 'School of Global Affairs and Public Policy at University of Toronto.', tags: ['policy', 'global affairs'], status: 'active', resources: ['curriculum', 'reports', 'events'], focusAreas: ['global affairs', 'public policy'] },
  { id: 'mcgill_mcconnell', name: 'McGill-McConnell Program', sector: 'academia', province: 'QC', city: 'Montreal', description: 'First graduate program for voluntary sector leaders in Canada. Co-designed by Frances Westley at McGill University, it seeded the complexity and systems thinking that became SiG.', tags: ['graduate program', 'voluntary sector', 'leadership'], founded: 1999, status: 'evolved', keyPeople: [{ name: 'Frances Westley', role: 'Program Designer' }], resources: ['curriculum'], focusAreas: ['voluntary sector leadership', 'systems thinking', 'complexity'] },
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
