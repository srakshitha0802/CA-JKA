export interface ServiceItem {
  id: string;
  index: string;
  category: 'core' | 'advisory';
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  iconName:
    | 'ShieldCheck'
    | 'Scale'
    | 'FileSpreadsheet'
    | 'Gavel'
    | 'Compass'
    | 'Building2'
    | 'BookOpenCheck'
    | 'Landmark';
}

export interface PartnerProfile {
  id: string;
  name: string;
  role: string;
  credentials: string;
  qualifiedYear: string;
  photo: string;
  photoAlt: string;
  summary: string;
  biography: string;
  focusAreas: string[];
}

export interface IndustrySector {
  id: string;
  name: string;
  index: string;
  advisoryFocus: string;
}

export const FIRM_ASSETS = {
  firmEmblem: '/assets/aistudio/JKA_Chartered_Accountants_Emblem_28bce496.png',
  heroTeamPortrait: '/assets/aistudio/Modern_Corporate_Team_Portrait_7a306d59.png',
  advisoryPartnersSession: '/src/assets/images/advisory_partners_session_1797175756913.jpg',
  teamCollaborationOffice: '/src/assets/images/team_collaboration_office_1797175756239.jpg',
  chennaiCorporateDaylight: '/src/assets/images/chennai_corporate_daylight_1797175757598.jpg',
  heroOffice: '/src/assets/images/hero_executive_office_1795874890357.jpg',
  aboutBoardroom: '/src/assets/images/about_boardroom_library_1795874892549.jpg',
  contactChennai: '/src/assets/images/chennai_architectural_twilight_1795874892305.jpg',
  partnerJitender: '/src/assets/images/partner_jitender.png',
  partnerKhushi: '/src/assets/images/partner_khushi.png',
  caIndiaEmblem: '/src/assets/images/ca_india_emblem.jpg',
  profilePdf: '/assets/aistudio/JKA_profile_34845dc1.pdf',
} as const;

export const FIRM_INFO = {
  shortName: 'JKA',
  fullName: 'Jitender Khushi and Associates',
  descriptor: 'Chartered Accountants',
  establishedYear: 2018,
  partnerJoinedYear: 2025,
  city: 'Chennai, India',
  motto: 'Integrity · Expertise · Excellence',
  tagline:
    'Your trusted partner for Audit, Taxation, Risk Management, and Business Advisory — empowering businesses across India with integrity and expertise.',
  address: {
    line1: 'No. 58/84, Maddox Street',
    line2: 'Choolai, Chennai – 600112',
    full: 'No. 58/84, Maddox Street, Choolai, Chennai – 600112',
    mapsQuery: 'No. 58/84, Maddox Street, Choolai, Chennai 600112',
  },
  phones: [
    {display: '6369 379 984', raw: '6369379984'},
    {display: '93606 68672', raw: '9360668672'},
    {display: '98842 90063', raw: '9884290063'},
  ],
  whatsappNumber: '916369379984',
  email: 'jitenderkhushiandassociates@gmail.com',
  teamSize: '8–10 accomplished professionals',
} as const;

