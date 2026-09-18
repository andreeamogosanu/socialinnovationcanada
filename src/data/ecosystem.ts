export type SectorType = 'support' | 'government' | 'funders' | 'enterprise' | 'academia';
export type Province = 'ON' | 'BC' | 'QC' | 'AB' | 'NS' | 'MB' | 'SK' | 'NB' | 'NL' | 'PE' | 'NT' | 'YT' | 'NU' | 'National';
export type OrgStatus = 'active' | 'inactive' | 'evolved';
export type ResourceType = 'funding' | 'programs' | 'events' | 'reports' | 'workspace' | 'advisory' | 'online_platform' | 'curriculum';
export type FundingType = 'grants' | 'earned_revenue' | 'hybrid' | 'government' | 'corporate' | 'philanthropy' | 'investment';
export type OrgType = 'organization' | 'incubator' | 'accelerator' | 'conference' | 'network' | 'lab' | 'fund' | 'program';
export type TargetAudience = 'general' | 'women' | 'black' | 'indigenous' | 'immigrant' | 'youth' | 'lgbtq' | 'rural' | 'francophone' | 'disability' | 'neurodivergent';
export type VentureStage = 'idea' | 'community' | 'preseed' | 'seed_a' | 'seed_b' | 'growth';

export interface Actor {
  id: string;
  name: string;
  sector: SectorType;
  province: Province;
  city: string;
  description: string;
  url?: string;
  tags: string[];
  founded?: number;
  status?: OrgStatus;
  orgType?: OrgType;
  focusAreas?: string[];
  fundingType?: FundingType[];
  budgetRange?: 'micro' | 'small' | 'medium' | 'large';
  keyPeople?: { name: string; role: string }[];
  contact?: { email?: string; phone?: string; social?: string };
  resources?: ResourceType[];
  resourceLinks?: Record<string, string>; // maps resource type or label to URL
  targetAudience?: TargetAudience[];
  stage?: VentureStage;
  address?: string;
  latitude?: number;
  longitude?: number;
}

export const VENTURE_STAGE_LABELS: Record<VentureStage, string> = {
  idea: '💡 Idea',
  community: '🤝 Looking for community',
  preseed: '🌱 Pre-seed',
  seed_a: '🚀 Seed A',
  seed_b: '📈 Seed B',
  growth: '🌳 Growth / Scale',
};

