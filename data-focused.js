/**
 * Edmonton Complicity Map - Focused Dataset
 * Curated ~25 high-impact entities for narrative visualization
 * Generated: 2025-12-14
 */

// ============================================
// CURATED ENTITIES
// ============================================
const focusedEntities = [
  // === CENTRAL HUBS ===
  {
    id: "aimco",
    name: "AIMCo",
    category: "financial",
    subcategory: "Crown Corporation",
    structure: "Corporation",
    description: "Alberta Investment Management Corporation - Crown corporation that invests globally on behalf of Alberta pension, endowment, insurance and government fund clients.",
    occupationLink: "As of Q1 2025, AIMCo had >$15M in companies listed in the UN database of occupation-complicit companies. Investments include Airbnb, Amazon, Boeing, Caterpillar, Chevron, Microsoft, Motorola Solutions, Scotiabank, and more.",
    localPresence: true,  // Edmonton headquarters
    narrativeRole: "central_hub",
    narrativePriority: 10,
    narrativeBlurb: "Your pension funds invested in companies profiting from occupation"
  },
  {
    id: "uni_university_of_alberta",
    name: "University of Alberta",
    category: "universities",
    subcategory: "Edmonton University",
    structure: "University",
    description: "Alberta's largest university, with extensive research partnerships and investment holdings.",
    occupationLink: "Over the past four years, the UofA has invested more than $130 million per year in at least 46 companies that are well-known violators of Palestinians' human rights, including companies supplying or funding the Israeli military.",
    localPresence: true,  // Edmonton main campus
    narrativeRole: "central_hub",
    narrativePriority: 10,
    narrativeBlurb: "Over $130M/year invested in companies complicit in occupation"
  },
  {
    id: "ji_jewish_federation_of_edmonton",
    name: "Jewish Federation of Edmonton",
    category: "jewish_institutions",
    subcategory: "Advocacy",
    structure: "Organization",
    description: "Part of the Jewish Federations of North America network. Central coordinating body for Edmonton's Jewish community organizations, fundraising, and advocacy.",
    occupationLink: "In 2023-24, JFed Edmonton had $2.24M annual revenue, including $864,637 sent to United Israel Appeal. Actively lobbies universities and government on Israel-related issues.",
    localPresence: true,  // Edmonton office
    narrativeRole: "central_hub",
    narrativePriority: 9,
    narrativeBlurb: "Central hub coordinating pro-Israel advocacy in Edmonton"
  },

  // === CANADIAN BANKS ===
  {
    id: "scotiabank",
    name: "Scotiabank",
    category: "financial",
    subcategory: "Bank",
    structure: "Corporation",
    description: "One of Canada's top 5 big banks with significant presence across Alberta.",
    // TODO: Update - Scotiabank dumped Elbit stock, no longer largest foreign investor (but still greater than other Canadian banks)
    occupationLink: "Significant shareholder in Israeli weapons company Elbit Systems (recently reduced holdings). Significant investments in companies linked to the Occupation.",
    localPresence: true,  // Edmonton/Alberta branches
    narrativeRole: "connector",
    narrativePriority: 8,
    narrativeBlurb: "Major investor in Israeli weapons manufacturer Elbit"
  },
  {
    id: "royal_bank",
    name: "Royal Bank of Canada",
    category: "financial",
    subcategory: "Bank",
    structure: "Corporation",
    description: "Canada's largest bank by market capitalization.",
    occupationLink: "As of Q1 2025, RBC had $61B invested in complicit companies. Of those, $418M is in companies listed in the UN Database.",
    localPresence: true,  // Edmonton/Alberta branches
    narrativeRole: "connector",
    narrativePriority: 7,
    narrativeBlurb: "$61 billion invested in occupation-complicit companies"
  },
  {
    id: "bank_of_montreal",
    name: "Bank of Montreal",
    category: "financial",
    subcategory: "Bank",
    structure: "Corporation",
    description: "One of Canada's top 5 big banks.",
    occupationLink: "BMO subsidiary provided $90M loan to Elbit Systems in 2021. Significant investments in companies linked to the Occupation.",
    localPresence: true,  // Edmonton/Alberta branches
    narrativeRole: "connector",
    narrativePriority: 7,
    narrativeBlurb: "$90 million loan to Israeli weapons manufacturer"
  },
  {
    id: "td",
    name: "TD Bank",
    category: "financial",
    subcategory: "Bank",
    structure: "Corporation",
    description: "One of Canada's top 5 big banks.",
    occupationLink: "As of Q1 2025, TD had $19.4B invested in complicit companies, $1.8M of which was in companies listed in the UN Database.",
    localPresence: true,  // Edmonton/Alberta branches
    narrativeRole: "connector",
    narrativePriority: 6,
    narrativeBlurb: "$19.4 billion in occupation-complicit investments"
  },

  // === TECH GIANTS ===
  {
    id: "amazon",
    name: "Amazon",
    category: "tech",
    subcategory: "Tech Giant",
    structure: "Corporation",
    description: "World's largest online retailer and cloud storage provider with R&D presence in Edmonton.",
    occupationLink: "In 2021, Amazon secured the $1.1 billion 'Nimbus' contract to provide cloud services for Israeli government and military. AWS provides services to Israeli weapons manufacturers including Rafael and Israeli Aerospace Industries.",
    localPresence: true,  // R&D presence in Edmonton
    narrativeRole: "connector",
    narrativePriority: 9,
    narrativeBlurb: "$1.1 billion contract providing cloud services to Israeli military"
  },
  {
    id: "inv_microsoft",
    name: "Microsoft",
    category: "tech",
    subcategory: "Tech Giant",
    structure: "Corporation",
    description: "Global technology company with Azure cloud services.",
    occupationLink: "Provides cloud services to Israeli military through Project Nimbus partnership. AIMCo's largest investment in a BDS-targeted company.",
    localPresence: false,  // No Edmonton/Alberta presence
    narrativeRole: "endpoint",
    narrativePriority: 7,
    narrativeBlurb: "Cloud infrastructure for Israeli government and military"
  },

  // === MILITARY/DEFENSE ===
  {
    id: "inv_boeing",
    name: "Boeing",
    category: "military",
    subcategory: "Defense Contractor",
    structure: "Corporation",
    description: "World's largest aerospace company and major defense contractor.",
    occupationLink: "Supplies military aircraft and weapons systems to Israel. Significant investment target for AIMCo and UofA endowment.",
    localPresence: false,  // No Edmonton/Alberta presence
    narrativeRole: "endpoint",
    narrativePriority: 8,
    narrativeBlurb: "Supplies weapons systems to Israeli military"
  },
  {
    id: "inv_caterpillar",
    name: "Caterpillar",
    category: "military",
    subcategory: "Equipment",
    structure: "Corporation",
    description: "World's largest construction equipment manufacturer.",
    occupationLink: "Supplies bulldozers used in Palestinian home demolitions and settlement construction. Listed in UN database of occupation-complicit companies.",
    localPresence: false,  // No Edmonton/Alberta presence
    narrativeRole: "endpoint",
    narrativePriority: 8,
    narrativeBlurb: "Bulldozers used to demolish Palestinian homes"
  },
  {
    id: "il_rafael",
    name: "Rafael Advanced Defense Systems",
    category: "military",
    subcategory: "Israeli Weapons",
    structure: "Corporation",
    description: "Israeli state-owned weapons manufacturer developing Iron Dome and other systems.",
    occupationLink: "Major Israeli weapons manufacturer. EllisDon partnered with Rafael to adapt Iron Dome software. Receives cloud services from Amazon AWS.",
    localPresence: false,  // Israeli company
    narrativeRole: "endpoint",
    narrativePriority: 8,
    narrativeBlurb: "Israeli weapons manufacturer behind Iron Dome"
  },
  {
    id: "mil_cfb_suffield",
    name: "CFB Suffield",
    category: "military",
    subcategory: "Military Base",
    structure: "Military Base",
    description: "Canadian Forces Base in southeastern Alberta with extensive testing grounds.",
    occupationLink: "Drone testing site used by Israeli military companies for weapons testing and demonstration (2024).",
    localPresence: true,  // Alberta military base
    narrativeRole: "connector",
    narrativePriority: 7,
    narrativeBlurb: "Israeli weapons tested on Alberta soil"
  },
  {
    id: "fc_novatel",
    name: "NovAtel",
    category: "military",
    subcategory: "Defense Tech",
    structure: "Corporation",
    description: "Calgary-based precision GNSS positioning technology company.",
    occupationLink: "Supplies GNSS products to Israeli defense sector through Waldy Tech, an approved supplier to Elbit Systems and Rafael.",
    localPresence: true,  // Calgary headquarters
    narrativeRole: "connector",
    narrativePriority: 6,
    narrativeBlurb: "GPS technology supplied to Israeli weapons manufacturers"
  },

  // === CORPORATE ===
  {
    id: "chevron",
    name: "Chevron",
    category: "corporate",
    subcategory: "Energy",
    structure: "Corporation",
    description: "One of the world's largest oil companies with operations worldwide.",
    occupationLink: "Main extractor of fossil gas claimed by Israel in Eastern Mediterranean. Pipeline illegally crosses Palestinian EEZ in occupied Gaza.",
    localPresence: true,  // Edmonton operations
    narrativeRole: "endpoint",
    narrativePriority: 7,
    narrativeBlurb: "Extracts gas from waters claimed by Palestine"
  },
  {
    id: "fc_epcor",
    name: "EPCOR",
    category: "corporate",
    subcategory: "Utility",
    structure: "Corporation",
    description: "City of Edmonton utility providing power and water services.",
    occupationLink: "Used Israeli water tech company Arad Group as supplier for AMI project. Arad has direct ties to the Nakba, IOF, water apartheid, and settlements.",
    localPresence: true,  // Edmonton city utility
    narrativeRole: "connector",
    narrativePriority: 6,
    narrativeBlurb: "Edmonton utility using Israeli settlement technology"
  },
  {
    id: "il_arad_group",
    name: "Arad Group",
    category: "tech",
    subcategory: "Israeli Tech",
    structure: "Corporation",
    description: "Israeli water technology company providing smart metering solutions.",
    occupationLink: "Direct ties to the Nakba, IOF, water apartheid, and settlements. Supplies water meters used by EPCOR.",
    localPresence: false,  // Israeli company
    narrativeRole: "endpoint",
    narrativePriority: 6,
    narrativeBlurb: "Israeli company complicit in water apartheid"
  },

  // === GOVERNMENT/POLITICAL ===
  {
    id: "ind_stephen_harper",
    name: "Stephen Harper",
    category: "political",
    subcategory: "Individual",
    structure: "Individual",
    description: "Former Canadian Prime Minister (2006-2015), current AIMCo Board Chair.",
    occupationLink: "Long-time Christian Zionist. President of advisory committee for Awz Ventures, a Canadian-Israeli VC firm investing in military/security tech. Awz launched a 2021 accelerator in Tel Aviv with Israel's Ministry of Defense, Mossad, Shin Bet, and IOF.",
    localPresence: true,  // Alberta-based, chairs AIMCo
    narrativeRole: "connector",
    narrativePriority: 9,
    narrativeBlurb: "Former PM now chairs Alberta's pension fund, advises Israeli defense VCs"
  },
  {
    id: "gov_invest_alberta",
    name: "Invest Alberta",
    category: "political",
    subcategory: "Government Agency",
    structure: "Crown Agency",
    description: "Provincial agency promoting investment in Alberta.",
    occupationLink: "Israel-Alberta Centre of Excellence initiative signed June 2023 to facilitate Israeli businesses in Alberta. Stalled post-October 2023 but efforts to revive are underway.",
    localPresence: true,  // Alberta provincial agency
    narrativeRole: "connector",
    narrativePriority: 6,
    narrativeBlurb: "Provincial agency promoting Alberta-Israel business ties"
  },
  {
    id: "gov_ciirdf",
    name: "CIIRDF",
    category: "political",
    subcategory: "Government Program",
    structure: "Foundation",
    description: "Canada-Israel Industrial Research and Development Foundation.",
    occupationLink: "Funds bilateral tech partnerships between Canada and Israel. Has financed over 110 partnerships including with arms manufacturers like Elbit Systems.",
    localPresence: false,  // Federal program, no local presence
    narrativeRole: "connector",
    narrativePriority: 6,
    narrativeBlurb: "Government foundation funding Canada-Israel military tech partnerships"
  },

  // === NATIONAL/INTERNATIONAL ENDPOINTS ===
  {
    id: "nat_united_israel_appeal",
    name: "United Israel Appeal of Canada",
    category: "jewish_institutions",
    subcategory: "National Fundraiser",
    structure: "Charity",
    description: "National fundraising organization directing Canadian Jewish donations to Israel.",
    occupationLink: "$94.98M revenue in 2024. Sent $80.8M outside Canada ($77.9M to Israel). Capital assets outside Canada: $134M.",
    localPresence: false,  // National organization
    narrativeRole: "endpoint",
    narrativePriority: 7,
    narrativeBlurb: "$77.9 million transferred to Israel in 2024 alone"
  },
  {
    id: "elbit_systems",
    name: "Elbit Systems",
    category: "military",
    subcategory: "Israeli Weapons",
    structure: "Corporation",
    description: "Israel's largest private defense contractor.",
    // TODO: Update Scotiabank status - dumped much of Elbit stock but still significant Canadian investor
    occupationLink: "Major arms supplier to Israeli military. Scotiabank has significant holdings (reduced from previous largest foreign shareholder). BMO provided $90M loan. NovAtel supplies components.",
    localPresence: false,  // Israeli company
    narrativeRole: "endpoint",
    narrativePriority: 9,
    narrativeBlurb: "Israel's largest weapons manufacturer"
  }
];