export const FIRM_STORY = {
  aboutHeading: 'A Foundation of Trust.\nA Commitment to Excellence.',
  aristotleQuote: {
    text: 'Pleasure in the Job Puts Perfection in the Work',
    author: 'Aristotle',
  },
  fordQuote: {
    text: 'Coming together is beginning, staying together is progress, and working together is success.',
    author: 'Henry Ford',
  },
  overview:
    'Founded in 2018 by CA Jitender Kumar, the firm brings over 8 years of expertise in Audit & Assurance, Risk Management, Taxation, Litigation, Corporate Compliance, ERP implementation, Consultancy & Advisory. Our team of qualified professionals is committed to delivering consistent value and optimizing outcomes for every client. In 2025, the firm was further strengthened with the addition of young Chartered Accountant CA Khushi Jain, bringing fresh perspective, energy, and commitment to the team.',
  mission:
    'To be the leading accountants and business advisers — delivering quality services, adhering to financial reporting standards, and championing best practices for our valued clients.',
  vision:
    "To become the practice of choice for taxation and auditing in India's growing market — leveraging deep knowledge and domain expertise to meet evolving business needs.",
  qualityStatement:
    "Our uncompromising commitment to the highest standards of quality and professionalism remains the single most important factor in our firm's continued success.",
  teamDescription:
    'We are a team of 8–10 accomplished professionals driven by passion and commitment. Our focus on quality service delivery and high work standards builds lasting trust with clients and partners alike.',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'audit-assurance',
    index: '01',
    category: 'core',
    title: 'Audit & Assurance',
    shortDescription:
      'Statutory financial statement audits under the Income Tax Act and Companies Act, internal audits, IFRS reporting, and internal control verification.',
    fullDescription:
      'Our assurance service includes Audit of financial statement under governing statute like Income Tax Act, Companies Act, Internal Audit, IFRS Reporting, Evaluation and verification of RCM matrix and internal control systems. Due diligence assignments for high net worth individuals and entities and other regulatory compliance.',
    deliverables: [
      'Financial statement audits (Income Tax Act & Companies Act)',
      'Internal audits',
      'IFRS reporting',
      'Evaluation & verification of RCM matrix and internal control systems',
      'Due diligence assignments for high net worth individuals and entities',
      'Regulatory compliance verification',
    ],
    iconName: 'ShieldCheck',
  },
  {
    id: 'taxation',
    index: '02',
    category: 'core',
    title: 'Taxation',
    shortDescription:
      'Direct and indirect tax compliance, progressive tax planning, scrutiny assessments, departmental audits, appeals, and cross-border tax advisory.',
    fullDescription:
      'We practice in both Direct & Indirect branches of tax laws and assist the client in handling the various regulatory requirements like filing of returns, compliance with the procedural aspects of tax laws, providing expert advisories on various critical aspects of taxation, progressive tax planning, handling assessments, scrutiny cases, and departmental audits. Representation before tax authorities, including personal hearings. Handling show cause notices, orders, appeals, and search & seizure assessments. International taxation and advisory on cross-border transactions.',
    deliverables: [
      'Direct and indirect taxation & return filing',
      'Progressive tax planning & critical tax advisory',
      'Assessments, scrutiny cases, and GST/departmental audits',
      'Representation before tax authorities & personal hearings',
      'Show cause notices, orders, appeals & search and seizure assessments',
      'International taxation & cross-border transaction advisory',
    ],
    iconName: 'Scale',
  },
  {
    id: 'risk-management',
    index: '03',
    category: 'core',
    title: 'Risk Management',
    shortDescription:
      'Structured evaluation of credit, operational, and legal risk exposures so organizations operate with resilient internal safeguards.',
    fullDescription:
      'With the growing competition and business needs, we provide risk management services whereby the exposure to various business risks like credit risks, operational risks and legal risk are brought under the tolerable level and hence organization can run its operations on its strengths.',
    deliverables: [
      'Credit risk assessment',
      'Operational risk management',
      'Legal risk evaluation',
      'Internal risk control frameworks',
      'Business risk mitigation & governance reviews',
    ],
    iconName: 'Compass',
  },
  {
    id: 'litigation',
    index: '04',
    category: 'core',
    title: 'Litigation',
    shortDescription:
      'Dedicated tax compliance and litigation representation across Income Tax, GST, and RBI matters alongside preventive regulatory safeguards.',
    fullDescription:
      'Our team are constantly striving across all tax disciplines to solve all your issues associated with tax compliance and litigations with exceptional tax litigation services for the matters related to Income Tax, GST and RBI. We help our clients to take measures in place to identify and reduce risks, such as ensuring product safety and following all pertinent laws and regulations.',
    deliverables: [
      'Income Tax litigation & appellate support',
      'GST compliance disputes & representation',
      'RBI-related regulatory matters',
      'Preventive risk identification & statutory compliance',
      'Representation and litigation documentation',
    ],
    iconName: 'Gavel',
  },
  {
    id: 'consultancy-advisory',
    index: '05',
    category: 'advisory',
    title: 'Consultancy & Advisory',
    shortDescription:
      'Integrated business, financial, FEMA, corporate structuring, startup incorporation, fundraising, and due diligence advisory.',
    fullDescription:
      'We provide integrated consultancy and advisory services across business, financial, tax, legal, and strategic areas to support end-to-end growth and value creation. Our offerings include strategic and decision-making advisory, FEMA and compliance support, corporate structuring, cost and financial analysis, and complete startup consultancy from incorporation to operations. We also assist startups in fundraising from angel investors, venture capital, private equity, and other strategic sources, while advising investors through detailed financial analysis and due diligence. Additionally, we support business restructuring, expansion, and process optimization to drive sustainable growth.',
    deliverables: [
      'Strategic & decision-making advisory',
      'FEMA & regulatory compliance support',
      'Corporate structuring, restructuring & expansion',
      'Cost and financial analysis & process optimization',
      'Startup consultancy from incorporation to operations',
      'Fundraising support (angel, VC, PE) & investor due diligence',
    ],
    iconName: 'Landmark',
  },
  {
    id: 'corporate-services',
    index: '06',
    category: 'advisory',
    title: 'Corporate Services',
    shortDescription:
      'Comprehensive corporate law compliance, RBI & FEMA filings, in-house company secretarial governance, and legal representation.',
    fullDescription:
      'We have network partners whereby we deliver a quality corporate services wherein we ensure that all the requirements of the corporate laws are met including RBI & FEMA compliances. Comprehensive company secretarial services through our in-house team of Company Secretaries. Litigation support and legal representation handled by experienced in-house lawyers.',
    deliverables: [
      'Corporate law compliance & filings',
      'RBI & FEMA statutory compliances',
      'In-house Company Secretarial services',
      'Litigation support & legal representation by in-house lawyers',
    ],
    iconName: 'Building2',
  },
  {
    id: 'book-keeping',
    index: '07',
    category: 'advisory',
    title: 'Book Keeping',
    shortDescription:
      'Timely, Indian GAAP-compliant accounting across ERP platforms, policy framing, and audit-ready ledger facilitation.',
    fullDescription:
      'We assist our clients in maintaining their books on various ERP platforms and ensure that the transactions are recorded in timely and effective manner under the various requirements of Indian GAAP, framing and implementing of various policies, facilitation of audit etc.',
    deliverables: [
      'Multi-platform ERP book maintenance & implementation support',
      'Timely transaction recording under Indian GAAP',
      'Framing and implementation of accounting policies',
      'Audit facilitation & schedule preparation',
    ],
    iconName: 'FileSpreadsheet',
  },
  {
    id: 'rwa-services',
    index: '08',
    category: 'advisory',
    title: 'RWA Services',
    shortDescription:
      'Specialized audit, financial statement finalization, Income Tax and GST compliance, and fund utilization reviews for Resident Welfare Associations.',
    fullDescription:
      'With an increased focus, we have specialized team which focuses on audit and other compliance of resident welfare association. The Service includes assisting in performing audit and finalization of financial statements, compliance as per Income tax and GST laws, evaluating internal control and fund utilization and other regulatory compliance.',
    deliverables: [
      'Audit & finalization of RWA financial statements',
      'Income Tax & GST compliance for associations',
      'Internal control & fund utilization evaluation',
      'Ongoing statutory and regulatory compliance',
    ],
    iconName: 'BookOpenCheck',
  },
];

