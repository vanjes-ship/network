/**
 * Edmonton Complicity Map - Data
 * Migrated from harmonized_entities.csv
 * Generated: 2025-12-16
 */

// ============================================
// ENTITIES
// ============================================
const entities = [
  {
    "id": "gov_001",
    "name": "A1 Train",
    "category": "political",
    "subcategory": "Infrastructure",
    "source": "csv"
  },
  {
    "id": "ecf_002",
    "name": "Abe & Esther Nobleman Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "No info found",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 11099}
  },
  {
    "id": "ecf_003",
    "name": "Abe & Joan Goldstein Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "JNF honorees; sponsored IOF speaker.",
    "website": "https://www.ecfoundation.org/funds/abe-joan-goldstein-fund/",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 13853}
  },
  {
    "id": "corp_004",
    "name": "Aecon",
    "category": "corporate",
    "subcategory": "Land/resources",
    "structure": "Corporation",
    "description": "Precursor companies date back to 1867 (Adam Clark's plumbing & gas company in Hamilton), 1898 (Lockerbie & Hole mechanical construction in Edmonton), and others. Today is one of the largest construction firms in Canada, and has built many major infrastructure projects in the country: Vancouver Ferry Terminal (1942), St. Lawrence Seaway (1954), Pierre Elliot Trudeau Airport (1960), Expo '67 Biosphere (1967), Gardiner Expressway (1966), Bloor-Danforth Subway (1966), Lester B. Pearson Airport (1973), CN Tower (1973), Vancouver Sky Train (1986), Quito International Airport (2013), Northeast Anthony Henday Drive (2016), John Hart Generating Station Replacement Project (2018), and many more. In 1987, Armbro Enterprises Inc. (predecessor to Aecon) was listed on TSX.",
    "occupationLink": "Joined special purpose company to build the $1.2bn Cross Israel Highway.; From 1999 to 2004, joined a special purpose concession company called Derech Eretz Highways Limited to built the $1.2bn Cross Israel Highway, modelled on Ontario's Highway 407 ETR (also built by Aecon).",
    "cities": "Edmonton; Main offices = Toronto, Vancouver, Calgary, Montreal; offices in Edmonton and Sherwood Park (and many other locations)",
    "website": "https://www.aecon.com",
    "references": "https://www.aecon.com/our-expertise/our-projects/landmark/cross-israel-highway",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "mil_005",
    "name": "Aeronautics Groups",
    "category": "military",
    "subcategory": "Military",
    "source": "csv"
  },
  {
    "id": "fin_006",
    "name": "AIMCo",
    "category": "financial",
    "subcategory": "Financial/Legal",
    "structure": "Corporation",
    "description": "Crown corporation that invests globally on behalf of Alberta pension, endowment, insurance and government fund clients.",
    "occupationLink": "Invests in companies involved in the Occupation.\n\n* As of Q1 of 2025, AIMCo had >$15M in companies listed in the UN database. Investments include Airbnb, Alphabet, Amazon, Boeing, Booking Holdings, Caterpillar, Chevron, Exxon Mobil, IBM, Meta, Microsoft, Motorola Solutions, Scotiabank, Teva Pharmaceuticals.\n* Most recent SEC 13-F filing: AIMCo sold all shares in Airbnb & Expedia. Microsoft (previously largest investment in BDS-targeted company) down to $50,089,187 (100,700 shares) from $141,055,945 (446,733 shares)",
    "cities": "Alberta; Edmonton (and other locations)",
    "website": "https://www.aimco.ca/",
    "powerStructure": "Provincial Crown corporation incorporated under the Alberta Investment Management Corporation Act. Board of Directors are appointed by the Alberta Lieutenant Governor in Council. Board members are identified at https://www.aimco.ca/who-we-are/governance - Stephen Harper, former Canadian Prime Minister and Calgary MP [https://lop.parl.ca/sites/ParlInfo/default/en_CA/People/Profile?personId=139], is the current AIMCo Board Chair. Harper is a long-time (Christian) Zionist and outspoken supporter of Israel [see for example https://pmc.ncbi.nlm.nih.gov/articles/PMC12126181, https://www.cbc.ca/news/politics/stephen-harper-vows-loyalty-to-israel-in-speech-to-knesset-1.2503393, https://nationalpost.com/news/world/israel-middle-east/stephen-harper-makes-surprise-trip-to-israel]. He is president of the advisory committee for Awz Ventures [https://www.awzventures.com/], a Canadian-Israeli venture capital firm that invests in military and security technology – including launching a start-up accelerator in 2021 in Tel Aviv in partnership with Israel's Ministry of Defense, Mossad, Shin Bet, and the IOF [https://breachmedia.ca/stephen-harper-awz-ventures-surveillance-tech-israel/].",
    "references": "* Nov 2023: https://www.theprogressreport.ca/aimco_owns_more_than_200_million_of_shares_in_companies_profiting_and_participating_in_the_illegal_occupation_and_genocide_in_palestine\n* Apr 2024: https://www.justpeaceadvocates.ca/alberta-investment-management-corp-aimc-investments-in-companies-complicit-with-international-law-violations/\n* Nov 2024: https://www.reuters.com/business/finance/alberta-dismisses-provincial-pension-managers-entire-board-citing-low-returns-2024-11-07/\n* Nov 2024: https://calgaryherald.com/opinion/columnists/bell-harper-is-new-aimco-chair-ucp-says-it-has-nothing-to-do-with-alberta-pension\n* Dec 2024: https://abpolecon.ca/2024/12/18/why-aimco-needs-more-scrutiny-and-transparency-part-3/\n* Jun 2025: https://www.justpeaceadvocates.ca/our-pensions-are-funding-genocide/\n* SEC filings: https://www.sec.gov/cgi-bin/browse-edgar?filenum=028-14085&action=getcompany\n* Nov 2025: https://www.sec.gov/Archives/edgar/data/1463559/000146355925000005/xslForm13F_X02/MajorUS-13F_AIMCo_2025-09-30.xml",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "corp_008",
    "name": "Air Products",
    "category": "corporate",
    "subcategory": "Land/resources",
    "structure": "Corporation",
    "description": "Air Products is a world-leading Industrial Gases company in operation for nearly 80 years. The Company provides industrial gases and related equipment to dozens of industries, including refining, chemical, metals, electronics, manufacturing, and food and beverage.",
    "occupationLink": "Air Products owns Oxygen & Argon Works, Ltd., which directly supplies gases to the Israeli military for use in combat operations. Air Products came to Edmonton in 2007 when it opened a hydrogen plant outside Fort Saskatchewan.",
    "cities": "Edmonton\nFort Saskatchewan",
    "website": "https://www.airproducts.ca/en-ca",
    "references": "https://web.archive.org/web/20250214114600/https://oxar.co.il/en/about-oxygen-argon-works\nhttps://www.airproducts.ca/company/news-center/2021/06/0609-air-products-net-zero-hydrogen-energy-complex-in-edmonton-alberta-canada\nhttps://www.airproducts.ca/company/news-center/2024/04/0423-air-products-to-build-commercial-scale-multi-modal-hydrogen-refueling-station-network-in-canada\nhttps://www.airproducts.com/energy-transition/canada-net-zero-hydrogen-energy-complex\nhttps://pub-edmonton.escribemeetings.com/filestream.ashx?DocumentId=251734\nhttps://lobbycanada.gc.ca/app/secure/ocl/lrs/do/vwRg?cno=370816&regId=960488#regStart\nhttps://www.prnewswire.com/news-releases/air-products-selected-by-boeing-to-supply-nitrogen-for-worlds-largest-autoclave-300402425.html\nhttps://www.powerandenergy.com/pdfs/OxarCompanyProfile.pdf",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "tech_009",
    "name": "Airbnb",
    "category": "tech",
    "subcategory": "Technology",
    "source": "csv"
  },
  {
    "id": "mil_010",
    "name": "Airbus Helicopters",
    "category": "military",
    "subcategory": "Weapons",
    "source": "csv"
  },
  {
    "id": "ecf_011",
    "name": "Al Osten Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "JNF honoree; funded facility in Israel.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 31215}
  },
  {
    "id": "mil_012",
    "name": "Alberta Aerospace and Technology Centre (AATC)",
    "category": "military",
    "subcategory": "Military/Police/Security",
    "description": "Partnership with EIA, Canadian North, Canadian Helicopters, EEDC, and GoA to allow flight simulators/training, remote operate vehicles, drone certification and more.",
    "cities": "Edmonton",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "ecf_013",
    "name": "Alex Davis Family Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "No info found",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 43978}
  },
  {
    "id": "tech_014",
    "name": "Alphabet",
    "category": "tech",
    "subcategory": "Technology",
    "source": "csv"
  },
  {
    "id": "tech_015",
    "name": "Amazon",
    "category": "tech",
    "subcategory": "R&D/Tech",
    "structure": "Corporation",
    "description": "The world’s largest online retailer and cloud storage provider. It is the main provider of cloud infrastructure and services for the Israeli government and military, US immigration authorities, and US prisons and police. Its online retail platform and its Whole Foods brick-and-mortar stores carry many products that are manufactured in settlements in the occupied West Bank, including Dead Sea cosmetics made by Ahava Dead Sea Laboratories, tahini products made by Ahdut/Achva, mounting systems made by Barkan, and others. [AFSC Investigate]",
    "occupationLink": "Overview [source]: Amazon opened its first R&D center in Israel in 2014. In 2019, the company expanded into consumer operations by launching local delivery services, offering products from Israeli brands in local currency. In 2021, Amazon, in partnership with Google, secured the $1.1 billion “Nimbus” government contract to provide cloud services for Israeli government ministries and public entities. Two years later, Amazon launched the AWS Israel (Tel Aviv) Region with three availability zones, greatly enhancing the occupation state’s cloud infrastructure.\n\nCloud services: Amazon Web Services = the company's cloud provider\n* In 2019, Amazon launched the first AWS infrastructure in Israel, opening an Amazon CloudFront edge location. In 2020, Amazon brought AWS Outposts and AWS Direct Connect to Israel, providing Israeli organizations with the ability to run AWS technology in their own data centers and establish dedicated connections back to the AWS Cloud. [source]\n* \"Project Nimbus, the joint $1.22 billion contract between Google and Amazon signed in 2021, provides cloud computing infrastructure, artificial intelligence and other technology services to the Israeli government and the Israeli military. Nimbus offers the platform for the Israeli military to run deadly AI programs such as Lavender and Gospel – crucial to the Gaza genocide.\" [source] During the Gaza genocide, AWS provided cloud computing and AI services to two huge Israeli arms manufacturers: Israeli Aerospace Industries and Rafael Advanced Defense Systems. [source]\n* In Aug 2023 AWS announced the launch of the AWS Israel region to not only provide cloud-based services to government ministries and other public entities, and allow developers, startups, entrepreneurs and enterprises to run applications and store data in data centers in Israel. Amazon estimated investing $7.2B in Israel from 2023-2037 through capital and operational expenditures for the construction, connection, operation and maintenance of the AWS Israel (Tel Aviv) data center operations. The construction and operation of the AWS Israel region was at that time estimated to add ~$13.9B to Israel’s GDP through 2037. [source]\n* In Sep 2025, after Microsoft cancelled some IOF access to Azure for storage of data resulting from mass surveillance of Palestinians, the Guardian reported that the highly sensitive data would be moved to AWS. [source]\n* A 2023 Amazon article spotlighted Bank Leumi as an AWS customer - Bank Leumi is one of the large Israeli banks, and is significantly involved in financing the Occupation. [source]\n* A 2023 Amazon article stated that AWS invests in training for Israeli developers and students through AWS Educate, AWS Academy, AWS re/Start, and other training and certification programs. AWS Educate and Academy programs provide free resources to Israeli students to accelerate cloud-related learning, through Bar Ilan University, Ben-Gurion University of the Negev, Holon Institute of Technology, Jerusalem College of Technology, and University of Haifa. Amazon launched AWS re/Start to focus on helping unemployed or underemployed individuals to launch a new cloud career - with applications in Israel through Appleseeds, Sigma Labs Jerusalem, and Analiza Cyber Intelligence. [source]\n* Amazon actively promotes hiring military veterans and their families worldwide. In Israel, its Tel Aviv office focuses on AWS roles like software engineers, architects, and data scientists. Because military service is mandatory, much of this workforce comes from elite Israeli military units such as Unit 8200. [source]\n\nSupporting Israeli startups:\n* AWS began supporting startups in Israel in 2013 through its AWS Activate program and in 2021 identified working with Israeli accelerator organizations such as 8200 EISP, F2 Venture Capital – thejunction, and TechStars as well as venture capital firms like Entrée Capital, Bessemer Venture Partners, Pitango, Vertex Ventures Israel, and Viola Group to support the rapid growth of their portfolio companies. [source]\n* In 2018, Amazon expanded to new offices in Tel Aviv, including AWS Experience Tel Aviv on Floor28 to support the growth of Israeli startups, enterprises, and government customers through technology-focused events and educational activities. [source]\n* Acquisitions: In 2015, Amazon acquired Annapurna Labs, a chipmaker based in Israel, for $370M. In 2019, it purchased CloudEndure, a cloud computing startup specializing in data migration and disaster recovery, for $250M. [source]\n* In 2025, AWS absorbed dozens of development employees from Israeli startup NeuroBlade [source]\n\nR&D:\n* Amazon pitches R&D teams in Tel Aviv and Haifa as responsible for conceiving, designing, and bringing to market features for consumer electronics products including Alexa and the Amazon Halo Band, and working on new AI technologies to enable shopping, cloud computing, and machine learning, particularly as it relates to computer vision. [source]\n\nOther:\n* Francesca Albanese repeatedly named Amazon in her June 2025 report, for providing cloud computing services (as noted above) and also for providing deliveries to settlements in the West Bank along with discriminatory anti-Palestinian pricing for deliveries of consumer goods.",
    "cities": "Edmonton (and other locations)",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "ecf_016",
    "name": "Anonymous (General Jewish Community)",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 64637}
  },
  {
    "id": "ecf_017",
    "name": "Anonymous Fund #34",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 16560}
  },
  {
    "id": "ecf_018",
    "name": "Anthony & Allison Russell Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Donated > $5k to JFed/UJA in 2018.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 22500}
  },
  {
    "id": "tech_019",
    "name": "Arad Group",
    "category": "tech",
    "subcategory": "Corporate",
    "source": "csv"
  },
  {
    "id": "ecf_020",
    "name": "Arliss & Tevie Miller Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Lead donor to UJA; involved in NCJWC and Hadassah-WIZO.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 222022}
  },
  {
    "id": "cul_021",
    "name": "Aviv Israeli Folk Dance Association",
    "category": "cultural",
    "subcategory": "Cultural/Religious",
    "structure": "Society",
    "description": "AIFDA is a non-profit cultural society in Alberta (but appears to only run programming in Edmonton). Their programming consists of two performance groups (AVIV & SHEMESH), a lesson program for K-grade 6, and two recreational Israeli dance classes. Annualy, AIFDA runs Festival Hatzafon, which showcases performances from local and international dancers.",
    "occupationLink": "AIFDA's mission statement is comprised of these points:\n- provide participants with a place to explore and deepen their connection to their heritage\n- provide participants with instruction in folk dances / a place to make new friends & strengthen existing ones\n- enrich the cultural mosaic of Edmonton by teaching about Jewish & Israeli culture\n- spread peace and tolerance to as many people as possible",
    "cities": "Edmonton",
    "website": "https://www.aifda.ca/",
    "powerStructure": "Stacey Leavitt-Wright is the past president of AIFDA",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "fin_022",
    "name": "Aviva Canada",
    "category": "financial",
    "subcategory": "Financial/Legal",
    "structure": "Corporation",
    "description": "Property and casualty insurance group, providing home, automobile, lifestyle, and business insurance to 2.5M customers in Canada. Subsidiary of UK-based Aviva plc, UK's leading diversified insurer (operates in the UK, Ireland, and Canada). [source]\n\nIn Alberta, Aviva is in the process of phasing out direct-to-consumer insurance but is still selling through brokers. [source] Aviva Trial Lawyers remains in Edmonton - it's a national in-house legal department servicing and employed by Aviva Canada, that defend customers of Aviva Canada. [source]",
    "occupationLink": "Of 5 major UK insurance companies, by far the leading investor in weapons companies associated with the Occupation [source]. Aviva issued a statement in Mar 2025 indicating it intends to increase investments in militarism [source].\n\nPalestine Action has repeatedly targeted Aviva for providing employers liability insurance for UAV Engines in Staffordshire, a drone engine factory owned by Elbit Systems. [source, source, source]",
    "cities": "Edmonton (and many other locations)",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "fin_023",
    "name": "Awz Ventures",
    "category": "financial",
    "subcategory": "Finance",
    "source": "csv"
  },
  {
    "id": "mil_025",
    "name": "Beechcraft",
    "category": "military",
    "subcategory": "Weapons",
    "source": "csv"
  },
  {
    "id": "mil_026",
    "name": "Bell Helicopters",
    "category": "military",
    "subcategory": "Weapons",
    "source": "csv"
  },
  {
    "id": "corp_027",
    "name": "Bennett Jones",
    "category": "corporate",
    "subcategory": "Financial/Legal",
    "structure": "Corporation",
    "description": "Canadian law firm.",
    "occupationLink": "Hosts 'Maple & Honey Forum' promoting Canada-Israel investments. Webinars promote Israeli tech investments; Has hosted the 'Maple & Honey Forum' since at least 2020, which is \"dedicated to promoting Canada-Israel investments, partnerships and support across industries, including technology, healthcare, cannabis, agri-tech, alternative energy and natural resources.\" Partners and associates include Elad Travis, Ted M. Shoub, Aaron Sonshine; Travis & Shoub are co-heads of Bennett Jones' Canada-Israel Initiative.",
    "cities": " drones; Edmonton (and many other locations)",
    "references": "Edmonton; Calgary; The Unlimited Potential of Drones: Investment and Collaboration Opportunities between Canada and Israel | Bennett Jones\nhttps://www.bennettjones.com/Blogs-Section/Remote-Health-Solutions-in-Canada-and-Israel-Here-to-Stay\nhttps://www.bennettjones.com/News/In-The-News/Israel-and-Canada-A-Partnership-To-Build-On",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "ji_028",
    "name": "Beth Israel (Orthodox)",
    "category": "jewish_institutions",
    "description": "Religious Zionist; refers to West Bank as Judea/Samaria; encourages aliyah; strong ties to Conservative Party.",
    "website": "https://www.familyshul.org/",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "cul_030",
    "name": "Beth Tzedek",
    "category": "cultural",
    "description": "Conservative synagogue; closed due to dwindling membership.",
    "source": "csv",
    "status": "Defunct (2017)"
  },
  {
    "id": "fin_032",
    "name": "BMO (Bank of Montreal)",
    "category": "financial",
    "subcategory": "Financial/Legal",
    "structure": "Corporation",
    "description": "One of Canada's top 5 big banks",
    "occupationLink": "Significant investments in companies linked to Occupation. BMO subsidiary provided a $90M loan to Elbit Systems in 2021.; As of Q1 2025, BMO had 22.3B invested in complicit companies. Of those investments, >1.4m is in companies listed in the UN Database (Airbnb, Bookings, Holdings, Expedia, Motorola Solutions, TripAdvisor).",
    "cities": "Alberta; Edmonton (and many other locations)",
    "references": "https://worldbeyondwar.org/breakupwithyourbank/; https://breachmedia.ca/revealed-bmo-bankrolled-israeli-weapons-maker-with-a-90m-loan/; * https://worldbeyondwar.org/breakupwithyourbank/\n* Jan 2023: https://breachmedia.ca/revealed-bmo-bankrolled-israeli-weapons-maker-with-a-90m-loan/\n* Nov 2023: https://bdscoalition.ca/2023/11/20/canadian-financial-institutions-supporting-apartheid-israel/\n* Nov 2024: https://www.justpeaceadvocates.ca/financial-institutions/\n* May 2025: https://www.justpeaceadvocates.ca/the-big-5-canadian-banks-have-over-132-billion-usd-invested-in-companies-complicit-in-israels-occupation-apartheid-and-genocide/",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "mil_034",
    "name": "Boeing",
    "category": "military",
    "subcategory": "Weapons",
    "source": "csv"
  },
  {
    "id": "tech_035",
    "name": "Booking Holdings",
    "category": "tech",
    "subcategory": "Technology",
    "source": "csv"
  },
  {
    "id": "mil_036",
    "name": "Bristow Instruments",
    "category": "military",
    "subcategory": "Military/Police/Security",
    "structure": "Corporation",
    "description": "Sales and servicing of aircraft instruments, accessories, and components for both fixed-wing and rotary aircraft; also offers ground equipment repair and calibration services for torque wrenches, digital multimeters, calipers, pressure gauges, dial indicators, and micrometers. Founded in 1955 and has a local 8,000sq ft facility. \"Our customers are passenger airlines, commercial operators, private operators, and military, and range across the globe from Australia to Asia to Europe to the Middle East to North America.\" They list their capabilities as over 5,500 line items; they are a Transport Canada Approved Maintenance Organization (#204-92), Transport Canada Parts Distributor (111-94), EASA maintenance facility and Controlled Goods facility. Website indicates they will soon open Bristow Drone (parts/repair facility), Bristow Battery (for aircraft), and Bristow Liquid (for inventory/workflow management softwares) - https://www.bristow.ca/services",
    "occupationLink": "Services aircraft. Lists partners (Airbus; They list Airbus Helicopters (Airbus company), Bell Helicopters (Textron company), Beechcraft (Textron company), and Sikorsky (Lockheed Martin company) on their website, https://www.bristow.ca/instrumentsandavionics.\n\nAirbus, Textron, and Lockheed Martin are IOF suppliers and Airbus has a longstanding relationship with Israel Aerospace Industries.",
    "cities": " Bell; HQ = Sherwood Park; also operates in (Kelowna, BC.",
    "website": "https://www.bristow.ca/",
    "powerStructure": "Part of the Maverick Aviation Group, https://www.maverickaviationgroup.ca",
    "references": "Sikorsky) which supply the IOF.; https://maxcraft.ca/products/\nhttps://www.bristow.ca/equipment-tools",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "gov_038",
    "name": "Canada-Israel Energy Science and Technology (CIEST) Fund",
    "category": "political",
    "occupationLink": "Facilitates bilateral development of energy tech (tar sands). All seven projects tie to Alberta. One project involved UofA. Recommendation in 2016 was to expand.",
    "cities": "Alberta",
    "references": "https://natural-resources.canada.ca/funding-partnerships/canada-israel-energy-science-technology-fund",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "gov_039",
    "name": "Canada-Israel Industrial Research and Development Foundation (CIIRDF)",
    "category": "political",
    "occupationLink": "Promotes joint R&D. Financed 110+ bilateral partnerships engaging 200+ companies",
    "cities": " including arms companies. Alberta signed MOU under this framework.",
    "references": "Est. 1994",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "ji_040",
    "name": "Canadian Hadassah-WIZO (CHW)",
    "category": "jewish_institutions",
    "subcategory": "Jewish",
    "description": "Supports projects in Israel (health, social services); locally volunteers work out of JFed office.",
    "website": "https://chw.ca/contact/",
    "craNumber": "135506483 RR 0001",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "mil_041",
    "name": "Canadian Helicopters",
    "category": "military",
    "subcategory": "Military/Police/Security",
    "structure": "Corporation",
    "description": "Largest Canadian helicopter transportation services company, with 25 bases, and fleet of 90+ light/medium/heavy lift helicopters. Also provides maintenance and flight training.\n\nHas affiliated AMOs - Heli-Welders Canada Ltd. & Nampa Valley Helicopters Inc. - providing service for OEM equipment including Agusta Westland, Bell Helicopters, Airbus Helicopters, Robinson, and Sikorsky aircraft.",
    "cities": "Edmonton (and many other locations)",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "corp_042",
    "name": "Caterpillar",
    "category": "corporate",
    "subcategory": "Infrastructure",
    "source": "csv"
  },
  {
    "id": "ecf_043",
    "name": "Catherine Miller & Len Dolgoy Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Supported JNF scholarships; JNF Negev Gala honorees.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 28202}
  },
  {
    "id": "med_044",
    "name": "CBC",
    "category": "media",
    "subcategory": "Media",
    "structure": "Corporation",
    "description": "Crown corporation that is the Canadian public broadcaster for both radio and TV. Governed by the Broadcasting Act, under a board of directors -- is directly responsible to Parliament through the Department of Canadian Heritage.",
    "occupationLink": "May 2024 Breach article by former CBC producer exposed APR within CBC, and silencing of reporters [source]. June 2024 open letter to CBC outlined years of APR in decisions by CBC [source]. Nov 2025 JPA analysis of 16 complaints indicated a pattern of pro-Israel bias and anti-Palestinian racism [source].",
    "cities": "Edmonton (and many other locations)",
    "website": "https://www.cbc.ca/",
    "references": "https://www.justpeaceadvocates.ca/cbc-owes-the-people-of-palestine-an-apology-2/\n\nwww.justpeaceadvocates.ca/cbcs-treatment-of-complaints-related-to-palestine-and-israels-genocide-since-2023/",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "mil_045",
    "name": "CFB Suffield",
    "category": "military",
    "occupationLink": "Drone testing site used by Israeli military companies to test arms tech.",
    "cities": "Suffield",
    "references": "https://www.readthemaple.com/canada-to-host-tests-of-israeli-arms-tech-used-on-palestinians/; https://albertapolitics.ca/2024/05/guest-post-israeli-weapons-manufacturers-will-soon-be-using-alberta-as-a-testing-ground-to-market-their-latest-weapons/",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "corp_048",
    "name": "Chevron",
    "category": "corporate",
    "subcategory": "Land/resources",
    "structure": "Corporation",
    "description": "Multinational energy corporation: Oil, natural gas, transporation fuels, lubricants, chemicals & additives,",
    "occupationLink": "Extractor of fossil gas in Eastern Mediterranean. Implicated in transfer of gas through pipeline crossing Palestinian EEZ and pillage of Gaza gas reserves.; Chevron is the leading fossil gas extractor for Israel Eastern Mediterranean. Chevron runs natural gas extraction and pipelines off the shore of Palestine, making it a major partner in Israeli energy apartheid, the military blockade on Gaza, and the illegal exploitation of Palestinian land and resources.",
    "cities": "Edmonton (and many other locations)",
    "website": "https://www.chevron.com/",
    "references": "https://www.bdsmovement.net/chevron; https://israel.chevron.com/en; https://investigate.afsc.org/company/chevron; https://afsc.org/chevron-fuels-israeli-apartheid-and-war-crimes; * https://israel.chevron.com/en\n* https://www.bdsmovement.net/chevron\n* https://investigate.afsc.org/company/chevron\n* Jan 2025: https://afsc.org/chevron-fuels-israeli-apartheid-and-war-crimes\n* Sep 2025: https://www.reuters.com/business/energy/chevron-israeli-pipeline-operator-kickstart-new-gas-pipeline-egypt-2025-09-16/",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "cz_049",
    "name": "Christians United for Israel (CUFI) - Canada",
    "category": "christian_zionist",
    "subcategory": "Christian",
    "description": "\"Non-denominational coalition of individual Christians and Christian organizations from across Canada dedicated to actively supporting the Nation of Israel and its People\". Rabid anti-Palestinian & anti-Muslim racist and historical revisionist (https://cufi.ca/zion/) group. Promotes an \"Israel Pledge\" (http://cufi.ca/zion/israel-pledge/). Chaired by right-wing organizer Charles McVety (https://en.wikipedia.org/wiki/Charles_McVety), president of Canada Christian College, who campaigned to repeal the law legalizing same-sex marriage. CUFI is a big and politically influential org in the usa (https://cufi.org/) (over 1 million members), seems more marginal in canada and not to have much presence outside ontario. In 2016 they did a Standing for Israel tour that included an event in edmonton (https://albertajewishnews.com/3456-2/), but I’m not finding anything more recent. Edmonton West MP Kelly McCauley gave a speech at that 2016 event.",
    "website": "https://cufi.ca/zion/",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "fin_050",
    "name": "CIBC",
    "category": "financial",
    "subcategory": "Financial/Legal",
    "structure": "Corporation",
    "description": "One of Canada's top 5 big banks",
    "occupationLink": "Significant investments in companies linked to the Occupation.; As of Q1 2025, CIBC had $11.1B invested in complicit companies. Of those investments, $587 thousand was in companies listed in the UN Database (including Airbnb, Bookings, Holdings, Expedia, & Motorola Solutions)",
    "cities": "Alberta; Edmonton (and many other locations)",
    "references": "https://worldbeyondwar.org/breakupwithyourbank/; https://bdscoalition.ca/2023/11/20/canadian-financial-institutions-supporting-apartheid-israel/; * https://worldbeyondwar.org/breakupwithyourbank/\n* Nov 2023: https://bdscoalition.ca/2023/11/20/canadian-financial-institutions-supporting-apartheid-israel/\n* Nov 2024: https://www.justpeaceadvocates.ca/financial-institutions/\n* May 2025: https://www.justpeaceadvocates.ca/the-big-5-canadian-banks-have-over-132-billion-usd-invested-in-companies-complicit-in-israels-occupation-apartheid-and-genocide/",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "gov_051",
    "name": "CIIRDF / Canadian Gas Association",
    "category": "political",
    "occupationLink": "MOU to facilitate cybersecurity collaboration in natural gas delivery. Pilot fund announced by Amarjeet Sohi (then Minister). Likely funds went to AB companies.",
    "cities": "Alberta (implied)",
    "references": "https://www.cga.ca/news/ciirdf-and-the-canadian-gas-association-cga-strike-collaboration-to-advance-cybersecurity-in-the-canadian-natural-gas-delivery-industry/; https://www.canada.ca/en/global-affairs/news/2018/09/launch-of-canada-israel-cybersecurity-program-for-energy-sector.html; https://www.startupvillageyokneam.org/rd-competitions/2018/10/9/rcanada-israel-cyber-security-cooperation-for-the-energy-sector",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "gov_052",
    "name": "CIJA",
    "category": "political",
    "subcategory": "Political",
    "structure": "Society",
    "cities": "Edmonton or Calgary (TBD)",
    "references": "* Aug 2025: July announcement https://www.instagram.com/p/DLsz7CrvPCH/ ; Aug job posting, https://www.cija.ca/vice_president_alberta\n* Jul 2024: https://x.com/CIJAinfo/status/1809379232092676523?lang=bg\n* Nov 2024: https://x.com/CIJAinfo/status/1854533070390485067 ; https://www.linkedin.com/posts/cija_cija-is-grateful-to-the-many-elected-officials-activity-7260360818939109376-AmEX\n* 2023: https://www.cija.ca/jewish_community_priorities_alberta_2023\n* Sep 2022: https://www.cija.ca/alberta_ihra",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "med_053",
    "name": "Cineplex",
    "category": "media",
    "subcategory": "Media",
    "structure": "Corporation",
    "occupationLink": "Several Edmonton outlets have showed pro-Israel propaganda films: https://albertajewishnews.com/award-winning-film-the-road-between-us-is-screening-in-calgary-and-edmonton-this-week/ , https://www.instagram.com/p/DIBwj4TJaW7/",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "ecf_054",
    "name": "City Lumber Corporation / John & Zita Rosen Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "No info found",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 13779}
  },
  {
    "id": "uni_055",
    "name": "Concordia University of Edmonton (CUE)",
    "category": "universities",
    "subcategory": "Discrimination",
    "cities": "Edmonton",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "corp_056",
    "name": "COSIA (Canada’s Oil Sands Innovation Alliance)",
    "category": "corporate",
    "subcategory": "Energy",
    "occupationLink": "Scouts international tech for oil sands solutions. Evaluated 20+ Israeli tech proposals with CIIRDF; selected approx 6 for further evaluation.",
    "cities": "Calgary",
    "references": "https://pathwaysalliance.ca/stories/cosia-taps-into-global-innovation-community-to-help-solve-complex-challenges-in-oil-sands/; https://thecjn.ca/uncategorized/a-dramatic-innovation-in-the-canada-israel-relationship/",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "ecf_057",
    "name": "David & Pamela Margolus Family Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Donors to Camp Hatikvah (Zionist roots); JFed/UJA donors.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 18756}
  },
  {
    "id": "ecf_058",
    "name": "David & Stacey Cynamon Family Endowment Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Family foundation donates to Zionist orgs (UJA, FSWC, JNF) and Israeli institutions.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 150655}
  },
  {
    "id": "ecf_059",
    "name": "Davidow Family Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Past JAHSENA exec; donor to JFed/UJA.",
    "website": "https://www.ecfoundation.org/funds/davidow-family-fund/",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 10657}
  },
  {
    "id": "gov_060",
    "name": "Derech Eretz Highways Ltd",
    "category": "political",
    "subcategory": "Infrastructure",
    "source": "csv"
  },
  {
    "id": "ecf_061",
    "name": "Dianne & Irving Kipnes Family EJCCF Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Supports Zionist organizations (see Kipnes Foundation).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 162428}
  },
  {
    "id": "ecf_062",
    "name": "Dianne and Irving Kipnes Foundation",
    "category": "ecf_funds",
    "subcategory": "Foundation",
    "description": "Private foundation; major donor to JFed, JNF, and other Zionist advocacy groups.",
    "craNumber": "890553449 RR 0001",
    "source": "csv",
    "status": "Active",
    "financials": {"assets": 4300000}
  },
  {
    "id": "corp_063",
    "name": "Dunmore Solar Inc / Teralight",
    "category": "corporate",
    "subcategory": "Energy",
    "occupationLink": "Teralight (Israeli) owns controlling interest in Dunmore Solar Inc. 70% of power generated will go to unnamed Canadian energy giant; 30% to free market.",
    "cities": "Medicine Hat",
    "references": "https://majorprojects.alberta.ca/details/Dunmore-Solar-Project/4456; https://prd-api-efiling20.auc.ab.ca/Anonymous/DownloadPublicDocumentAsync/843507; https://renewablesnow.com/news/israels-teralight-strikes-mou-for-off-take-from-canadian-solar-farm-834509/",
    "source": "csv"
  },
  {
    "id": "ecf_064",
    "name": "Edmonton Jewish Community Charitable Foundation (EJCCF)",
    "category": "ecf_funds",
    "subcategory": "Foundation",
    "description": "Endowment fund managed by Edmonton Community Foundation (ECF); grants mostly to local Jewish orgs.",
    "website": "https://www.jewishedmonton.org/edmonton-jewish-charitable-foundation",
    "craNumber": "834197964 RR 0001",
    "source": "csv",
    "status": "Active",
    "financials": {"revenue": 349}
  },
  {
    "id": "mil_065",
    "name": "Elbit Systems",
    "category": "military",
    "subcategory": "Military",
    "source": "csv"
  },
  {
    "id": "corp_066",
    "name": "EllisDon",
    "category": "corporate",
    "subcategory": "Land/resources",
    "structure": "Corporation",
    "description": "Employee-owned construction services company headquartered in Ontario, with offices worldwide. Involved in major building demolition/construction and transportation infrastructure (e.g., highways / LRT).",
    "occupationLink": "Partnered with Rafael to adapt Iron Dome software to a smart grid management system for Polycon Industries.; Partnered with Rafael Advanced Defense Systems to adapt Rafael's “autonomous decision-making” Iron Dome software to a smart grid management system for project partner Polycon Industries’ combined heat and power plant.",
    "cities": "Edmonton; Edmonton (and many other locations)",
    "website": "https://www.ellisdon.com/",
    "references": "https://natural-resources.canada.ca/funding-partnerships/canada-israel-energy-science-technology-fund; * https://natural-resources.canada.ca/funding-partnerships/canada-israel-energy-science-technology-fund\n*",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "corp_067",
    "name": "EPCOR (City of Edmonton)",
    "category": "corporate",
    "subcategory": "Utilities",
    "occupationLink": "Mandated installation of meter-reading devices made by Arad Group which has ties to Nakba",
    "cities": " IOF",
    "references": "and settlements.",
    "source": "csv"
  },
  {
    "id": "mil_068",
    "name": "Exercise Maple Flag",
    "category": "military",
    "source": "csv"
  },
  {
    "id": "corp_069",
    "name": "Exxon Mobil",
    "category": "corporate",
    "subcategory": "Energy",
    "source": "csv"
  },
  {
    "id": "gov_070",
    "name": "Federation of Israeli Chambers of Commerce",
    "category": "political",
    "subcategory": "Government",
    "source": "csv"
  },
  {
    "id": "ecf_071",
    "name": "Friends of Cory Felber Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "JNF Canada National Board member.",
    "website": "https://www.ecfoundation.org/funds/friends-of-cory-felber-fund/",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 25650}
  },
  {
    "id": "mil_073",
    "name": "General Dynamics",
    "category": "military",
    "subcategory": "Weapons",
    "occupationLink": "Supplies Israel with artillery ammunition and bombs for attack jets. Developed F-16 (manufactured by Lockheed since 1993).",
    "cities": "Calgary",
    "references": "https://gdmissionsystems.ca/contact-us; https://afsc.org/gaza-genocide-companies",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "ecf_074",
    "name": "Gerald Swersky BBYO Memorial Scholarship Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Supports BBYO (Zionist youth org).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 13094}
  },
  {
    "id": "gov_075",
    "name": "Government of Alberta",
    "category": "political",
    "occupationLink": "Alberta exported $16.6M to Israel in 2024 (up 38.08% from 2023). Top 3 exports: Food & Agriculture ($9.1M). Imports from Israel averaged $17.3M (2014-2018).",
    "cities": "Alberta",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "tech_076",
    "name": "Greencells Group",
    "category": "tech",
    "subcategory": "Corporate",
    "source": "csv"
  },
  {
    "id": "ecf_078",
    "name": "Hillel Eugene Brody Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Supports Hillel (Zionist campus org).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 13798}
  },
  {
    "id": "ecf_079",
    "name": "Hirsch Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Possible relation to Baron de Hirsch Fund (colonization schemes).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 110387}
  },
  {
    "id": "tech_080",
    "name": "IBM",
    "category": "tech",
    "subcategory": "Technology",
    "source": "csv"
  },
  {
    "id": "gov_081",
    "name": "Invest Alberta / Calgary Chamber",
    "category": "political",
    "occupationLink": "Signed agreement to establish Israel-Alberta Centre of Excellence as conduit for business. Stalled after Oct 2023",
    "cities": " efforts now moving forward.",
    "references": "June 2023",
    "source": "csv"
  },
  {
    "id": "mil_082",
    "name": "IOF",
    "category": "military",
    "subcategory": "Military",
    "source": "csv"
  },
  {
    "id": "mil_083",
    "name": "IOF / RCAF",
    "category": "military",
    "occupationLink": "IOF participated in international war games exercise at the Cold Lake Air Weapons Range.",
    "cities": "Cold Lake",
    "references": "https://briarpatchmagazine.com/articles/view/good-night-battle-of-britain-good-morning-gaza; https://www.canada.ca/en/department-national-defence/maple-leaf/rcaf/2019/01/exercise-maple-flag.html",
    "source": "csv"
  },
  {
    "id": "ecf_084",
    "name": "Isadore Burstyn Holocaust Education Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "JFed/UJA fund; supports Zionist approach to Holocaust education.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 18010}
  },
  {
    "id": "gov_085",
    "name": "Israel",
    "category": "political",
    "subcategory": "Government",
    "source": "csv"
  },
  {
    "id": "gov_086",
    "name": "Israel (Gas Extraction)",
    "category": "political",
    "subcategory": "Government",
    "source": "csv"
  },
  {
    "id": "gov_087",
    "name": "Israel (Global Imports/Exports)",
    "category": "political",
    "subcategory": "Government",
    "source": "csv"
  },
  {
    "id": "gov_088",
    "name": "Israel Ministry of Defense",
    "category": "political",
    "subcategory": "Government",
    "source": "csv"
  },
  {
    "id": "mil_089",
    "name": "Israeli Air Force",
    "category": "military",
    "subcategory": "Military",
    "source": "csv"
  },
  {
    "id": "tech_090",
    "name": "Israeli Cybersecurity Companies",
    "category": "tech",
    "subcategory": "Corporate",
    "source": "csv"
  },
  {
    "id": "gov_091",
    "name": "Israeli Government/Business",
    "category": "political",
    "subcategory": "Government",
    "source": "csv"
  },
  {
    "id": "mil_092",
    "name": "Israeli Military",
    "category": "military",
    "subcategory": "Military",
    "source": "csv"
  },
  {
    "id": "mil_093",
    "name": "Israeli Military Companies",
    "category": "military",
    "subcategory": "Military",
    "source": "csv"
  },
  {
    "id": "tech_094",
    "name": "Israeli Tech / Maple & Honey Forum",
    "category": "tech",
    "subcategory": "Corporate",
    "source": "csv"
  },
  {
    "id": "tech_095",
    "name": "Israeli Tech Companies",
    "category": "tech",
    "subcategory": "Corporate",
    "source": "csv"
  },
  {
    "id": "gov_096",
    "name": "Jerusalem Light Rail (JLR)",
    "category": "political",
    "subcategory": "Infrastructure",
    "source": "csv"
  },
  {
    "id": "cul_097",
    "name": "Jewish Archives & Historical Society (JAHSENA)",
    "category": "cultural",
    "description": "Collects local history; not neutral (collections include Zionist iconography); funded partly by JFed.",
    "website": "https://www.jahsena.ca/",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "ji_099",
    "name": "Jewish Federation of Edmonton (JFed)",
    "category": "jewish_institutions",
    "subcategory": "Jewish",
    "description": "Part of JFNA; centralizes funding and political advocacy; runs Zionist initiatives like P2G and trips to Israel.",
    "website": "https://www.jewishedmonton.org/",
    "craNumber": "118894229 RR 0001",
    "source": "csv",
    "status": "Active",
    "financials": {"revenue": 2240000}
  },
  {
    "id": "ecf_102",
    "name": "JFed of Edmonton / UJA fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Directly supports JFed/UJA (Zionist).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 238890}
  },
  {
    "id": "gov_103",
    "name": "JNF Israel (infrastructure)",
    "category": "political",
    "subcategory": "Government",
    "source": "csv"
  },
  {
    "id": "ecf_105",
    "name": "Josh & Michele Miller Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "described as providing generous support to UJA.",
    "website": "https://www.ecfoundation.org/funds/josh-michele-miller-fund/",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 14360}
  },
  {
    "id": "ecf_106",
    "name": "Kayla & Joseph H. Shoctor Family Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Joseph Shoctor chaired UJA, fundraised for 1967/73 wars.",
    "website": "https://www.ecfoundation.org/funds/kayla-joseph-h-shoctor-family-fund/",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 36538}
  },
  {
    "id": "mil_107",
    "name": "L3Harris",
    "category": "military",
    "subcategory": "Weapons",
    "occupationLink": "Components integrated into Boeing JDAM kits",
    "cities": " F-35",
    "references": "Merkava tanks. Listed as having locations in Calgary/Cold Lake (though not on official website).",
    "source": "csv"
  },
  {
    "id": "ecf_108",
    "name": "Larry Derkach Legacy Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Larry Derkach (former JFSE ED); small donation to JFed/UJA.",
    "website": "https://www.canadahelps.org/en/charities/the-edmonton-community-foundation/campaign/larry-derkach-legacy-endowment-fund/?version=2",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 15541}
  },
  {
    "id": "ecf_109",
    "name": "Leon & Debbie Miller Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Donors to JFed/UJA.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 21547}
  },
  {
    "id": "ecf_110",
    "name": "Lillian & Jack Soroka Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Jack Soroka raised money for JNF.",
    "website": "https://www.ecfoundation.org/funds/lillian-jack-soroka-fund/",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 26034}
  },
  {
    "id": "ecf_111",
    "name": "Lionel Groberman Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "No info found",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 11040}
  },
  {
    "id": "ecf_112",
    "name": "Lisa Miller & Farrel Shadlyn Family Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Longtime JNF supporters/honorees; funded tennis court in Israel.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 14819}
  },
  {
    "id": "mil_113",
    "name": "Lockheed Martin",
    "category": "military",
    "subcategory": "Weapons",
    "occupationLink": "Supplies IOF with F-16 and F-35 jets",
    "cities": " Hellfire missiles",
    "references": "transport planes. Has facilities in Calgary.",
    "source": "csv"
  },
  {
    "id": "uni_114",
    "name": "MacEwan U; U Lethbridge; UofA",
    "category": "universities",
    "subcategory": "University",
    "occupationLink": "Collaborated with Technion U (involved in developing Israel's arms industry/Rafael/IAI). Other collaborators: Foothills Medical Centre",
    "cities": " AHS",
    "references": "Capital Health",
    "source": "csv"
  },
  {
    "id": "uni_115",
    "name": "MacEwan University",
    "category": "universities",
    "subcategory": "University actions against students / staff; Ties with Israel / Israeli institutions; Faculty / student resolutions or actions; Discrimination; Investments",
    "cities": "Edmonton",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "fin_116",
    "name": "Manulife",
    "category": "financial",
    "subcategory": "Financial/Legal",
    "structure": "Corporation",
    "description": "Canadian multinational insurance company and financial services provider with HQ in Toronto. Largest insurance company in Canada. Incorporated as \"The Manufacturers Life Insurance Company\" by Act of Parliament on June 23, 1887; originally headed by PM John A. Macdonald and Ontario's lieutenant-governor Alexander Campbell. Publicly traded since 1999. Services include asset management, commercial banking / mortgages, consumer banking, group benefits, insurance, investments, mutual funds, private banking, real estate, securities, underwriting, wealth management.",
    "occupationLink": "Manulife Investment Management (brand for the global wealth and asset management segment of Manulife Financial Corporation):\n(1) Formed a $1.2B real estate joint venture in 2019 with Israeli company Harel Insurance Co. Ltd., part of Israel’s largest insurance and financial group, to invest in American office, industrial, and multi-family properties [source, source, source].\n(2) In Sept 2023 acquired controlling interest in Serverfarm, an Israeli data center owner and operator. \"The investment by Manulife, together with support from existing shareholders, will provide capital to Serverfarm to continue its expansion across North America, Europe, and Israel to capitalize on attractive market opportunities.\" [source, source]\n\nManulife identified by BankTrack as owning and managing shares in Bank Leumi as of 2018 [try to get more recent records]. [source] - see also other shitty things Manulife is involved in, https://www.banktrack.org/bank/manulife\n\nIn 2006, came under scrutiny for exclusions to life insurance that included travel to Gaza, the West Bank, and Jerusalem - while lifitng the exclusions for people travelling to \"israel\" [source], thereby encouraging western tourism to bolster the Israeli economy. Manulife issued a statement in 2023 about travel insurance for people travelling from Canada to oPt and Israel [source].",
    "cities": "Edmonton (and many other locations)",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "ecf_118",
    "name": "Max & Helene Sussman Scholarship Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Scholarships for Jewish camps or Israel experience programs.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 13126}
  },
  {
    "id": "ecf_119",
    "name": "Mayer/Kerr Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Couple met at BBYO (Zionist youth org).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 21244}
  },
  {
    "id": "cul_120",
    "name": "Menorah Academy",
    "category": "cultural",
    "description": "Orthodox private school funded by Ghermezians; closed due to financial loss.",
    "source": "csv",
    "status": "Defunct (2021)"
  },
  {
    "id": "tech_121",
    "name": "Merchav Engineering",
    "category": "tech",
    "subcategory": "Corporate",
    "source": "csv"
  },
  {
    "id": "tech_122",
    "name": "Meta",
    "category": "tech",
    "subcategory": "Technology",
    "source": "csv"
  },
  {
    "id": "ecf_123",
    "name": "Michael Zolf Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Memorial donations directed to UJA.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 27597}
  },
  {
    "id": "tech_124",
    "name": "Microsoft",
    "category": "tech",
    "subcategory": "Technology",
    "source": "csv"
  },
  {
    "id": "ecf_125",
    "name": "Mintz (Jewish Family Services) Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Connected to B'nai Brith; supports summer camps.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 10530}
  },
  {
    "id": "tech_126",
    "name": "MIT REAP Edmonton",
    "category": "tech",
    "subcategory": "R&D/Tech",
    "description": "The MIT Regional Entrepreneurship Acceleration Program (MIT REAP)'s Edmonton chapter - part of Cohort 11 - is seeking to \"position Edmonton as a leading center for innovation in Canada, building on our strengths including life sciences, energy, and artificial intelligence.\" [source]",
    "occupationLink": "Cohort 10 (2023-2025) included a chapter in Palestine, with members including officials from the PA.\n\nCohort 3 (2015-2017) included a chapter in Ashdod, Israel, with members including JDC Israel execs, and a director from Start-Up Nation Central.",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "ecf_127",
    "name": "Moishe (Moses), Chana (Anne), David & Hanna Pollack Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Hanna Pollack described as \"Zionist all her life\"; supported JNF, IDF, WIZO.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 218056}
  },
  {
    "id": "gov_128",
    "name": "Mossad",
    "category": "political",
    "subcategory": "Government",
    "source": "csv"
  },
  {
    "id": "tech_129",
    "name": "Motorola Solutions",
    "category": "tech",
    "subcategory": "Technology",
    "source": "csv"
  },
  {
    "id": "gov_130",
    "name": "Multiple Companies",
    "category": "political",
    "source": "csv"
  },
  {
    "id": "ji_131",
    "name": "Na'amat Canada - Edmonton",
    "category": "jewish_institutions",
    "subcategory": "Jewish",
    "description": "Women's Zionist organization; supports programs in Israel; local chapter funds bursaries.",
    "website": "https://www.naamat.com/locations/edmonton",
    "craNumber": "107758096 RR 0001",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "tech_134",
    "name": "NDT Products",
    "category": "tech",
    "subcategory": "R&D/Tech",
    "description": "Formed in 1977 for the sole purpose of manufacturing and distributing the Sinco Gamma camera. In 2002, Sean McKernan became the President.\n\nHas an Edmonton office/warehouse, since 2015. \"We represent a full range of products from suppliers such as; Waygate Technologies, 3M, Agfa Structurix, Circle Systems, Inc., Danatronics, Echo Ultrasonics, Envirosight, Golden Engineering, Gould-Bass, Hitachi High-Tech, Hydra International Corporation, Krautkramer, Magnaflux, Metafix, NewSonic, Parker Research Corp., Powervamp, PPG, RADCO, Ray-Check, REL, SAMES, Sensor Networks, Inc., Sherwin Incorporated, Socomore, Spectro-UV, Tri-Star Technologies and more.\"",
    "cities": "St. Catharines, Montreal, and Edmonton",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "corp_135",
    "name": "Nexen Energy",
    "category": "corporate",
    "subcategory": "Energy",
    "source": "csv"
  },
  {
    "id": "ecf_136",
    "name": "Nison & Shirley Pakes Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "No info found",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 14437}
  },
  {
    "id": "ecf_137",
    "name": "Norman & Mona Witten Golden Anniversary JCC Maccabi Games Scholarship Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Supports Maccabi Games (held in Israel).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 15280}
  },
  {
    "id": "mil_138",
    "name": "Novatel",
    "category": "military",
    "subcategory": "Weapons",
    "occupationLink": "Supplies products to Israeli defence sector via reseller Waldy Tech (supplier to Elbit/Rafael). Shipments found in June 2024 and Jan 2025.",
    "cities": "Calgary",
    "references": "https://novatel.com/contact-us; https://worldbeyondwar.org/canadastoparmingisrael/",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "gov_139",
    "name": "Occupation-linked companies",
    "category": "political",
    "source": "csv"
  },
  {
    "id": "gov_140",
    "name": "Occupation-linked investments",
    "category": "political",
    "source": "csv"
  },
  {
    "id": "mil_141",
    "name": "Operation PROTEUS / Task Force Jerusalem",
    "category": "military",
    "source": "csv"
  },
  {
    "id": "cul_142",
    "name": "Or Shalom Community School",
    "category": "cultural",
    "subcategory": "K-12",
    "description": "Saturday morning school run by Temple Beth Ora.",
    "website": "https://www.templebethora.org/or-shalom",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "gov_143",
    "name": "PA",
    "category": "political",
    "source": "csv"
  },
  {
    "id": "gov_144",
    "name": "Partnership2Gether",
    "category": "political",
    "source": "csv"
  },
  {
    "id": "ecf_145",
    "name": "Paull Family Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Family members donated to JFed/UJA.",
    "website": "https://www.ecfoundation.org/funds/paull-family-fund/",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 53912}
  },
  {
    "id": "mil_146",
    "name": "Pratt & Whitney",
    "category": "military",
    "subcategory": "Weapons",
    "occupationLink": "Subsidiary of RTX. F135 engine powers the F35 jet. Has a facility in Lethbridge.",
    "cities": "Lethbridge",
    "references": "https://worldbeyondwar.org/canadastoparmingisrael/; https://www.prattwhitney.com/en/newsroom/news/2021/05/25/pwc-celebrates-100th-pt6-e-series-engine",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "mil_147",
    "name": "Rafael Advanced Defense Systems",
    "category": "military",
    "subcategory": "Military",
    "source": "csv"
  },
  {
    "id": "gov_148",
    "name": "Ralph Klein (Former Premier)",
    "category": "political",
    "occupationLink": "Led a 29-member delegation of Alberta companies on a trade and investment mission to Israel.",
    "cities": "Alberta",
    "references": "https://open.alberta.ca/dataset/3ac41ab0-d244-4f60-bf9f-39586746473b/resource/bc6d69af-9e69-4015-9c51-7c17895932db/download/6891638-2014-israel-alberta-relations-2014-06-03.pdf",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "fin_149",
    "name": "RBC (Royal Bank of Canada)",
    "category": "financial",
    "subcategory": "Financial/Legal",
    "structure": "Corporation",
    "description": "One of Canada's top 5 big banks",
    "occupationLink": "Significant investments in companies linked to the Occupation.;  As of Q1 2025, RBC had $61B invested in complicit companies. Of those, $418m is in companies listed in the UN Database (including Airbnb, Altice, Booking Holdings, Expedia, Motorola, Re/Max, & TripAdvisor)",
    "cities": "Alberta; Edmonton (and many other locations)",
    "references": "https://worldbeyondwar.org/breakupwithyourbank/; https://bdscoalition.ca/2023/11/20/canadian-financial-institutions-supporting-apartheid-israel/; * https://worldbeyondwar.org/breakupwithyourbank/\n* Nov 2021: https://www.justpeaceadvocates.ca/royal-bank-of-canada-say-no-to-palantir/\n* Dec 2021: https://www.justpeaceadvocates.ca/royal-bank-of-canada-responses-on-palantir-costal-gaslink-pathetic-unsigned-say-nothing-from-generic-email/\n* Jan 2023: https://www.justpeaceadvocates.ca/rbc-prevails-in-holding-unethical-investment-in-palantir-despite-stocks-plummeting-70/\n* Mar 2023: https://www.justpeaceadvocates.ca/we-join-together-to-call-out-the-royal-bank-of-canada-on-its-ongoing-colonialism-from-turtle-island-to-palestine/\n* Nov 2023: https://bdscoalition.ca/2023/11/20/canadian-financial-institutions-supporting-apartheid-israel/\n* Nov 2024: https://www.justpeaceadvocates.ca/financial-institutions/\n* May 2025: https://www.justpeaceadvocates.ca/the-big-5-canadian-banks-have-over-132-billion-usd-invested-in-companies-complicit-in-israels-occupation-apartheid-and-genocide/",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "ecf_150",
    "name": "Ricki & Irving Rollingher Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Connected to Tulane Rollingher (Zionist leadership).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 27577}
  },
  {
    "id": "mil_151",
    "name": "RTX (formerly Raytheon)",
    "category": "military",
    "subcategory": "Weapons",
    "occupationLink": "Supplies guided air-to-surface missiles for F-16",
    "cities": " cluster bombs",
    "references": "Calgary",
    "source": "csv"
  },
  {
    "id": "ecf_152",
    "name": "Russ Joseph Memorial Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Established by Kipnes Foundation; scholarships for March of the Living (Zionist propaganda trip).",
    "website": "https://www.ecfoundation.org/funds/joseph-russ-zl/",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 139000}
  },
  {
    "id": "ecf_153",
    "name": "Ruth & Jake Superstein Family Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "No info found",
    "website": "https://www.ecfoundation.org/funds/ruth-jake-superstein-family-fund/",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 35194}
  },
  {
    "id": "tech_154",
    "name": "samdesk",
    "category": "tech",
    "subcategory": "R&D/Tech",
    "description": "\"Our AI performs billions of computations on public data sets to spot disruptive events. We send you early warning alerts and insights, well ahead of traditional news and crisis monitoring tools.\n\nPlug samdesk into your operational systems to get even deeper insights into your travel management, employee wellness, supply chain, entry to new markets, operational safety and beyond.\"",
    "cities": "Edmonton",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "ecf_155",
    "name": "Schlesinger (Jewish Family Services) Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Supports JFSE clients; no Zionist connections found.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 12873}
  },
  {
    "id": "mil_156",
    "name": "Scope AR",
    "category": "military",
    "subcategory": "Military/Police/Security",
    "structure": "Corporation",
    "description": "AR (Augmented Reality) company founded in Edmonton and headquartered in San Francisco. Claims its use cases for assembly, installation, inspection/quality assurance, maintenance and overhaul in Aerospace, Defense, and Industrial contexts.",
    "occupationLink": "Its hardware partners include Apple and Microsoft, and integration partners include Siemens. Its customers include Honeywell, Rolls-Royce, Lockheed Martin, Oshkosh, Northrop Grumman, Mistubishi Heavy Industries, Johnson & Johnson, and Unilever.\n\nAcquired the Israeli AR company WakingApp in 2019 [https://www.prnewswire.com/il/news-releases/scope-ar-acquires-augmented-reality-toolset-company-wakingapp-809948176.html, https://finder.startupnationcentral.org/mnc_page/scope-ar] and has a registered Israeli subsidiary, Scope AR Israel Ltd, that appears to be in the process of dissolving [https://www.kycisrael.com/companies/514937721/scope-ar-israel-ltd/]",
    "cities": "Edmonton, San Francisco, Tel Aviv",
    "website": "https://www.scopear.com",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "fin_157",
    "name": "Scotiabank",
    "category": "financial",
    "subcategory": "Financial/Legal",
    "structure": "Corporation",
    "description": "One of Canada's top 5 big banks",
    "occupationLink": "Significant investments in companies linked to Occupation. Target of BDS campaigns due to large shares in Israeli weapons company Elbit Systems.; Invests in companies involved in the Occupation, including significantly disproportionate holdings in Elbit Systems (compared to other Canadian banks).",
    "cities": "Alberta; Edmonton (and many other locations)",
    "references": "https://worldbeyondwar.org/breakupwithyourbank/; https://www.theglobeandmail.com/business/article-big-six-banks-all-hold-contentious-israeli-defence-stock-but-one/; * sbfundsgenocide.ca/\n* https://www.noarmsinthearts.com/\n* https://www.justpeaceadvocates.ca/?s=scotiabank\n* https://worldbeyondwar.org/breakupwithyourbank/\n* Nov 2023: https://bdscoalition.ca/2023/11/20/canadian-financial-institutions-supporting-apartheid-israel/\n* Nov 2024: Joshua's writeup on SB as part of UofA report - lists many other references\n* Nov 2024: https://www.justpeaceadvocates.ca/financial-institutions/\n* May 2025: https://www.justpeaceadvocates.ca/the-big-5-canadian-banks-have-over-132-billion-usd-invested-in-companies-complicit-in-israels-occupation-apartheid-and-genocide/",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "mil_158",
    "name": "Sgt Mark Bloxham (EPS)",
    "category": "military",
    "occupationLink": "Took part in Operation PROTEUS working with PA and Israel on security in West Bank. Role was diplomatic attaché/advisor.",
    "cities": "Edmonton / West Bank",
    "references": "https://www.canada.ca/en/department-national-defence/services/operations/military-operations/current-operations/operation-proteus.html; https://www.edmontonpolice.ca/News/SuccessStories/NationalPeacekeepersDay",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "gov_159",
    "name": "Shin Bet",
    "category": "political",
    "subcategory": "Government",
    "source": "csv"
  },
  {
    "id": "ecf_160",
    "name": "Shragge (Jewish Family Services) Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "JFSE operating expenses.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 36002}
  },
  {
    "id": "ecf_161",
    "name": "Sigma Alpha Mu (Jewish Family Services) Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Scholarships for UofA students (Fraternity).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 25506}
  },
  {
    "id": "mil_162",
    "name": "Sikorsky",
    "category": "military",
    "subcategory": "Weapons",
    "source": "csv"
  },
  {
    "id": "corp_163",
    "name": "Stantec",
    "category": "corporate",
    "subcategory": "Land/resources",
    "structure": "Corporation",
    "description": "Around 3.32% of Stantec's Canadian, and 2.91% of its global, business is defence-related. Working in RPAS, Next Generation Fighting Vehicle Facility, and many other DND projects.",
    "occupationLink": "Partnered to construct 10 schools; Partnered with USAID, the IOF, Palestinian Authority, and others to construct 10 schools, 40 asphalt roads, 18 water projects, and more in the West Bank. [source]",
    "cities": " 40 asphalt roads; Edmonton (and many other locations)",
    "references": "etc.",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "gov_164",
    "name": "Stephen Harper (AIMCo Chair)",
    "category": "political",
    "occupationLink": "Current AIMCo Board Chair. Long-time Zionist. President of advisory committee for Awz Ventures (invests in military/security tech with Israel Ministry of Defense/Mossad/Shin Bet).",
    "cities": "Alberta / Tel Aviv",
    "references": "https://lop.parl.ca/sites/ParlInfo/default/en_CA/People/Profile?personId=139; https://www.aimco.ca/who-we-are/governance; https://pmc.ncbi.nlm.nih.gov/articles/PMC12126181/; https://www.awzventures.com/; https://breachmedia.ca/stephen-harper-awz-ventures-surveillance-tech-israel/",
    "source": "csv",
    "localPresence": true
  },
  {
    "id": "cul_165",
    "name": "Talmud Torah",
    "category": "cultural",
    "subcategory": "K-12",
    "description": "EPSB school; Zionist day school curriculum; Israel trips; Herzl bust at entrance.",
    "website": "https://talmudtorah.epsb.ca/",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "ecf_166",
    "name": "Talmud Torah Class of '71 Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Supports Talmud Torah school.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 13838}
  },
  {
    "id": "ecf_167",
    "name": "Talya & Steven Shafir Family Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Steven Shafir is past president of JFed Board.",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 12106}
  },
  {
    "id": "fin_168",
    "name": "TD",
    "category": "financial",
    "subcategory": "Financial/Legal",
    "structure": "Corporation",
    "description": "One of Canada's top 5 big banks",
    "occupationLink": "Significant investments in companies linked to the Occupation.; As of Q1 2025, TD had $19.4B invested in complicit companies, $1.8m of which was in companies listed in the UN Database (Airbnb, Booking Holdings, Expedia, & Motorola Solutions)",
    "cities": "Alberta; Edmonton (and many other locations)",
    "references": "https://worldbeyondwar.org/breakupwithyourbank/; https://bdscoalition.ca/2023/11/20/canadian-financial-institutions-supporting-apartheid-israel/; * https://worldbeyondwar.org/breakupwithyourbank/\n* Nov 2023: https://bdscoalition.ca/2023/11/20/canadian-financial-institutions-supporting-apartheid-israel/\n* Oct 2024: https://www.justpeaceadvocates.ca/td-bank-has-more-than-6-6-billion-invested-war-crimes-genocide/\n* Nov 2024: https://www.justpeaceadvocates.ca/financial-institutions/\n* May 2025: https://www.justpeaceadvocates.ca/the-big-5-canadian-banks-have-over-132-billion-usd-invested-in-companies-complicit-in-israels-occupation-apartheid-and-genocide/",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "uni_169",
    "name": "Technion U (Israel)",
    "category": "universities",
    "subcategory": "Academic",
    "source": "csv"
  },
  {
    "id": "cul_170",
    "name": "TELUS Community Safety and Wellness Accelerator (TELUS CSW)",
    "category": "cultural",
    "description": "Partnership with the Edmonton Police Foundation (EPF), Silicon Valley accelerator AlchemistX, Innovate Edmonton, and funded by Alberta Innovate's Scaleup and Growth Accelerator Program (Scaleup GAP)\n\nIn 2022 cohort, funded Sightbit, an Israeli startup using AI-monitoring to prevent beach drownings [source]",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "corp_172",
    "name": "Teva Pharmaceuticals",
    "category": "corporate",
    "subcategory": "Pharmaceutical",
    "source": "csv"
  },
  {
    "id": "ecf_174",
    "name": "Tulane Rollingher Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Strong Zionist leadership history (ORT, UJA, Israel Bonds).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 14201}
  },
  {
    "id": "ecf_175",
    "name": "United Jewish Appeal (UJA) - Edmonton",
    "category": "ecf_funds",
    "subcategory": "Foundation",
    "description": "Fundraising arm of JFNA; funds JFed and Israeli organizations; United Israel Appeal Canada reported $94.98M revenue.",
    "website": "https://www.jewishedmonton.org/your-uja",
    "craNumber": "886816727 RR 0001 (National)",
    "source": "csv",
    "status": "Active"
  },
  {
    "id": "uni_177",
    "name": "University of Alberta",
    "category": "universities",
    "subcategory": "Context; University actions against students / staff; Ties with Israel / Israeli institutions; Faculty / student resolutions or actions; Discrimination; Investments",
    "structure": "Other",
    "occupationLink": "Investments connected with Occupation. Actively suppressed Palestine solidarity organizing (public smear campaigns against Sexual Assault Centre staff",
    "cities": " SJP; Edmonton; Edmonton",
    "references": "Edmonton",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  },
  {
    "id": "gov_179",
    "name": "USAID",
    "category": "political",
    "subcategory": "Foreign",
    "source": "csv"
  },
  {
    "id": "ecf_180",
    "name": "Vaughn & Janice Seward Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "No info found",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 94687}
  },
  {
    "id": "ecf_181",
    "name": "Victor-Osten JAHSENA Fund",
    "category": "ecf_funds",
    "subcategory": "Designated Fund",
    "description": "Funded Zionist orgs (UJA, CHW).",
    "source": "csv",
    "status": "Active",
    "financials": {"endowmentBalance": 186768}
  },
  {
    "id": "tech_182",
    "name": "Waldy Tech (Tel Aviv)",
    "category": "tech",
    "subcategory": "Corporate",
    "source": "csv"
  },
  {
    "id": "corp_183",
    "name": "WSP",
    "category": "corporate",
    "subcategory": "Land/resources",
    "structure": "Corporation",
    "description": "Canadian engineering and professional services firm providing strategic advisory, engineering and design services to transportation, infrastructure, environment, building, power, energy, water, and resource sectors.",
    "occupationLink": "Involved with JLR and Tel-Aviv Jerusalem Fast Train which cross into West Bank. Offices in multiple locations.; WSP Global is the project manager for the Jerusalem Light Rail (JLR: Israeli railway project that connects various illegal settlement blocks in occupied East Jerusalem to other areas of the city) and supported the Tel-Aviv Jerusalem Fast Train (A1) project located in unlawfully annexed and occupied Jerusalem",
    "cities": "Airdrie, Calgary, Canmore, Edmonton, Edson, Fort McMurray, Grande Prairie, Lethbridge, Lloydminster, Medicine Hat, Peace River, Red Deer; Edmonton (and many other locations)",
    "website": "https://www.wsp.com/en-ca",
    "references": "https://www.wsp.com/en-ca/contact-us/offices/canada?c=Canada&p=Alberta; https://www.justpeaceadvocates.ca/from-palestine-to-kashmir-wsp-global-entrenches-occupation-through-railway-infrastructure/; https://www.alhaq.org/advocacy/20568.html; * https://www.justpeaceadvocates.ca/?s=wsp\n* Joshua has JPA's submission to UN on WSP [confidential]",
    "source": "csv",
    "status": "Active",
    "localPresence": true
  }
];