// ============================================
// CURATED RELATIONSHIPS
// ============================================
const focusedRelationships = [
  // AIMCo investment network
  { source: "aimco", target: "amazon", type: "invests", strength: 3, note: "AIMCo holds Amazon shares" },
  { source: "aimco", target: "inv_microsoft", type: "invests", strength: 3, note: "AIMCo's largest BDS-target investment" },
  { source: "aimco", target: "inv_boeing", type: "invests", strength: 3, note: "AIMCo holds Boeing shares" },
  { source: "aimco", target: "inv_caterpillar", type: "invests", strength: 3, note: "AIMCo holds Caterpillar shares" },
  { source: "aimco", target: "chevron", type: "invests", strength: 3, note: "AIMCo holds Chevron shares" },
  { source: "aimco", target: "scotiabank", type: "invests", strength: 3, note: "AIMCo holds Scotiabank shares" },
  { source: "ind_stephen_harper", target: "aimco", type: "leads", strength: 5, note: "Stephen Harper is AIMCo Board Chair" },

  // University investment network
  { source: "uni_university_of_alberta", target: "amazon", type: "invests", strength: 3, note: "UofA endowment investment" },
  { source: "uni_university_of_alberta", target: "inv_microsoft", type: "invests", strength: 3, note: "UofA endowment investment" },
  { source: "uni_university_of_alberta", target: "inv_boeing", type: "invests", strength: 3, note: "UofA endowment investment" },
  { source: "uni_university_of_alberta", target: "inv_caterpillar", type: "invests", strength: 3, note: "UofA endowment investment" },
  { source: "uni_university_of_alberta", target: "scotiabank", type: "invests", strength: 3, note: "UofA endowment investment" },

  // Bank connections to Israeli weapons
  // TODO: Update Scotiabank/Elbit note when correct data available
  { source: "scotiabank", target: "elbit_systems", type: "invests", strength: 3, note: "Significant shareholder in Elbit (reduced holdings)" },
  { source: "bank_of_montreal", target: "elbit_systems", type: "funds", strength: 3, note: "$90M loan to Elbit in 2021" },

  // Tech to military connections
  { source: "amazon", target: "il_rafael", type: "services", strength: 4, note: "AWS cloud services for Rafael" },
  { source: "inv_microsoft", target: "il_rafael", type: "services", strength: 4, note: "Cloud services for Israeli military" },

  // Alberta military connections
  { source: "mil_cfb_suffield", target: "elbit_systems", type: "hosts", strength: 5, note: "Drone testing for Israeli companies" },
  { source: "fc_novatel", target: "elbit_systems", type: "supplies", strength: 4, note: "GNSS products via Waldy Tech" },
  { source: "fc_novatel", target: "il_rafael", type: "supplies", strength: 4, note: "GNSS products to Rafael" },

  // Edmonton local connections
  { source: "fc_epcor", target: "il_arad_group", type: "purchases", strength: 4, note: "Water meters from Israeli company" },

  // Jewish Federation network
  { source: "ji_jewish_federation_of_edmonton", target: "nat_united_israel_appeal", type: "funds", strength: 3, note: "$864,637 sent to UIA in 2023-24" },
  { source: "ji_jewish_federation_of_edmonton", target: "uni_university_of_alberta", type: "partners", strength: 2, note: "Donor relationship and regular meetings with leadership" },

  // Government programs
  { source: "gov_ciirdf", target: "elbit_systems", type: "funds", strength: 3, note: "Funded partnerships with arms manufacturers" },
  { source: "gov_invest_alberta", target: "gov_ciirdf", type: "partners", strength: 2, note: "Promote Canada-Israel business" },

  // Weapons supply chain
  { source: "inv_caterpillar", target: "elbit_systems", type: "partners", strength: 2, note: "Both supply Israeli military operations" },
  { source: "inv_boeing", target: "elbit_systems", type: "partners", strength: 2, note: "Defense industry collaboration" }
];