export const PARTNERS: PartnerProfile[] = [
  {
    id: 'ca-jitender-kumar',
    name: 'CA. Jitender Kumar',
    role: 'Founder & Managing Partner',
    credentials: 'FCA, B.Com',
    qualifiedYear: '2016',
    photo: FIRM_ASSETS.partnerJitender,
    photoAlt: 'Portrait of CA. Jitender Kumar, Founder of Jitender Khushi and Associates',
    summary:
      'Fellow Chartered Accountant with prior financial control experience at Standard Chartered Bank, leading the practice since 2018.',
    biography:
      'Qualified in the year 2016, CA. Jitender Kumar was associated as a financial control specialist in Standard Chartered Bank for about two years. In 2018, he established his own practice—leading the firm under the name "Jitender Kumar and Co."—and brings strong expertise across audits and taxation, laws and litigations, risk management, ERP implementation, search & seizure assignments, cross-border transactions, due diligence, and transaction advisory.',
    focusAreas: [
      'Audit & Assurance',
      'Search & Seizure Assignments',
      'Cross-Border Transactions',
      'Risk Management & ERP Implementation',
      'Due Diligence & Transaction Advisory',
    ],
  },
  {
    id: 'ca-khushi-jain',
    name: 'CA. Khushi Jain',
    role: 'Partner',
    credentials: 'Chartered Accountant',
    qualifiedYear: '2025',
    photo: FIRM_ASSETS.partnerKhushi,
    photoAlt: 'Portrait of CA. Khushi Jain, Partner at Jitender Khushi and Associates',
    summary:
      'Chartered Accountant specializing in statutory & departmental GST audits, tax representation, litigation, and corporate secretarial governance.',
    biography:
      'Qualified in the year 2025, CA. Khushi Jain brings wide experience in the procedures of audits, taxation, business processes, laws and litigation, and corporate secretarial matters. She has undertaken special assignments, represented clients before various tax authorities, filed appeals, managed responses to GST show cause notices and Income Tax assessment notices, and executed departmental GST audits for high-net-worth clients.',
    focusAreas: [
      'Tax Authorities Representation',
      'GST Show Cause Notices & Departmental Audits',
      'Income Tax Assessments & Appeals',
      'Corporate Secretarial Matters',
      'Business Process & Audit Procedures',
    ],
  },
];