// ============================================
// RELATIONSHIPS
// ============================================
const relationships = [
  { "source": "gov_001", "target": "corp_183", "strength": 2, "type": "partners", "note": "" },
  { "source": "corp_004", "target": "gov_060", "strength": 3, "type": "invests", "note": "Joined special purpose company to build the $1.2bn Cross Israel Highway.; From 1999 to 2004, joined a special purpose concession company called Derech Eretz Highways Limited to built the $1.2bn Cross " },
  { "source": "mil_005", "target": "gov_039", "strength": 2, "type": "partners", "note": "" },
  { "source": "fin_006", "target": "tech_122", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "corp_042", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "tech_129", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "tech_124", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "mil_034", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "tech_009", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "fin_157", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "tech_080", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "tech_014", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "tech_015", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "tech_035", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "corp_048", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "corp_069", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "fin_006", "target": "corp_172", "strength": 3, "type": "invests", "note": "Investment in company involved in the Occupation." },
  { "source": "mil_010", "target": "mil_036", "strength": 2, "type": "partners", "note": "" },
  { "source": "tech_019", "target": "corp_067", "strength": 2, "type": "partners", "note": "" },
  { "source": "fin_023", "target": "gov_164", "strength": 2, "type": "partners", "note": "" },
  { "source": "mil_025", "target": "mil_036", "strength": 2, "type": "partners", "note": "" },
  { "source": "mil_026", "target": "mil_036", "strength": 2, "type": "partners", "note": "" },
  { "source": "corp_027", "target": "tech_094", "strength": 3, "type": "invests", "note": "Hosts 'Maple & Honey Forum' promoting Canada-Israel investments. Webinars promote Israeli tech investments; Has hosted the 'Maple & Honey Forum' since at least 2020, which is \"dedicated to promoting C" },
  { "source": "fin_032", "target": "mil_065", "strength": 3, "type": "invests", "note": "Significant investments in companies linked to Occupation. BMO subsidiary provided a $90M loan to Elbit Systems in 2021.; As of Q1 2025, BMO had 22.3B invested in complicit companies. Of those investm" },
  { "source": "fin_032", "target": "gov_139", "strength": 3, "type": "invests", "note": "Significant investments in companies linked to Occupation. BMO subsidiary provided a $90M loan to Elbit Systems in 2021.; As of Q1 2025, BMO had 22.3B invested in complicit companies. Of those investm" },
  { "source": "mil_036", "target": "mil_162", "strength": 4, "type": "supplies", "note": "Services aircraft. Lists partners (Airbus; They list Airbus Helicopters (Airbus company), Bell Helicopters (Textron company), Beechcraft (Textron company), and Sikorsky (Lockheed Martin company) on th" },
  { "source": "mil_036", "target": "mil_107", "strength": 4, "type": "supplies", "note": "Services aircraft. Lists partners (Airbus; They list Airbus Helicopters (Airbus company), Bell Helicopters (Textron company), Beechcraft (Textron company), and Sikorsky (Lockheed Martin company) on th" },
  { "source": "gov_038", "target": "corp_135", "strength": 2, "type": "partners", "note": "Facilitates bilateral development of energy tech (tar sands). All seven projects tie to Alberta. One project involved UofA. Recommendation in 2016 was to expand." },
  { "source": "gov_038", "target": "tech_121", "strength": 2, "type": "partners", "note": "Facilitates bilateral development of energy tech (tar sands). All seven projects tie to Alberta. One project involved UofA. Recommendation in 2016 was to expand." },
  { "source": "gov_038", "target": "uni_177", "strength": 2, "type": "partners", "note": "Facilitates bilateral development of energy tech (tar sands). All seven projects tie to Alberta. One project involved UofA. Recommendation in 2016 was to expand." },
  { "source": "gov_039", "target": "mil_065", "strength": 3, "type": "funds", "note": "Promotes joint R&D. Financed 110+ bilateral partnerships engaging 200+ companies" },
  { "source": "mil_045", "target": "mil_093", "strength": 2, "type": "partners", "note": "Drone testing site used by Israeli military companies to test arms tech." },
  { "source": "corp_048", "target": "gov_086", "strength": 2, "type": "partners", "note": "Extractor of fossil gas in Eastern Mediterranean. Implicated in transfer of gas through pipeline crossing Palestinian EEZ and pillage of Gaza gas reserves.; Chevron is the leading fossil gas extractor" },
  { "source": "fin_050", "target": "gov_139", "strength": 3, "type": "invests", "note": "Significant investments in companies linked to the Occupation.; As of Q1 2025, CIBC had $11.1B invested in complicit companies. Of those investments, $587 thousand was in companies listed in the UN Da" },
  { "source": "gov_051", "target": "tech_090", "strength": 3, "type": "funds", "note": "MOU to facilitate cybersecurity collaboration in natural gas delivery. Pilot fund announced by Amarjeet Sohi (then Minister). Likely funds went to AB companies." },
  { "source": "med_053", "target": "med_044", "strength": 2, "type": "partners", "note": "Several Edmonton outlets have showed pro-Israel propaganda films: https://albertajewishnews.com/award-winning-film-the-road-between-us-is-screening-in-calgary-and-edmonton-this-week/ , https://www.ins" },
  { "source": "corp_056", "target": "tech_095", "strength": 2, "type": "partners", "note": "Scouts international tech for oil sands solutions. Evaluated 20+ Israeli tech proposals with CIIRDF; selected approx 6 for further evaluation." },
  { "source": "corp_063", "target": "tech_076", "strength": 5, "type": "contains", "note": "Teralight (Israeli) owns controlling interest in Dunmore Solar Inc. 70% of power generated will go to unnamed Canadian energy giant; 30% to free market." },
  { "source": "corp_066", "target": "mil_147", "strength": 2, "type": "partners", "note": "Partnered with Rafael to adapt Iron Dome software to a smart grid management system for Polycon Industries.; Partnered with Rafael Advanced Defense Systems to adapt Rafael's “autonomous decision-makin" },
  { "source": "mil_068", "target": "mil_083", "strength": 2, "type": "partners", "note": "" },
  { "source": "gov_070", "target": "gov_081", "strength": 2, "type": "partners", "note": "" },
  { "source": "mil_073", "target": "mil_092", "strength": 4, "type": "supplies", "note": "Supplies Israel with artillery ammunition and bombs for attack jets. Developed F-16 (manufactured by Lockheed since 1993)." },
  { "source": "gov_075", "target": "gov_087", "strength": 3, "type": "invests", "note": "Alberta exported $16.6M to Israel in 2024 (up 38.08% from 2023). Top 3 exports: Food & Agriculture ($9.1M). Imports from Israel averaged $17.3M (2014-2018)." },
  { "source": "mil_082", "target": "gov_164", "strength": 2, "type": "partners", "note": "" },
  { "source": "gov_088", "target": "mil_146", "strength": 2, "type": "partners", "note": "" },
  { "source": "mil_089", "target": "mil_151", "strength": 2, "type": "partners", "note": "" },
  { "source": "gov_091", "target": "gov_148", "strength": 2, "type": "partners", "note": "" },
  { "source": "gov_096", "target": "corp_183", "strength": 2, "type": "partners", "note": "" },
  { "source": "mil_107", "target": "mil_082", "strength": 2, "type": "partners", "note": "Components integrated into Boeing JDAM kits" },
  { "source": "mil_113", "target": "mil_082", "strength": 4, "type": "supplies", "note": "Supplies IOF with F-16 and F-35 jets" },
  { "source": "uni_114", "target": "uni_169", "strength": 2, "type": "partners", "note": "Collaborated with Technion U (involved in developing Israel's arms industry/Rafael/IAI). Other collaborators: Foothills Medical Centre" },
  { "source": "gov_128", "target": "gov_164", "strength": 2, "type": "partners", "note": "" },
  { "source": "gov_130", "target": "fin_006", "strength": 2, "type": "partners", "note": "" },
  { "source": "mil_138", "target": "tech_182", "strength": 4, "type": "supplies", "note": "Supplies products to Israeli defence sector via reseller Waldy Tech (supplier to Elbit/Rafael). Shipments found in June 2024 and Jan 2025." },
  { "source": "gov_140", "target": "uni_177", "strength": 2, "type": "partners", "note": "" },
  { "source": "mil_141", "target": "mil_158", "strength": 2, "type": "partners", "note": "" },
  { "source": "gov_143", "target": "corp_163", "strength": 2, "type": "partners", "note": "" },
  { "source": "fin_149", "target": "gov_139", "strength": 3, "type": "invests", "note": "Significant investments in companies linked to the Occupation.;  As of Q1 2025, RBC had $61B invested in complicit companies. Of those, $418m is in companies listed in the UN Database (including Airbn" },
  { "source": "fin_157", "target": "mil_065", "strength": 3, "type": "invests", "note": "Significant investments in companies linked to Occupation. Target of BDS campaigns due to large shares in Israeli weapons company Elbit Systems.; Invests in companies involved in the Occupation, inclu" },
  { "source": "fin_157", "target": "gov_139", "strength": 3, "type": "invests", "note": "Significant investments in companies linked to Occupation. Target of BDS campaigns due to large shares in Israeli weapons company Elbit Systems.; Invests in companies involved in the Occupation, inclu" },
  { "source": "gov_159", "target": "gov_164", "strength": 2, "type": "partners", "note": "" },
  { "source": "corp_163", "target": "gov_179", "strength": 2, "type": "partners", "note": "Partnered to construct 10 schools; Partnered with USAID, the IOF, Palestinian Authority, and others to construct 10 schools, 40 asphalt roads, 18 water projects, and more in the West Bank. [source]" },
  { "source": "corp_163", "target": "mil_082", "strength": 2, "type": "partners", "note": "Partnered to construct 10 schools; Partnered with USAID, the IOF, Palestinian Authority, and others to construct 10 schools, 40 asphalt roads, 18 water projects, and more in the West Bank. [source]" },
  { "source": "fin_168", "target": "gov_139", "strength": 3, "type": "invests", "note": "Significant investments in companies linked to the Occupation.; As of Q1 2025, TD had $19.4B invested in complicit companies, $1.8m of which was in companies listed in the UN Database (Airbnb, Booking" },
  { "source": "uni_169", "target": "uni_177", "strength": 2, "type": "partners", "note": "" }
];