// ============================================
// NARRATIVE THEMES
// ============================================
const narrativeThemes = {
  public_money: {
    title: "Your Pension, Their Weapons",
    description: "Alberta's public pension fund invests in companies profiting from Israeli military operations",
    entities: ["aimco", "ind_stephen_harper", "inv_boeing", "inv_caterpillar", "amazon", "inv_microsoft", "scotiabank"],
    color: "#0A6B72"
  },
  banking: {
    title: "Banking on Occupation",
    description: "Canada's major banks have billions invested in occupation-complicit companies",
    entities: ["scotiabank", "royal_bank", "bank_of_montreal", "td", "elbit_systems"],
    color: "#7A6B52"
  },
  academic: {
    title: "Academic Normalization",
    description: "Universities invest in and partner with institutions complicit in human rights violations",
    entities: ["uni_university_of_alberta", "ji_jewish_federation_of_edmonton", "amazon", "inv_microsoft"],
    color: "#3D6A8C"
  },
  military_industrial: {
    title: "Military-Industrial Complex",
    description: "Alberta companies and bases directly support Israeli weapons development",
    entities: ["mil_cfb_suffield", "fc_novatel", "elbit_systems", "il_rafael", "inv_boeing"],
    color: "#5A6670"
  }
};

// ============================================
// CATEGORY DEFINITIONS
// ============================================
const focusedCategories = {
  financial: { name: "Financial", color: "#0A6B72" },
  universities: { name: "Universities", color: "#3D6A8C" },
  jewish_institutions: { name: "Jewish Institutions", color: "#8C7B4A" },
  tech: { name: "Technology", color: "#4A6B8C" },
  military: { name: "Military/Defense", color: "#5A6670" },
  corporate: { name: "Corporate", color: "#7A6B52" },
  political: { name: "Political", color: "#8C4A4A" }
};

// Export for use in focused.html
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { focusedEntities, focusedRelationships, narrativeThemes, focusedCategories };
}