export const WHY_CHOOSE_VALUES = [
  {
    index: '01',
    title: 'Professional Approach',
    description:
      'Disciplined adherence to statutory reporting standards, ethical governance, and meticulous documentation on every engagement.',
  },
  {
    index: '02',
    title: 'Quality Assurance',
    description:
      'Every audit, return, and advisory memorandum undergoes thorough partner-led review to maintain consistent precision.',
  },
  {
    index: '03',
    title: 'Business-Focused Solutions',
    description:
      'Practical tax, risk, and ERP advisory shaped around your operational realities rather than generic compliance checklists.',
  },
  {
    index: '04',
    title: 'Long-Term Partnership',
    description:
      'Sustained continuity from incorporation and bookkeeping through assessments, expansion, and cross-border structuring.',
  },
] as const;

export const QUALITY_PROMISE = [
  {
    title: 'Tailored Planning',
    description: 'Customized audits and reviews for your business',
  },
  {
    title: 'Responsive Service',
    description: 'Immediate attention to your questions and concerns',
  },
  {
    title: 'Experienced Professionals',
    description: 'Mature judgment backed by extensive domain expertise',
  },
] as const;

export const INDUSTRIES: IndustrySector[] = [
  {
    id: 'advisories-consultancies',
    index: '01',
    name: 'Advisories & Consultancies',
    advisoryFocus:
      'Entity structuring, cross-border service taxation, GST compliance, and management reporting frameworks.',
  },
  {
    id: 'banking',
    index: '02',
    name: 'Banking',
    advisoryFocus:
      'Financial control reviews, credit and operational risk evaluations, statutory assurance, and RBI regulatory compliance.',
  },
  {
    id: 'engineering',
    index: '03',
    name: 'Engineering',
    advisoryFocus:
      'Cost and financial analysis, ERP bookkeeping alignment, indirect tax structuring, and internal control audits.',
  },
  {
    id: 'fmcg',
    index: '04',
    name: 'FMCG',
    advisoryFocus:
      'High-volume GST reconciliations, working-capital risk controls, distributor audit trails, and statutory compliance.',
  },
  {
    id: 'pharmaceuticals',
    index: '05',
    name: 'Pharmaceuticals',
    advisoryFocus:
      'Regulatory compliance verification, R&D and supply-chain tax advisory, and risk management assessments.',
  },
  {
    id: 'textiles',
    index: '06',
    name: 'Textiles',
    advisoryFocus:
      'GST input credit audits, export-linked compliance, working-capital analysis, and direct tax representation.',
  },
  {
    id: 'automobiles',
    index: '07',
    name: 'Automobiles',
    advisoryFocus:
      'Multi-location ERP accounting controls, indirect tax assessments, vendor due diligence, and operational risk review.',
  },
  {
    id: 'electronics',
    index: '08',
    name: 'Electronics',
    advisoryFocus:
      'Cross-border transaction advisory, customs and GST scrutiny support, and inventory control verification.',
  },
  {
    id: 'logistics',
    index: '09',
    name: 'Logistics',
    advisoryFocus:
      'Multi-state GST compliance, operational risk mitigation, freight tax structuring, and statutory audits.',
  },
  {
    id: 'information-technology',
    index: '10',
    name: 'Information Technology',
    advisoryFocus:
      'Startup incorporation to fundraising advisory, FEMA compliances, international taxation, and Indian GAAP/IFRS reporting.',
  },
  {
    id: 'real-estate',
    index: '11',
    name: 'Real Estate',
    advisoryFocus:
      'Project-level tax structuring, GST and Income Tax litigation support, due diligence, and RWA financial compliance.',
  },
];