// ============================================
// CATEGORIES
// ============================================
const categories = {
  "jewish_institutions": {
    "name": "Jewish Community Institutions",
    "tag": "JCI",
    "subcategories": {
      "jewish": "Jewish"
    }
  },
  "christian_zionist": {
    "name": "Non-Jewish Zionist Organizations",
    "tag": "Zionist",
    "subcategories": {
      "christian": "Christian"
    }
  },
  "universities": {
    "name": "Universities",
    "tag": "University",
    "subcategories": {
      "discrimination": "Discrimination",
      "university": "University",
      "university_actions_against_students_staff_ties_with_israel_israeli_institutions_faculty_student_resolutions_or_actions_discrimination_investments": "University actions against students / staff; Ties with Israel / Israeli institutions; Faculty / student resolutions or actions; Discrimination; Investments",
      "academic": "Academic",
      "context_university_actions_against_students_staff_ties_with_israel_israeli_institutions_faculty_student_resolutions_or_actions_discrimination_investments": "Context; University actions against students / staff; Ties with Israel / Israeli institutions; Faculty / student resolutions or actions; Discrimination; Investments"
    }
  },
  "corporate": {
    "name": "Corporations & Business",
    "tag": "Corporate",
    "subcategories": {
      "landresources": "Land/resources",
      "financiallegal": "Financial/Legal",
      "infrastructure": "Infrastructure",
      "energy": "Energy",
      "utilities": "Utilities",
      "pharmaceutical": "Pharmaceutical"
    }
  },
  "financial": {
    "name": "Financial / Legal",
    "tag": "Financial",
    "subcategories": {
      "financiallegal": "Financial/Legal",
      "finance": "Finance"
    }
  },
  "military": {
    "name": "Military / Security",
    "tag": "Military",
    "subcategories": {
      "military": "Military",
      "weapons": "Weapons",
      "militarypolicesecurity": "Military/Police/Security"
    }
  },
  "tech": {
    "name": "Technology / R&D",
    "tag": "Tech",
    "subcategories": {
      "technology": "Technology",
      "rdtech": "R&D/Tech",
      "corporate": "Corporate"
    }
  },
  "media": {
    "name": "Media",
    "tag": "Media",
    "subcategories": {
      "media": "Media"
    }
  },
  "ecf_funds": {
    "name": "ECF Designated Funds",
    "tag": "ECF",
    "subcategories": {
      "designated_fund": "Designated Fund",
      "foundation": "Foundation"
    }
  },
  "political": {
    "name": "Political / Government",
    "tag": "Political",
    "subcategories": {
      "infrastructure": "Infrastructure",
      "political": "Political",
      "government": "Government",
      "foreign": "Foreign"
    }
  },
  "cultural": {
    "name": "Cultural / Religious",
    "tag": "Cultural",
    "subcategories": {
      "culturalreligious": "Cultural/Religious",
      "k_12": "K-12"
    }
  }
};

// ============================================
// FOOTNOTES
// ============================================
const footnotes = {};

// Export for Node.js (if used)
if (typeof module !== "undefined" && module.exports) {
  module.exports = { entities, relationships, footnotes, categories };
}