export interface Relationship {
  source: string;
  target: string;
  type: 'funds' | 'supports' | 'partners' | 'governs' | 'incubates' | 'evolved_into';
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

export const TARGET_AUDIENCE_LABELS: Record<TargetAudience, string> = {
  general: '🌐 General',
  women: '♀️ Women',
  black: '✊🏿 Black Entrepreneurs',
  indigenous: '🪶 Indigenous',
  immigrant: '🌍 Newcomers / Immigrants',
  youth: '🧑‍🎓 Youth',
  lgbtq: '🏳️‍🌈 2SLGBTQIA+',
  rural: '🌾 Rural / Remote',
  francophone: '⚜️ Francophone',
  disability: '♿ Disabled / Accessibility',
  neurodivergent: '🧠 Neurodivergent',
};

export const ORG_TYPE_LABELS: Record<OrgType, string> = {
  organization: 'Organization',
  incubator: 'Incubator',
  accelerator: 'Accelerator',
  conference: 'Conference / Event',
  network: 'Network',
  lab: 'Lab',
  fund: 'Fund',
  program: 'Program',
};

export const actors: Actor[] = [
  // ═══════════ Support Organizations ═══════════
  { id: 'ses', name: 'Social Enterprise Support', sector: 'support', province: 'ON', city: 'Toronto', description: 'Provides capacity building and advisory services for social enterprises across Ontario.', tags: ['capacity building', 'advisory'], status: 'active', orgType: 'organization', resources: ['advisory', 'programs'], url: 'https://seontario.org', resourceLinks: { programs: 'https://seontario.org/', advisory: 'https://seontario.org/resources' }, targetAudience: ['general'] },
  { id: 'cse', name: 'Centre for Social Enterprise', sector: 'support', province: 'ON', city: 'Toronto', description: 'Hub for social enterprise development, offering programming and workspace.', tags: ['hub', 'workspace'], status: 'active', orgType: 'organization', resources: ['workspace', 'programs'], url: 'https://centreforsocialenterprise.com', resourceLinks: { programs: 'https://centreforsocialenterprise.com/', workspace: 'https://centreforsocialenterprise.com/' }, targetAudience: ['general'] },
  { id: 'svx', name: 'SVX (Social Venture Exchange)', sector: 'support', province: 'ON', city: 'Toronto', description: 'Platform connecting social ventures with impact investors.', tags: ['platform', 'impact investing'], founded: 2013, status: 'active', url: 'https://svx.ca', orgType: 'organization', resources: ['online_platform'], resourceLinks: { online_platform: 'https://svx.ca' }, fundingType: ['earned_revenue'], focusAreas: ['impact investing', 'social finance'], targetAudience: ['general'] },
  { id: 'radius', name: 'RADIUS SFU', sector: 'support', province: 'BC', city: 'Vancouver', description: 'Social innovation lab and incubator at Simon Fraser University.', tags: ['incubator', 'university'], founded: 2012, status: 'active', url: 'https://radiussfu.com', orgType: 'incubator', resources: ['programs', 'events', 'reports'], resourceLinks: { programs: 'https://radiussfu.com/programs', reports: 'https://radiussfu.com/research' }, focusAreas: ['social innovation', 'systems change'], targetAudience: ['general'] },
  { id: 'esplanade', name: 'Esplanade', sector: 'support', province: 'ON', city: 'Toronto', description: 'Venture development hub for social purpose organizations. Runs flagship programs including S-Hub and Ramp-Up.', tags: ['venture development', 'hub'], status: 'active', url: 'https://esplanade.org', orgType: 'incubator', resources: ['programs', 'advisory'], resourceLinks: { programs: 'https://esplanade.org/programs' }, focusAreas: ['venture development', 'social enterprise'], targetAudience: ['general'] },
  { id: 'mowat', name: 'Mowat Centre', sector: 'support', province: 'ON', city: 'Toronto', description: 'Independent public policy think tank based at the University of Toronto. Closed in 2019 due to funding cuts.', tags: ['policy', 'think tank'], status: 'inactive', orgType: 'organization', resources: ['reports'], focusAreas: ['public policy', 'social innovation'], targetAudience: ['general'] },
  { id: 'siscan', name: 'Social Innovation Canada', sector: 'support', province: 'National', city: 'Ottawa', description: 'National membership body for social innovation practitioners. Convenes the annual Social Innovation Summit and publishes field-building resources.', tags: ['national strategy', 'social finance', 'convening'], status: 'active', url: 'https://sicanada.org', orgType: 'network', resources: ['reports', 'events', 'online_platform'], resourceLinks: { reports: 'https://sicanada.org/', events: 'https://sicanada.org/events', online_platform: 'https://sicanada.org' }, focusAreas: ['social finance', 'social innovation', 'policy'], targetAudience: ['general'] },
  { id: 'mcconnell', name: 'McConnell Foundation', sector: 'support', province: 'QC', city: 'Montreal', description: 'Private foundation that catalyzed Canada\'s social innovation ecosystem. Founded SiG partnership and invested in systems change infrastructure.', tags: ['foundation', 'national', 'systems change'], founded: 1937, status: 'active', url: 'https://mcconnellfoundation.ca', orgType: 'organization', budgetRange: 'large', fundingType: ['philanthropy'], focusAreas: ['social innovation', 'reconciliation', 'climate', 'community resilience'], keyPeople: [{ name: 'Stephen Huddart', role: 'President & CEO' }, { name: 'Tim Brodhead', role: 'Former President' }], resources: ['funding', 'reports', 'programs', 'events'], resourceLinks: { funding: 'https://www.mcconnellfoundation.ca/apply/', reports: 'https://www.mcconnellfoundation.ca/resources/', programs: 'https://www.mcconnellfoundation.ca/what-we-do/' }, targetAudience: ['general'] },
  { id: 'momentum', name: 'Momentum', sector: 'support', province: 'AB', city: 'Calgary', description: 'Community economic development organization supporting entrepreneurs from diverse backgrounds including immigrants and low-income communities.', tags: ['community development', 'entrepreneurship'], status: 'active', url: 'https://momentum.org', orgType: 'organization', resources: ['programs', 'advisory'], resourceLinks: { programs: 'https://momentum.org/programs' }, focusAreas: ['entrepreneurship', 'financial literacy'], targetAudience: ['immigrant', 'general'] },
  { id: 'csi', name: 'Centre for Social Innovation', sector: 'support', province: 'ON', city: 'Toronto', description: 'Co-working space and community for social innovators. Vision: a world where we put people and planet first.', tags: ['co-working', 'community'], founded: 2004, status: 'active', url: 'https://socialinnovation.org', orgType: 'organization', resources: ['workspace', 'events', 'programs'], resourceLinks: { workspace: 'https://socialinnovation.org/community/', events: 'https://socialinnovation.org/events', programs: 'https://socialinnovation.org/programs' }, focusAreas: ['social innovation', 'community building'], targetAudience: ['general'] },
  { id: 'tamarack', name: 'Tamarack Institute', sector: 'support', province: 'ON', city: 'Waterloo', description: 'Community changemaking organization co-founded by Paul Born. Mobilizes collective impact strategies for place-based change.', tags: ['collective impact', 'community change'], founded: 2001, status: 'active', url: 'https://tamarackcommunity.ca', orgType: 'organization', keyPeople: [{ name: 'Paul Born', role: 'Co-founder' }], resources: ['programs', 'events', 'reports', 'online_platform'], resourceLinks: { programs: 'https://tamarackcommunity.ca/programs', events: 'https://tamarackcommunity.ca/events', reports: 'https://tamarackcommunity.ca/resources', online_platform: 'https://tamarackcommunity.ca' }, focusAreas: ['collective impact', 'poverty reduction', 'community engagement'], targetAudience: ['general'] },
  { id: 'sig_national', name: 'SiG National', sector: 'support', province: 'ON', city: 'Toronto', description: 'Coordinating node of the Social Innovation Generation partnership (2007–2015), led by Tim Draimin. Convened cross-sector social innovation efforts nationally. Has since evolved into other initiatives.', tags: ['convening', 'national strategy', 'social finance'], founded: 2007, status: 'evolved', orgType: 'network', keyPeople: [{ name: 'Tim Draimin', role: 'Executive Director' }], resources: ['events', 'reports', 'online_platform'], focusAreas: ['social finance', 'social innovation', 'ecosystem building'], targetAudience: ['general'] },
  { id: 'tides', name: 'Tides Canada (now MakeWay)', sector: 'support', province: 'BC', city: 'Vancouver', description: 'Foundation providing charitable infrastructure for social and environmental initiatives across Canada. Rebranded to MakeWay in 2020.', tags: ['fiscal sponsorship', 'environment'], founded: 2000, status: 'active', url: 'https://makeway.org', orgType: 'organization', resources: ['funding', 'advisory'], resourceLinks: { funding: 'https://makeway.org/' }, focusAreas: ['environment', 'Indigenous rights', 'social innovation'], targetAudience: ['general'] },
  { id: 'innoweave', name: 'Innoweave', sector: 'support', province: 'National', city: 'Montreal', description: 'McConnell-backed platform offering practical tools and coaching for social innovation adoption in nonprofits.', tags: ['tools', 'capacity building', 'nonprofits'], status: 'active', url: 'https://innoweave.ca', orgType: 'program', resources: ['online_platform', 'advisory', 'programs'], resourceLinks: { online_platform: 'https://innoweave.ca', programs: 'https://innoweave.ca/en/modules' }, focusAreas: ['capacity building', 'nonprofit innovation'], targetAudience: ['general'] },
  { id: 'plan_institute', name: 'Plan Institute', sector: 'support', province: 'BC', city: 'Vancouver', description: 'Co-founded by Al Etmanski and Vickie Cammack. Pioneered caring citizenship and social innovation for disability inclusion.', tags: ['disability', 'citizenship', 'inclusion'], founded: 1989, status: 'active', url: 'https://planinstitute.ca', orgType: 'organization', keyPeople: [{ name: 'Al Etmanski', role: 'Co-founder' }, { name: 'Vickie Cammack', role: 'Co-founder' }], resources: ['programs', 'reports', 'events'], resourceLinks: { programs: 'https://planinstitute.ca/', reports: 'https://planinstitute.ca/resources' }, focusAreas: ['disability inclusion', 'caring citizenship'], targetAudience: ['disability'] },
  { id: 'winnipeg_boldness', name: 'Winnipeg Boldness Project', sector: 'support', province: 'MB', city: 'Winnipeg', description: 'Community-led initiative testing bold approaches to improving outcomes for children and families in Winnipeg\'s Point Douglas neighbourhood.', tags: ['community-led', 'children', 'Indigenous'], status: 'active', url: 'https://winnipegboldness.ca', orgType: 'lab', resources: ['programs', 'reports'], resourceLinks: { reports: 'https://winnipegboldness.ca/' }, focusAreas: ['early childhood', 'Indigenous wellbeing', 'community-led design'], targetAudience: ['indigenous'] },
  { id: 'community_forward', name: 'Community Forward Fund', sector: 'support', province: 'National', city: 'Toronto', description: 'National fund providing affordable loans to charities, nonprofits and social enterprises across Canada.', tags: ['social finance', 'lending'], status: 'active', url: 'https://communityforwardfund.ca', orgType: 'fund', resources: ['funding'], resourceLinks: { funding: 'https://communityforwardfund.ca/' }, fundingType: ['investment'], focusAreas: ['social finance', 'affordable lending'], targetAudience: ['general'] },
  { id: 'socialfinance_ca', name: 'SocialFinance.ca', sector: 'support', province: 'National', city: 'Toronto', description: 'Online platform and community of practice for social finance education, collaboration and field-building in Canada. Evolved alongside the Social Finance Forum.', tags: ['social finance', 'education', 'platform'], status: 'evolved', orgType: 'network', resources: ['online_platform', 'reports'], focusAreas: ['social finance'], targetAudience: ['general'] },
  { id: 'mars_solutions', name: 'MaRS Solutions Lab', sector: 'support', province: 'ON', city: 'Toronto', description: 'Social innovation lab at MaRS using design thinking and systems approaches to tackle complex challenges.', tags: ['social lab', 'design thinking', 'systems change'], status: 'active', url: 'https://www.marsdd.com/startups/', orgType: 'lab', resources: ['programs', 'reports', 'advisory'], resourceLinks: { programs: 'https://www.marsdd.com/startups/' }, focusAreas: ['systems change', 'design thinking', 'public innovation'], targetAudience: ['general'] },

  // ═══════════ Incubators & Accelerators ═══════════
  { id: 'seo_toronto', name: 'Social Enterprise Ontario', sector: 'support', province: 'ON', city: 'Toronto', description: 'Provincial network advocating for social enterprise policy and providing peer support across Ontario.', tags: ['network', 'advocacy', 'social enterprise'], status: 'active', url: 'https://seontario.org', orgType: 'network', resources: ['events', 'advisory', 'online_platform'], resourceLinks: { events: 'https://seontario.org/', online_platform: 'https://seontario.org' }, focusAreas: ['social enterprise', 'policy advocacy'], targetAudience: ['general'] },
  { id: 'ccse', name: 'Canadian Centre for Social Entrepreneurship', sector: 'support', province: 'AB', city: 'Edmonton', description: 'Based at the University of Alberta School of Business. Supports social entrepreneurs through research, education, and community.', tags: ['university', 'social entrepreneurship'], status: 'active', orgType: 'incubator', resources: ['programs', 'curriculum', 'events'], focusAreas: ['social entrepreneurship', 'education'], url: 'https://www.ualberta.ca/en/business/index.html', resourceLinks: { programs: 'https://www.ualberta.ca/en/business/index.html', curriculum: 'https://www.ualberta.ca/en/business/index.html' }, targetAudience: ['general'] },
  { id: 'spring_impact', name: 'Spring Activator', sector: 'support', province: 'BC', city: 'Vancouver', description: 'Impact venture accelerator providing training, mentorship, and connection to capital for purpose-driven startups.', tags: ['accelerator', 'impact investing', 'venture'], founded: 2009, status: 'active', url: 'https://springactivator.ca/', orgType: 'accelerator', resources: ['programs', 'events', 'advisory'], resourceLinks: { programs: 'https://springactivator.ca/' }, focusAreas: ['impact investing', 'venture development', 'climate'], targetAudience: ['general'] },
  { id: 'shoal', name: 'SHOAL Centre (Social Hub of Action & Learning)', sector: 'support', province: 'NS', city: 'Halifax', description: 'Atlantic Canada hub for social entrepreneurs offering incubation, events, and community.', tags: ['hub', 'incubator', 'Atlantic'], status: 'active', orgType: 'incubator', resources: ['programs', 'events', 'workspace'], focusAreas: ['social enterprise', 'Atlantic Canada'], url: 'https://commongoodsolutions.ca', resourceLinks: { programs: 'https://commongoodsolutions.ca/' }, targetAudience: ['general'] },
  { id: 'sif', name: 'Social Innovation Forum (Toronto)', sector: 'support', province: 'ON', city: 'Toronto', description: 'Annual conference and gathering for the Canadian social innovation community. Not a permanent organization.', tags: ['conference', 'convening'], status: 'active', orgType: 'conference', resources: ['events'], targetAudience: ['general'] },
  { id: 'social_finance_forum', name: 'Social Finance Forum', sector: 'support', province: 'National', city: 'Toronto', description: 'Canada\'s premier annual social finance conference. Hosted by the MaRS Centre for Impact Investing.', tags: ['conference', 'social finance'], status: 'active', url: 'https://marsdd.com/', orgType: 'conference', resources: ['events'], resourceLinks: { events: 'https://marsdd.com/' }, targetAudience: ['general'] },
  { id: 'rise_asset', name: 'RISE Asset Development', sector: 'support', province: 'ON', city: 'Toronto', description: 'Provides microloans and business coaching to individuals with mental health and addiction challenges.', tags: ['microfinance', 'mental health', 'entrepreneurship'], founded: 2009, status: 'active', url: 'https://riseassetdevelopment.com', orgType: 'organization', resources: ['funding', 'advisory', 'programs'], resourceLinks: { programs: 'https://riseassetdevelopment.com/programs', funding: 'https://riseassetdevelopment.com/' }, focusAreas: ['mental health', 'entrepreneurship', 'financial inclusion'], targetAudience: ['disability'] },
  { id: 'bii', name: 'Black Innovation Initiative', sector: 'support', province: 'ON', city: 'Toronto', description: 'Incubator and accelerator programs specifically designed for Black entrepreneurs in Canada.', tags: ['incubator', 'Black entrepreneurs', 'equity'], status: 'active', orgType: 'incubator', resources: ['programs', 'advisory', 'funding'], focusAreas: ['entrepreneurship', 'racial equity'], targetAudience: ['black'], url: 'https://blackinnovation.ca', resourceLinks: { programs: 'https://blackinnovation.ca/programs', funding: 'https://blackinnovation.ca/funding' } },
  { id: 'indigenous_inc', name: 'Indigenous Innovation Initiative', sector: 'support', province: 'National', city: 'Winnipeg', description: 'Supports Indigenous-led social innovation and entrepreneurship through the I2 program and fellowships.', tags: ['Indigenous', 'innovation', 'fellowship'], status: 'active', url: 'https://indigenousinnovation.ca', orgType: 'incubator', resources: ['programs', 'funding', 'events'], resourceLinks: { programs: 'https://indigenousinnovation.ca/' }, focusAreas: ['Indigenous innovation', 'social enterprise'], targetAudience: ['indigenous'] },
  { id: 'she_incubator', name: 'SheEO / Coralus', sector: 'support', province: 'ON', city: 'Toronto', description: 'Radical generosity model funding and supporting women and non-binary entrepreneurs. Rebranded to Coralus.', tags: ['women', 'radical generosity', 'funding'], founded: 2015, status: 'active', url: 'https://coralus.world', orgType: 'fund', resources: ['funding', 'programs', 'events'], resourceLinks: { funding: 'https://coralus.world/ventures', programs: 'https://coralus.world/activators' }, fundingType: ['philanthropy', 'investment'], focusAreas: ['women entrepreneurship', 'social enterprise'], targetAudience: ['women'] },
  { id: 'futurpreneur', name: 'Futurpreneur Canada', sector: 'support', province: 'National', city: 'Toronto', description: 'National non-profit providing financing, mentorship and resources to aspiring business owners aged 18-39.', tags: ['youth', 'entrepreneurship', 'mentorship'], founded: 1996, status: 'active', url: 'https://futurpreneur.ca', orgType: 'organization', resources: ['funding', 'advisory', 'programs'], resourceLinks: { funding: 'https://futurpreneur.ca/', programs: 'https://futurpreneur.ca/en/get-started' }, fundingType: ['government', 'corporate'], focusAreas: ['youth entrepreneurship', 'startup support'], targetAudience: ['youth'] },
  { id: 'ywca_entr', name: 'YWCA Entrepreneurship Programs', sector: 'support', province: 'ON', city: 'Toronto', description: 'Entrepreneurship and business support programs targeted at women and gender-diverse individuals.', tags: ['women', 'entrepreneurship', 'gender equity'], status: 'active', url: 'https://ywcatoronto.org', orgType: 'program', resources: ['programs', 'advisory'], resourceLinks: { programs: 'https://ywcatoronto.org/our-programs' }, focusAreas: ['women entrepreneurship', 'economic empowerment'], targetAudience: ['women'] },
  { id: 'entrepr_north', name: 'EntrepreNorth', sector: 'support', province: 'National', city: 'Northern', description: 'Accelerator supporting entrepreneurship in Northern and Indigenous communities across Canada.', tags: ['accelerator', 'Northern', 'Indigenous'], status: 'active', url: 'https://entreprenorth.ca', orgType: 'accelerator', resources: ['programs', 'events'], resourceLinks: { programs: 'https://entreprenorth.ca/programs' }, focusAreas: ['entrepreneurship', 'Northern communities'], targetAudience: ['indigenous', 'rural'] },
  { id: 'innovate_calgary', name: 'Innovate Calgary – Social Innovation Hub', sector: 'support', province: 'AB', city: 'Calgary', description: 'Social innovation programming housed within Innovate Calgary at the University of Calgary.', tags: ['incubator', 'university'], status: 'active', url: 'https://innovatecalgary.com/social-innovation/', orgType: 'incubator', resources: ['programs'], resourceLinks: { programs: 'https://innovatecalgary.com/social-innovation/' }, focusAreas: ['social innovation'], targetAudience: ['general'] },
  { id: 'common_good', name: 'Common Good Solutions', sector: 'support', province: 'NS', city: 'Halifax', description: 'Atlantic Canada social enterprise incubator and accelerator providing advisory and programming.', tags: ['incubator', 'Atlantic'], status: 'active', url: 'https://commongoodsolutions.ca', orgType: 'incubator', resources: ['programs', 'advisory'], focusAreas: ['social enterprise', 'Atlantic Canada'], resourceLinks: { programs: 'https://commongoodsolutions.ca/', advisory: 'https://commongoodsolutions.ca/' }, targetAudience: ['general'] },
  { id: 'pillar_nonprofit', name: 'Pillar Nonprofit Network', sector: 'support', province: 'ON', city: 'London', description: 'Social enterprise hub and nonprofit capacity builder operating Innovation Works in London, Ontario.', tags: ['hub', 'nonprofit'], status: 'active', url: 'https://pillarnonprofit.ca', orgType: 'incubator', resources: ['programs', 'workspace', 'events'], resourceLinks: { workspace: 'https://pillarnonprofit.ca/innovation-works' }, focusAreas: ['social enterprise', 'nonprofit capacity'], targetAudience: ['general'] },
  { id: 'ccsip', name: 'Canadian Centre for Social Innovation & Place (CCSIP)', sector: 'support', province: 'National', city: 'Ottawa', description: 'National centre advancing social innovation through research, policy advocacy, and cross-sector collaboration. Publishes insight papers and convenes practitioners.', tags: ['research', 'policy', 'social innovation'], status: 'active', url: 'https://ccsip.org', orgType: 'organization', resources: ['reports', 'events', 'online_platform'], resourceLinks: { reports: 'https://ccsip.org/wp-content/uploads/2026/03/Social-Innovation-Now-Insight-Paper.pdf', events: 'https://ccsip.org/events', online_platform: 'https://ccsip.org' }, focusAreas: ['social innovation', 'policy', 'place-based change'], targetAudience: ['general'] },
  { id: 'collaborative_ssh', name: 'Collaborative SSH (McMaster)', sector: 'support', province: 'ON', city: 'Hamilton', description: 'Social sciences and humanities collaboration network based at McMaster University.', tags: ['network', 'research', 'university'], status: 'active', url: 'https://collaborativessh.humanities.mcmaster.ca/about-us/', orgType: 'network', resources: ['reports'], focusAreas: ['social sciences', 'social innovation'], resourceLinks: { reports: 'https://collaborativessh.humanities.mcmaster.ca/about-us/' }, targetAudience: ['general'] },

  // ═══════════ Francophone / Quebec Social Economy ═══════════
  { id: 'chantier', name: 'Chantier de l\'économie sociale', sector: 'support', province: 'QC', city: 'Montreal', description: 'Quebec\'s primary social economy support organization promoting cooperative development and policy advocacy.', tags: ['social economy', 'cooperative', 'Quebec'], status: 'active', url: 'https://chantier.qc.ca/?lang=en', orgType: 'organization', resources: ['programs', 'reports', 'advisory'], resourceLinks: { programs: 'https://chantier.qc.ca/services/accompagnement/', reports: 'https://chantier.qc.ca/publications/' }, focusAreas: ['social economy', 'cooperative development', 'policy'], targetAudience: ['francophone'] },
  { id: 'tiess', name: 'TIESS', sector: 'support', province: 'QC', city: 'Montreal', description: 'Territoires innovants en économie sociale et solidaire — knowledge transfer organization for social economy in Quebec.', tags: ['knowledge transfer', 'social economy', 'Quebec'], status: 'active', url: 'https://tiess.ca/', orgType: 'organization', resources: ['reports', 'programs', 'online_platform'], resourceLinks: { reports: 'https://tiess.ca/publications/', programs: 'https://tiess.ca/' }, focusAreas: ['knowledge transfer', 'social economy'], targetAudience: ['francophone'] },
  { id: 'esplanade_qc', name: 'Esplanade Québec', sector: 'support', province: 'QC', city: 'Montreal', description: 'Quebec-based incubator for social entrepreneurship.', tags: ['incubator', 'Quebec'], status: 'active', url: 'https://esplanadeqc.com/', orgType: 'incubator', resources: ['programs', 'advisory'], focusAreas: ['social entrepreneurship'], targetAudience: ['francophone'], resourceLinks: { programs: 'https://esplanadeqc.com/', advisory: 'https://esplanadeqc.com/' } },
  { id: 'rqis', name: 'Réseau québécois en innovation sociale (RQIS)', sector: 'support', province: 'QC', city: 'Quebec City', description: 'Quebec network bridging social innovation research and practice.', tags: ['network', 'research', 'Quebec'], status: 'active', url: 'https://rqis.org/', orgType: 'network', resources: ['events', 'reports'], focusAreas: ['social innovation research'], targetAudience: ['francophone'] },


  { id: 'esdc', name: 'ESDC', sector: 'government', province: 'National', city: 'Ottawa', description: 'Employment and Social Development Canada — federal ministry overseeing social programs, the Social Innovation and Social Finance Strategy, and the Investment Readiness Program.', tags: ['federal', 'social programs'], status: 'active', url: 'https://www.canada.ca/en/employment-social-development.html', orgType: 'organization', resources: ['funding', 'reports'], resourceLinks: { funding: 'https://www.canada.ca/en/employment-social-development/programs/social-innovation-social-finance.html', reports: 'https://www.canada.ca/en/employment-social-development/programs/social-innovation-social-finance/reports.html' }, targetAudience: ['general'] },
  { id: 'ised', name: 'ISED', sector: 'government', province: 'National', city: 'Ottawa', description: 'Innovation, Science and Economic Development Canada.', tags: ['federal', 'innovation'], status: 'active', url: 'https://ised-isde.canada.ca', orgType: 'organization', targetAudience: ['general'] },
  { id: 'osie', name: 'Ontario Social Innovation Exchange', sector: 'government', province: 'ON', city: 'Toronto', description: 'Initiated by the Ontario government to connect social innovators, government, and communities. A network rather than a permanent body — convened by Social Innovation Canada and partners. It facilitated dialogue on systems-change approaches within Ontario\'s policy landscape, bridging grassroots innovation with provincial strategy.', tags: ['provincial', 'social innovation', 'network', 'convening'], status: 'evolved', orgType: 'network', resources: ['events', 'reports'], focusAreas: ['social innovation', 'systems change', 'public policy', 'Ontario social economy'], targetAudience: ['general'] },
  { id: 'bc_sei', name: 'BC Social Enterprise Initiative', sector: 'government', province: 'BC', city: 'Victoria', description: 'British Columbia\'s strategy for social enterprise development.', tags: ['provincial', 'social enterprise'], status: 'active', url: 'https://www2.gov.bc.ca/', orgType: 'program', targetAudience: ['general'] },
  { id: 'nrc', name: 'NRC IRAP', sector: 'government', province: 'National', city: 'Ottawa', description: 'National Research Council\'s Industrial Research Assistance Program.', tags: ['federal', 'research', 'funding'], status: 'active', url: 'https://nrc.canada.ca/en/support-technology-innovation', orgType: 'program', resources: ['funding', 'advisory'], resourceLinks: { funding: 'https://nrc.canada.ca/en/support-technology-innovation' }, targetAudience: ['general'] },
  { id: 'irp', name: 'Investment Readiness Program (IRP)', sector: 'government', province: 'National', city: 'Ottawa', description: 'Federal program (2019–2024) that provides grants to help social purpose organizations become investment-ready.', tags: ['federal', 'social finance', 'grants'], founded: 2019, status: 'active', url: 'https://irp-ppi.ca', orgType: 'program', resources: ['funding'], resourceLinks: { funding: 'https://irp-ppi.ca/' }, focusAreas: ['social finance', 'investment readiness'], targetAudience: ['general'] },
  { id: 'social_finance_fund', name: 'Social Finance Fund (Federal)', sector: 'government', province: 'National', city: 'Ottawa', description: 'Federal fund to grow social finance market in Canada.', tags: ['federal', 'social finance'], status: 'active', url: 'https://www.canada.ca/en/employment-social-development/programs/social-innovation-social-finance/social-finance-fund.html', orgType: 'program', resources: ['funding'], resourceLinks: { funding: 'https://www.canada.ca/en/employment-social-development/programs/social-innovation-social-finance/social-finance-fund.html' }, focusAreas: ['social finance'], targetAudience: ['general'] },
  { id: 'qc_meie', name: 'Quebec MEIE – Social Economy Action Plan', sector: 'government', province: 'QC', city: 'Quebec City', description: 'Quebec ministry\'s plan d\'action gouvernemental en économie sociale 2020–2025.', tags: ['provincial', 'social economy', 'Quebec'], status: 'active', url: 'https://www.economie.gouv.qc.ca/', orgType: 'program', resources: ['funding', 'reports'], focusAreas: ['social economy'], targetAudience: ['francophone'] },
  { id: 'frq', name: 'Fonds de recherche du Québec (FRQ)', sector: 'government', province: 'QC', city: 'Quebec City', description: 'Quebec government research funder supporting social innovation research.', tags: ['provincial', 'research', 'Quebec'], status: 'active', url: 'https://frq.gouv.qc.ca/', orgType: 'program', resources: ['funding', 'reports'], focusAreas: ['research funding', 'social innovation research'], targetAudience: ['francophone'] },

  // ═══════════ Funders & Investors ═══════════
  { id: 'marsdd', name: 'MaRS Discovery District', sector: 'funders', province: 'ON', city: 'Toronto', description: 'Innovation hub connecting startups with capital and expertise. SiG founding partner that bridged social and tech innovation.', tags: ['innovation hub', 'capital', 'SiG partner'], founded: 2000, status: 'active', url: 'https://marsdd.com', orgType: 'organization', budgetRange: 'large', keyPeople: [{ name: 'Ilse Treurnicht', role: 'Former CEO' }, { name: 'Allyson Hewitt', role: 'SiG@MaRS Director' }], resources: ['funding', 'programs', 'workspace', 'events', 'advisory'], resourceLinks: { funding: 'https://www.marsdd.com/startups/', programs: 'https://www.marsdd.com/startups/', workspace: 'https://hubs.marsdd.com/', events: 'https://www.marsdd.com/news-and-insights/' }, focusAreas: ['tech innovation', 'social innovation', 'cleantech', 'health'], targetAudience: ['general'] },
  { id: 'bdc', name: 'BDC', sector: 'funders', province: 'National', city: 'Montreal', description: 'Business Development Bank of Canada — financing for entrepreneurs.', tags: ['bank', 'financing'], status: 'active', url: 'https://bdc.ca', orgType: 'fund', resources: ['funding', 'advisory'], resourceLinks: { funding: 'https://bdc.ca/en/financing' }, fundingType: ['government'], focusAreas: ['entrepreneurship', 'SME financing'], targetAudience: ['general'] },
  { id: 'community_fdn', name: 'Community Foundations of Canada', sector: 'funders', province: 'National', city: 'Ottawa', description: 'National network of 191 community foundations investing locally across Canada.', tags: ['community', 'philanthropy'], status: 'active', url: 'https://communityfoundations.ca', orgType: 'network', resources: ['funding', 'reports', 'events'], resourceLinks: { funding: 'https://communityfoundations.ca/find-a-community-foundation', reports: 'https://communityfoundations.ca/', events: 'https://communityfoundations.ca/' }, fundingType: ['philanthropy'], focusAreas: ['community development', 'local philanthropy'], targetAudience: ['general'] },
  { id: 'rbc_future', name: 'RBC Future Launch', sector: 'funders', province: 'National', city: 'Toronto', description: 'RBC\'s commitment to preparing youth for the future of work.', tags: ['corporate', 'youth'], status: 'active', url: 'https://rbc.com/futurelaunch', orgType: 'program', resources: ['funding', 'programs'], resourceLinks: { funding: 'https://rbc.com/futurelaunch', programs: 'https://rbc.com/futurelaunch' }, fundingType: ['corporate'], focusAreas: ['youth employment', 'skills development'], targetAudience: ['youth'] },
  { id: 'inspirit', name: 'Inspirit Foundation', sector: 'funders', province: 'ON', city: 'Toronto', description: 'Foundation supporting inclusion and pluralism through media, arts and youth engagement.', tags: ['inclusion', 'media'], status: 'active', url: 'https://inspiritfoundation.org', orgType: 'organization', resources: ['funding'], resourceLinks: { funding: 'https://inspiritfoundation.org/' }, fundingType: ['philanthropy'], focusAreas: ['inclusion', 'media', 'pluralism'], targetAudience: ['youth'] },
  { id: 'suncor_fdn', name: 'Suncor Energy Foundation', sector: 'funders', province: 'AB', city: 'Calgary', description: 'Corporate foundation that co-invested in social innovation curricula, including the Getting to Maybe Residency at Banff Centre.', tags: ['corporate', 'energy', 'social innovation'], status: 'active', url: 'https://suncor.com/sustainability/community-investment', orgType: 'organization', resources: ['funding'], resourceLinks: { funding: 'https://suncor.com/sustainability/community-investment' }, fundingType: ['corporate'], focusAreas: ['energy transition', 'social innovation', 'Indigenous communities'], targetAudience: ['general'] },
  { id: 'trico', name: 'Trico Charitable Foundation', sector: 'funders', province: 'AB', city: 'Calgary', description: 'Foundation promoting social entrepreneurship through the Social EnterPrize award and programs.', tags: ['philanthropy', 'social entrepreneurship'], status: 'active', url: 'https://tricofoundation.ca', orgType: 'organization', resources: ['funding', 'programs', 'events'], resourceLinks: { funding: 'https://tricofoundation.ca/our-programs/social-enterprize/', programs: 'https://tricofoundation.ca/our-programs/' }, fundingType: ['philanthropy'], focusAreas: ['social entrepreneurship'], targetAudience: ['general'] },
  { id: 'fondaction', name: 'Fondaction', sector: 'funders', province: 'QC', city: 'Montreal', description: 'Quebec-based impact investing fund supporting responsible and sustainable economy.', tags: ['impact investing', 'Quebec'], status: 'active', url: 'https://www.fondaction.com/en/', orgType: 'fund', resources: ['funding', 'reports'], resourceLinks: { funding: 'https://www.fondaction.com/en/', reports: 'https://www.fondaction.com/en/' }, fundingType: ['investment'], focusAreas: ['impact investing'], targetAudience: ['francophone'] },
  { id: 'desjardins', name: 'Desjardins Group', sector: 'funders', province: 'QC', city: 'Lévis', description: 'Largest federation of credit unions in North America, deeply rooted in cooperative finance and community development.', tags: ['cooperative', 'finance', 'Quebec'], status: 'active', url: 'https://www.desjardins.com/', orgType: 'organization', resources: ['funding', 'reports', 'programs'], resourceLinks: { funding: 'https://www.desjardins.com/', reports: 'https://www.desjardins.com/' }, fundingType: ['corporate', 'philanthropy'], focusAreas: ['community development', 'cooperative finance'], targetAudience: ['francophone'] },
  { id: 'raven', name: 'Raven Indigenous Capital Partners', sector: 'funders', province: 'BC', city: 'Vancouver', description: 'Impact investment firm focused exclusively on Indigenous entrepreneurship in Canada.', tags: ['impact investing', 'Indigenous'], status: 'active', url: 'https://www.ravencapitalpartners.com/', orgType: 'fund', resources: ['funding', 'reports'], resourceLinks: { funding: 'https://www.ravencapitalpartners.com/' }, fundingType: ['investment'], focusAreas: ['Indigenous entrepreneurship', 'impact investing'], targetAudience: ['indigenous'] },
  { id: 'nacca', name: 'NACCA', sector: 'funders', province: 'National', city: 'Ottawa', description: 'National Aboriginal Capital Corporations Association — supports Indigenous economic development through capital access and programming.', tags: ['Indigenous', 'capital', 'economic development'], status: 'active', url: 'https://nacca.ca/', orgType: 'fund', resources: ['funding', 'programs', 'reports'], resourceLinks: { funding: 'https://nacca.ca/indigenous-growth-fund/', programs: 'https://nacca.ca/indigenous-financial-institutions/', reports: 'https://nacca.ca/resources/' }, fundingType: ['government', 'philanthropy'], focusAreas: ['Indigenous economic development'], targetAudience: ['indigenous'] },

  // ═══════════ Social Enterprises ═══════════
  { id: 'lufa', name: 'Lufa Farms', sector: 'enterprise', province: 'QC', city: 'Montreal', description: 'Rooftop greenhouse farms delivering fresh food directly to customers.', tags: ['agriculture', 'sustainability'], founded: 2009, status: 'active', url: 'https://lufa.com', orgType: 'organization', resources: ['programs'], fundingType: ['earned_revenue', 'investment'], focusAreas: ['urban agriculture', 'food systems', 'sustainability'], resourceLinks: { programs: 'https://lufa.com/en' }, targetAudience: ['general'] },
  { id: 'bullfrog', name: 'Bullfrog Power', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Canada\'s leading green energy provider, now part of Spark Power.', tags: ['energy', 'green'], founded: 2005, status: 'active', url: 'https://bullfrogpower.com', orgType: 'organization', resources: ['programs'], fundingType: ['earned_revenue'], focusAreas: ['renewable energy', 'climate'], resourceLinks: { programs: 'https://bullfrogpower.com/' }, targetAudience: ['general'] },
  { id: 'eva', name: 'Eva Coop', sector: 'enterprise', province: 'QC', city: 'Montreal', description: 'Driver-owned cooperative ride-sharing platform.', tags: ['cooperative', 'mobility'], founded: 2016, status: 'active', url: 'https://eva.coop', orgType: 'organization', resources: ['online_platform'], fundingType: ['earned_revenue'], focusAreas: ['cooperative economy', 'mobility', 'gig economy'], resourceLinks: { online_platform: 'https://eva.coop' }, targetAudience: ['general'] },
  { id: 'hippy', name: 'HIPPY Canada', sector: 'enterprise', province: 'National', city: 'Ottawa', description: 'Home Instruction for Parents of Preschool Youngsters — family literacy program supporting newcomer and low-income families.', tags: ['education', 'families'], status: 'active', url: 'https://hippycanada.ca', orgType: 'program', resources: ['programs'], focusAreas: ['early childhood', 'family literacy', 'inclusion'], targetAudience: ['immigrant'], resourceLinks: { programs: 'https://hippycanada.ca/about-hippy' } },
  { id: 'chefsbooth', name: 'ChefsPlate', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Meal kit delivery focusing on reducing food waste.', tags: ['food', 'sustainability'], status: 'active', url: 'https://chefsplate.com', orgType: 'organization', resources: ['programs'], fundingType: ['earned_revenue'], focusAreas: ['food waste', 'sustainability'], resourceLinks: { programs: 'https://chefsplate.com' }, targetAudience: ['general'] },
  { id: 'roots_empathy', name: 'Roots of Empathy', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Founded by Mary Gordon. Classroom program developing empathy in children by exposing them to parent-baby relationships. Scaled internationally with proven impact on reducing aggression.', tags: ['education', 'empathy', 'children', 'systems change'], founded: 1996, status: 'active', url: 'https://rootsofempathy.org', orgType: 'organization', keyPeople: [{ name: 'Mary Gordon', role: 'Founder & President' }], resources: ['programs', 'reports', 'curriculum'], resourceLinks: { programs: 'https://rootsofempathy.org/programs', reports: 'https://rootsofempathy.org/research' }, fundingType: ['hybrid'], focusAreas: ['empathy education', 'violence prevention', 'child development'], targetAudience: ['general'] },
  { id: 'jump_math', name: 'JUMP Math', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Founded by John Mighton. Evidence-based math program demonstrating that all children can learn math through guided discovery.', tags: ['education', 'math', 'equity'], founded: 1998, status: 'active', url: 'https://jumpmath.org', orgType: 'organization', keyPeople: [{ name: 'John Mighton', role: 'Founder' }], resources: ['curriculum', 'reports', 'programs'], resourceLinks: { curriculum: 'https://jumpmath.org/ca/', reports: 'https://jumpmath.org/ca/' }, fundingType: ['hybrid'], focusAreas: ['math education', 'equity', 'evidence-based learning'], targetAudience: ['general'] },
  { id: 'snap', name: 'SNAP (Stop Now And Plan)', sector: 'enterprise', province: 'ON', city: 'Toronto', description: 'Created by Leena Augimeri at Child Development Institute. Evidence-based program helping children with behaviour problems before they escalate.', tags: ['children', 'behaviour', 'early intervention'], status: 'active', url: 'https://childdevelop.ca/snap', orgType: 'program', keyPeople: [{ name: 'Leena Augimeri', role: 'Creator' }], resources: ['programs', 'reports', 'curriculum'], resourceLinks: { programs: 'https://childdevelop.ca/snap', reports: 'https://childdevelop.ca/snap' }, focusAreas: ['early intervention', 'child behaviour', 'youth justice'], targetAudience: ['general'] },
  { id: 'efl', name: 'Energy Futures Lab', sector: 'enterprise', province: 'AB', city: 'Calgary', description: 'Multi-stakeholder platform convening diverse actors to advance Canada\'s energy transition through social innovation.', tags: ['energy transition', 'convening', 'systems change'], founded: 2014, status: 'active', url: 'https://energyfutureslab.com', orgType: 'lab', resources: ['events', 'reports', 'programs'], resourceLinks: { events: 'https://energyfutureslab.com/', reports: 'https://energyfutureslab.com/' }, focusAreas: ['energy transition', 'systems change', 'multi-stakeholder collaboration'], targetAudience: ['general'] },

  // ═══════════ Academia & Research ═══════════
  { id: 'waterloo_sil', name: 'WISIR (Waterloo Institute)', sector: 'academia', province: 'ON', city: 'Waterloo', description: 'Waterloo Institute for Social Innovation and Resilience. SiG founding partner led by Frances Westley, pioneering systems-level social change research and the SiG definition of social innovation.', tags: ['research', 'systems change', 'SiG partner', 'resilience'], founded: 2007, status: 'active', url: 'https://uwaterloo.ca/waterloo-institute-for-social-innovation-and-resilience', orgType: 'organization', keyPeople: [{ name: 'Frances Westley', role: 'J.W. McConnell Chair in Social Innovation' }, { name: 'Cheryl Rose', role: 'Former Director of Programs' }], resources: ['curriculum', 'reports', 'programs', 'events'], resourceLinks: { reports: 'https://uwaterloo.ca/waterloo-institute-for-social-innovation-and-resilience/publications', curriculum: 'https://uwaterloo.ca/waterloo-institute-for-social-innovation-and-resilience/' }, focusAreas: ['social innovation', 'resilience theory', 'systems change', 'complexity'], targetAudience: ['general'] },
  { id: 'sauder', name: 'Sauder S3i', sector: 'academia', province: 'BC', city: 'Vancouver', description: 'Centre for Social Innovation & Impact Investing at UBC Sauder School of Business.', tags: ['university', 'impact investing'], status: 'active', url: 'https://sauder.ubc.ca/', orgType: 'organization', resources: ['curriculum', 'reports'], resourceLinks: { curriculum: 'https://sauder.ubc.ca/', reports: 'https://sauder.ubc.ca/' }, focusAreas: ['impact investing', 'social innovation'], targetAudience: ['general'] },
  { id: 'munk', name: 'Munk School', sector: 'academia', province: 'ON', city: 'Toronto', description: 'School of Global Affairs and Public Policy at University of Toronto.', tags: ['policy', 'global affairs'], status: 'active', url: 'https://munkschool.utoronto.ca', orgType: 'organization', resources: ['curriculum', 'reports', 'events'], resourceLinks: { events: 'https://munkschool.utoronto.ca/events' }, focusAreas: ['global affairs', 'public policy'], targetAudience: ['general'] },
  { id: 'mcgill_mcconnell', name: 'McGill-McConnell Program', sector: 'academia', province: 'QC', city: 'Montreal', description: 'First graduate program for voluntary sector leaders in Canada. Co-designed by Frances Westley at McGill University, it seeded the complexity and systems thinking that became SiG.', tags: ['graduate program', 'voluntary sector', 'leadership'], founded: 1999, status: 'evolved', orgType: 'program', keyPeople: [{ name: 'Frances Westley', role: 'Program Designer' }], resources: ['curriculum'], focusAreas: ['voluntary sector leadership', 'systems thinking', 'complexity'], targetAudience: ['general'] },
  { id: 'banff_centre', name: 'Banff Centre (Getting to Maybe)', sector: 'academia', province: 'AB', city: 'Banff', description: 'Hosts the Getting to Maybe Social Innovation Residency, evolved from the Waterloo Graduate Diploma. Combines arts, nature and academic rigour for practitioner learning.', tags: ['residency', 'arts', 'practitioner learning'], url: 'https://banffcentre.ca', orgType: 'program', resources: ['programs', 'curriculum'], resourceLinks: { programs: 'https://banffcentre.ca/' }, targetAudience: ['general'] },

  // ═══════════ Conferences & Events ═══════════
  { id: 'sewf', name: 'Social Enterprise World Forum', sector: 'support', province: 'National', city: 'Toronto', description: 'International conference on social enterprise — Canada has hosted in 2013 and 2019.', tags: ['conference', 'international', 'social enterprise'], status: 'active', url: 'https://sewfonline.com', orgType: 'conference', resources: ['events', 'reports'], resourceLinks: { events: 'https://sewfonline.com' }, focusAreas: ['social enterprise', 'global exchange'], targetAudience: ['general'] },
  { id: 'si_summit', name: 'Social Innovation Summit', sector: 'support', province: 'National', city: 'Ottawa', description: 'Annual summit convened by Social Innovation Canada.', tags: ['conference', 'social innovation'], status: 'active', url: 'https://sicanada.org/events', orgType: 'conference', resources: ['events'], resourceLinks: { events: 'https://sicanada.org/events' }, targetAudience: ['general'] },

  // ═══════════ Indigenous-led Organizations ═══════════
  { id: 'indspire', name: 'Indspire', sector: 'support', province: 'National', city: 'Toronto', description: 'National Indigenous charity investing in education and building connections for Indigenous peoples.', tags: ['Indigenous', 'education', 'bursaries'], status: 'active', url: 'https://indspire.ca/', orgType: 'organization', resources: ['funding', 'programs', 'reports'], resourceLinks: { funding: 'https://indspire.ca/programs/students/', programs: 'https://indspire.ca/programs/students/', reports: 'https://indspire.ca/about/' }, focusAreas: ['Indigenous education', 'entrepreneurship'], targetAudience: ['indigenous'] },
  { id: 'crp', name: 'Conservation through Reconciliation Partnership', sector: 'support', province: 'National', city: 'National', description: 'Network supporting Indigenous-led conservation and reconciliation through IPCAs (Indigenous Protected and Conserved Areas).', tags: ['Indigenous', 'conservation', 'reconciliation'], status: 'active', url: 'https://conservation-reconciliation.ca/', orgType: 'network', resources: ['reports', 'programs'], resourceLinks: { reports: 'https://conservation-reconciliation.ca/' }, focusAreas: ['Indigenous-led conservation', 'reconciliation'], targetAudience: ['indigenous'] },

  // ═══════════ Co-op Sector ═══════════
  { id: 'cmc', name: 'Co-operatives and Mutuals Canada', sector: 'support', province: 'National', city: 'Ottawa', description: 'National organization representing co-operatives and mutuals across Canada.', tags: ['cooperative', 'advocacy', 'mutual aid'], status: 'active', url: 'https://canada.coop/', orgType: 'network', resources: ['reports', 'events', 'online_platform'], resourceLinks: { reports: 'https://canada.coop/publications/', events: 'https://canada.coop/events/congres-cmc-2026/', online_platform: 'https://canada.coop/devenir-membre/' }, focusAreas: ['cooperative development', 'advocacy'], targetAudience: ['general'] },
  { id: 'ccua', name: 'Canadian Credit Union Association', sector: 'funders', province: 'National', city: 'Toronto', description: 'National trade association for credit unions in Canada.', tags: ['credit union', 'cooperative finance'], status: 'active', url: 'https://ccua.com/', orgType: 'network', resources: ['reports', 'advisory'], resourceLinks: { reports: 'https://ccua.com/about-credit-unions/' }, focusAreas: ['credit union advocacy', 'financial cooperatives'], targetAudience: ['general'] },
  { id: 'arctic_coops', name: 'Arctic Co-operatives Limited', sector: 'enterprise', province: 'National', city: 'Winnipeg', description: 'Federation of community-owned co-operatives across Northern and Arctic Canada.', tags: ['cooperative', 'Northern', 'Indigenous'], status: 'active', url: 'https://arcticco-op.com/', orgType: 'organization', resources: ['programs', 'reports'], resourceLinks: { programs: 'https://arcticco-op.com/our-co-ops/', reports: 'https://arcticco-op.com/about-us/' }, focusAreas: ['Northern cooperative development'], targetAudience: ['indigenous', 'rural'] },
  { id: 'fcnq', name: 'FCNQ', sector: 'enterprise', province: 'QC', city: 'Baie-d\'Urfé', description: 'Fédération des coopératives du Nouveau-Québec — supports Inuit cooperative development in Northern Quebec.', tags: ['cooperative', 'Inuit', 'Northern'], status: 'active', url: 'https://fcnq.ca/', orgType: 'organization', resources: ['programs'], resourceLinks: { programs: 'https://fcnq.ca/coops/' }, focusAreas: ['Inuit cooperative development', 'Northern retail'], targetAudience: ['indigenous', 'francophone'] },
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
  { source: 'mcconnell', target: 'indigenous_inc', type: 'funds' },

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
  { source: 'marsdd', target: 'social_finance_forum', type: 'supports' },

  // Government relationships
  { source: 'esdc', target: 'siscan', type: 'governs' },
  { source: 'esdc', target: 'community_fdn', type: 'funds' },
  { source: 'esdc', target: 'irp', type: 'governs' },
  { source: 'ised', target: 'nrc', type: 'governs' },
  { source: 'bc_sei', target: 'radius', type: 'supports' },
  { source: 'osie', target: 'cse', type: 'supports' },
  { source: 'esdc', target: 'futurpreneur', type: 'funds' },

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
  { source: 'seo_toronto', target: 'cse', type: 'partners' },
  { source: 'she_incubator', target: 'esplanade', type: 'partners' },

  // Funder relationships
  { source: 'bdc', target: 'lufa', type: 'funds' },
  { source: 'bdc', target: 'bullfrog', type: 'funds' },
  { source: 'community_fdn', target: 'hippy', type: 'funds' },
  { source: 'inspirit', target: 'csi', type: 'funds' },
  { source: 'rbc_future', target: 'esplanade', type: 'funds' },
  { source: 'rbc_future', target: 'futurpreneur', type: 'funds' },
  { source: 'suncor_fdn', target: 'banff_centre', type: 'funds' },
  { source: 'suncor_fdn', target: 'efl', type: 'funds' },
  { source: 'efl', target: 'tamarack', type: 'partners' },

  // Incubator relationships
  { source: 'spring_impact', target: 'radius', type: 'partners' },
  { source: 'futurpreneur', target: 'bdc', type: 'partners' },
  { source: 'indigenous_inc', target: 'mcconnell', type: 'partners' },

  // New org relationships
  { source: 'siscan', target: 'si_summit', type: 'supports' },
  { source: 'siscan', target: 'sewf', type: 'partners' },
  { source: 'mcconnell', target: 'chantier', type: 'funds' },
  { source: 'mcconnell', target: 'raven', type: 'funds' },
  { source: 'mcconnell', target: 'indspire', type: 'funds' },
  { source: 'chantier', target: 'tiess', type: 'partners' },
  { source: 'chantier', target: 'esplanade_qc', type: 'supports' },
  { source: 'qc_meie', target: 'chantier', type: 'governs' },
  { source: 'qc_meie', target: 'fondaction', type: 'supports' },
  { source: 'frq', target: 'rqis', type: 'funds' },
  { source: 'desjardins', target: 'chantier', type: 'funds' },
  { source: 'raven', target: 'indigenous_inc', type: 'partners' },
  { source: 'nacca', target: 'raven', type: 'partners' },
  { source: 'nacca', target: 'entrepr_north', type: 'funds' },
  { source: 'cmc', target: 'desjardins', type: 'partners' },
  { source: 'cmc', target: 'arctic_coops', type: 'partners' },
  { source: 'cmc', target: 'fcnq', type: 'partners' },
  { source: 'ccua', target: 'desjardins', type: 'partners' },
  { source: 'esplanade', target: 'esplanade_qc', type: 'partners' },
  { source: 'crp', target: 'tides', type: 'partners' },
  { source: 'trico', target: 'efl', type: 'funds' },
  { source: 'fondaction', target: 'chantier', type: 'funds' },
  { source: 'ccsip', target: 'siscan', type: 'partners' },
  { source: 'mcconnell', target: 'ccsip', type: 'funds' },
];
