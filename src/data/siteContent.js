export const COMPANY = {
  name: 'Precast Engineers™',
  tagline: 'Empowering Precasters....',
  email: 'ask@precastengineering.org',
  phone: '+1 (631) 452-1111',
  phoneHref: 'tel:+16314521111',
  address: '105 Maxess Road, Melville, NY 11747',
  regionLine: 'United States & Canada · 50-State PE Stamping',
};

export const REGIONS = [
  { code: 'US', label: 'United States', standards: 'AASHTO / ACI Standards' },
  { code: 'CA', label: 'Canada', standards: 'CSA / ASTM Standards' },
  { code: 'LA', label: 'Latin America', standards: 'ACI / Pan-American Codes' },
  { code: 'EU', label: 'Europe', standards: 'Eurocode 2 / EN 13369' },
  { code: 'CB', label: 'Caribbean', standards: 'CUBiC / ASTM Standards' },
];

export const HERO_MODES = [
  {
    id: 'drywell-mold',
    kicker: '01 · FORMWORK',
    word: 'Formwork',
    label: 'Hinged Drywell Mold',
    shortLabel: 'Drywell Demolding',
    description:
      'Four-wall hinged steel formwork folding outward to demold a perforated rectangular leaching/drywell chamber cleanly with zero edge spalling.',
    video: '/video/anm1.mp4',
    poster: '/images/products/stacked-storm-vault.jpg',
    code: 'MD-DW01 · 4-WALL HINGE',
    duration: '10.0s',
    resolution: '1280×912 · 30 FPS',
    load: 'HL-93 / HS-20',
    psi: '5,000 PSI',
    sheet: 'SEQ 01 / 03',
  },
  {
    id: 'barrel-mold',
    kicker: '02 · CLAMSHELL',
    word: 'Clamshell',
    label: 'Steel Barrel Ring Mold',
    shortLabel: 'Ring Stack Mold',
    description:
      'Twin-hinge cylindrical steel clamshell mold opening hydraulically to release a stacked column of circular precast concrete discs and slabs.',
    video: '/video/anm2.mp4',
    poster: '/images/products/multi-riser-manhole-stack.jpg',
    code: 'MD-BR02 · CLAMSHELL',
    duration: '14.0s',
    resolution: '1920×1200 · 30 FPS',
    load: 'ASTM C478',
    psi: '5,500 PSI',
    sheet: 'SEQ 02 / 03',
  },
  {
    id: 'catch-basin-mold',
    kicker: '03 · BASIN MOLD',
    word: 'Catch Basin',
    label: 'Square Catch Basin Mold',
    shortLabel: 'Basin Core Lift',
    description:
      'Precision square steel mold jacket and tapered inner core releasing a traffic-rated precast catch basin complete with cast-in pipe blockouts.',
    video: '/video/anm3.mp4',
    poster: '/images/products/combo-curb-gutter-inlet.jpg',
    code: 'MD-CB03 · CORE LIFT',
    duration: '10.0s',
    resolution: '1920×1372 · 30 FPS',
    load: 'AASHTO M-306',
    psi: '5,000 PSI',
    sheet: 'SEQ 03 / 03',
  },
];

export const STANDARDS_BADGES = [
  { code: 'ASTM C478', label: 'Precast Manhole Assemblies' },
  { code: 'AASHTO M-199', label: 'Reinforced Concrete Risers' },
  { code: 'ACI 318-19', label: 'Structural Concrete Code' },
  { code: 'HL-93 LIVE LOAD', label: 'Highway Bridge & Roadway' },
  { code: 'HS-20 TRAFFIC', label: 'Heavy Wheel Load Verified' },
  { code: 'ASTM C857', label: 'Underground Utility Load' },
  { code: 'ASTM C1227', label: 'Precast Septic Tanks' },
  { code: 'CSA A23.4', label: 'Canadian Precast Standard' },
  { code: 'ASTM C913', label: 'Water & Wastewater Structures' },
  { code: 'ASTM C1433', label: 'Precast Box Culverts' },
  { code: '50-STATE PE', label: 'Licensed Seal Submittals' },
  { code: 'NPCA COMPLIANT', label: 'Plant Quality Assurance' },
];

export const SERVICES_PILLARS = [
  {
    num: '01',
    code: 'ENG-PE50',
    title: '50-State PE Stamping',
    summary:
      'Stamped structural calculation packages across all 50 US states and Canadian provinces covering H-20, HL-93, seismic, wind, and hydrostatic buoyancy loads.',
    bullets: ['AASHTO LRFD & ACI 318 checks', 'Fast-track DOT review response', 'Soil & groundwater uplift calcs'],
  },
  {
    num: '02',
    code: 'CAD-SHP',
    title: 'Shop Drawings & Detailing',
    summary:
      'Precaster-ready production sheets built directly for your yard foremen: exact rebar callouts, bar-bending schedules, lift inserts, and cast-in frames.',
    bullets: ['AutoCAD DWG & signed PDF sets', 'Step-by-step pour & piece marks', 'Formwork & steel mold verification'],
  },
  {
    num: '03',
    code: 'BIM-400',
    title: 'BIM & 3D Modelling',
    summary:
      'LOD 400 parametric precast models engineered for clash detection, pipe penetration coordination, multi-piece assembly alignment, and site crane picks.',
    bullets: ['Revit & Tekla family libraries', 'Automated BOM & concrete takeoff', 'Crane rigging & center-of-gravity'],
  },
  {
    num: '04',
    code: 'CAM-MES',
    title: 'CAD/CAM & Mold Integration',
    summary:
      'Direct digital handoff from design desk to plant floor — casting bed nesting, 4-foot steel mold demolding studies, and machine-readable exports.',
    bullets: ['Automated shuttering layouts', 'Rebar mesh & cage schedules', 'Yard & dispatch sequencing'],
  },
  {
    num: '05',
    code: 'SPC-DOT',
    title: 'Specs & DOT Compliance Matrix',
    summary:
      'Up-to-date outline specs, short-form submittals, and state-by-state DOT cross-reference packages built to eliminate costly contractor RFIs.',
    bullets: ['State DOT standard comparisons', 'ASTM / AASHTO / CSA indexing', 'Third-party audit binder kits'],
  },
  {
    num: '06',
    code: 'VIS-3D',
    title: '3D Renders & Digital Flipbooks',
    summary:
      'High-resolution studio renders and interactive digital flipbook catalogs designed to help precast plants showcase capabilities and win commercial bids.',
    bullets: ['1600px isometric product libraries', 'Interactive HTML catalog spreads', 'Sales & submittal visual packs'],
  },
];

export const CAPABILITY_TABS = [
  {
    id: 'engineering',
    label: 'Engineering & CAD',
    items: [
      'Structural Submittals',
      'Shop Drawings & Detailing',
      '50-State PE Stamping',
      'BIM & 3D Modelling',
      'CAD/CAM Export',
      'Estimating & Takeoff',
      'Quoting & Contracts',
      'Tender & Bid Packages',
    ],
  },
  {
    id: 'operations',
    label: 'Operations & MES',
    items: [
      'Production Planning',
      'Shop Floor & MES',
      'Quality & QC Checklists',
      'Inventory & MRP',
      'Yard Management',
      'Logistics & Dispatch',
      'Erection & Field Support',
      'Mold & Equipment Maintenance',
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions & QA',
    items: [
      'Compliance Engine',
      'Element Passport',
      'Bed Nesting Optimization',
      'Analytics & KPIs',
      'Sustainability & EPD',
      'Mobile & Field Offline',
      'Chemical & Physical Testing',
      'Approval & Certification',
    ],
  },
  {
    id: 'industries',
    label: 'Industries Served',
    items: [
      'Structural Precast',
      'Infrastructure & DOT',
      'Underground & Drainage',
      'Utility & Energy',
      'Water & Wastewater',
      'Rail & Transit',
      'Architectural Precast',
      'Modular & Volumetric',
    ],
  },
];

export const FEATURED_SYSTEMS = [
  {
    id: 'manhole-sys',
    tab: 'Manholes & Cones',
    code: 'SERIES MH · ASTM C478',
    title: 'Eccentric & Multi-Riser Manhole Assemblies',
    description:
      'Complete vertical sanitary and storm stacks engineered with precision-aligned joints, eccentric transitions, resilient watertight pipe boots, and traffic-rated cast-iron frames.',
    primaryImage: '/images/products/multi-riser-manhole-stack.jpg',
    secondaryImage: '/images/products/eccentric-cone-manhole.jpg',
    metrics: [
      { label: 'Diameters', value: '36" – 120" ID' },
      { label: 'Live Load', value: 'HL-93 / HS-20' },
      { label: 'Strength', value: '5,000 PSI min.' },
      { label: 'Seal Spec', value: 'ASTM C443 / C990' },
    ],
  },
  {
    id: 'catch-sys',
    tab: 'Catch Basins & Inlets',
    code: 'SERIES CB · AASHTO M-306',
    title: 'Heavy-Duty Curb & Gutter Catch Basins',
    description:
      'Highway-grade combination inlets, double-grate storm boxes, and corner-throat 90° junction basins detailed with exact bar-bending schedules and DOT frame tolerances.',
    primaryImage: '/images/products/combo-curb-gutter-inlet.jpg',
    secondaryImage: '/images/products/heavy-duty-double-grate.jpg',
    metrics: [
      { label: 'Load Class', value: 'HL-93 Highway' },
      { label: 'Wall Design', value: '6"–8" Reinforced' },
      { label: 'Grates', value: 'ADA & Bike-Safe' },
      { label: 'Code', value: 'ASTM C857 / M-306' },
    ],
  },
  {
    id: 'septic-sys',
    tab: 'Septic & Interceptors',
    code: 'SERIES ST · ASTM C1227',
    title: 'Dual-Chamber Septic & Grease Interceptors',
    description:
      'Low-permeability single- and two-piece underground tanks fitted with triple inspection risers, baffle walls, anti-float base flanges, and optional epoxy interior linings.',
    primaryImage: '/images/products/septic-tank-triple-riser.jpg',
    secondaryImage: '/images/products/dual-chamber-effluent-tank.jpg',
    metrics: [
      { label: 'Capacities', value: '1,000 – 2,000 Gal' },
      { label: 'Mix Grade', value: '5,000 PSI Low-Perm' },
      { label: 'Testing', value: 'Vacuum & Hydrostatic' },
      { label: 'Standard', value: 'ASTM C1227 / CSA' },
    ],
  },
  {
    id: 'trench-sys',
    tab: 'Trench & Collectors',
    code: 'SERIES TR · ASTM C1433',
    title: 'Twin-Grate Trench & Double-Pipe Collectors',
    description:
      'Wide-span multi-grate drainage collectors engineered for twin parallel trunk lines, loading docks, freight terminals, and heavy municipal arterial corridors.',
    primaryImage: '/images/products/double-pipe-collector.jpg',
    secondaryImage: '/images/products/twin-grate-trench-inlet.jpg',
    metrics: [
      { label: 'Trunk Pipes', value: 'Dual 18" Parallel' },
      { label: 'Grate Deck', value: 'Locked Cast Panels' },
      { label: 'Strength', value: '5,500 PSI High-Load' },
      { label: 'Turnaround', value: '3–5 Days Shop Set' },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    phase: 'INTAKE & TAKEOFF',
    turnaround: '24–48 HRS',
    title: 'Scope, Site & DOT Spec Review',
    description:
      'Submit civil plans, riser sketches, or bid specs. Our engineers audit local DOT requirements, soil depths, water tables, and pipe invert geometry.',
    deliverable: 'RFQ Quote & Compliance Matrix',
  },
  {
    num: '02',
    phase: 'DRAFTING & BIM',
    turnaround: '3–5 DAYS',
    title: 'Shop Drawings & 3D Modelling',
    description:
      'Production-ready AutoCAD DWG and Revit models generated with bar-bending schedules, lifting clutch placements, blockouts, and concrete volumes.',
    deliverable: 'Review Shop Drawings + 3D Views',
  },
  {
    num: '03',
    phase: 'PE VERIFICATION',
    turnaround: '50-STATE',
    title: 'Structural Calculations & PE Seal',
    description:
      'Licensed Professional Engineers verify H-20/HL-93 wheel loads, lateral earth pressure, uplift buoyancy, and lifting stresses before sealing.',
    deliverable: 'Signed & Stamped Calc Binder',
  },
  {
    num: '04',
    phase: 'YARD POUR & SHIP',
    turnaround: 'CAST-READY',
    title: 'Final Production & Support',
    description:
      'Clean, mark-numbered final sheets hit your plant floor with zero ambiguity — backed by direct engineering support for field RFIs and revisions.',
    deliverable: 'Final Release Set + 3D Assets',
  },
];

export const SPEC_WIZARD_ENTRIES = [
  { region: 'US', type: 'Catch Basins', code: 'ASTM C857 / AASHTO M-306', title: 'Standard Precast Catch Basins & Curb Inlets', load: 'HL-93 / HS-20', psi: '5,000 PSI', image: '/images/products/heavy-duty-double-grate.jpg', note: 'Covers minimum structural live-load design for below-grade drainage structures and highway frames.' },
  { region: 'US', type: 'Manholes', code: 'ASTM C478 / AASHTO M-199', title: 'Precast Reinforced Concrete Manhole Sections', load: 'HL-93 / HS-20', psi: '5,000 PSI', image: '/images/products/multi-riser-manhole-stack.jpg', note: 'Specifies wall thickness, circumferential steel area, eccentric cone transitions, and joint tolerances.' },
  { region: 'US', type: 'Septic Tanks', code: 'ASTM C1227', title: 'Precast Concrete Septic & Interceptor Tanks', load: 'H-10 / HS-20 Opt.', psi: '5,000 PSI', image: '/images/products/septic-tank-triple-riser.jpg', note: 'Establishes watertightness, baffle geometry, buoyancy safety factors, and vacuum test procedures.' },
  { region: 'US', type: 'Trenches', code: 'ASTM C1433 / ACI 318', title: 'Box Culverts & Double-Pipe Trench Collectors', load: 'HL-93 Highway', psi: '5,500 PSI', image: '/images/products/double-pipe-collector.jpg', note: 'Reinforced slab/wall moment design for heavy commercial ramps, highway medians, and freight lanes.' },
  { region: 'US', type: 'Vaults', code: 'ASTM C858 / ASTM C857', title: 'Underground Utility & Telecom Vaults', load: 'HS-20 / Utility', psi: '5,000 PSI', image: '/images/products/stacked-storm-vault.jpg', note: 'Defines conduit blockout reinforcement, hatch opening headers, ground sleeves, and sump pockets.' },
  { region: 'CA', type: 'Manholes', code: 'CSA A23.4 / OPSS 1351', title: 'Canadian Precast Sanitary & Storm Manholes', load: 'CL-625 Traffic', psi: '35–40 MPa', image: '/images/products/eccentric-cone-manhole.jpg', note: 'Cold-climate air entrainment, sulfate-resistant cement options, and freeze-thaw durability compliance.' },
  { region: 'CA', type: 'Septic Tanks', code: 'CSA B66', title: 'Prefabricated Septic & Holding Tanks (Canada)', load: 'H-10 / H-20 Opt.', psi: '35 MPa', image: '/images/products/dual-chamber-effluent-tank.jpg', note: 'Mandatory watertight testing, riser locking collars, and structural frost-line burial verification.' },
  { region: 'CA', type: 'Catch Basins', code: 'CSA A23.4 / A257', title: 'Modular Concrete Catch Basins & Frame Seats', load: 'CL-625 Highway', psi: '35 MPa', image: '/images/products/combo-curb-gutter-inlet.jpg', note: 'High-strength de-icing salt resistant mix specs for provincial highway authorities.' },
  { region: 'EU', type: 'Catch Basins', code: 'EN 13369 / Eurocode 2', title: 'Common Rules for Precast Concrete Products', load: 'LM1 / EN 124 D400', psi: 'C40/50', image: '/images/products/curb-inlet-flat-grate.jpg', note: 'European structural durability, cover tolerances, and CE-marking conformity checklists.' },
  { region: 'EU', type: 'Vaults', code: 'EN 1992-1-1 / EN 124', title: 'Heavy-Duty Infrastructure Utility Chambers', load: 'D400 / F900 Opt.', psi: 'C40/50', image: '/images/products/square-junction-hatch.jpg', note: 'Seismic and soil-structure interaction parameters with full crack-width limitation verification.' },
];

export const BULLETINS = [
  {
    id: 'hl93-vs-hs20',
    category: 'STRUCTURAL',
    date: 'DEC 2026',
    readTime: '4 MIN READ',
    code: 'TB-2026-014',
    title: 'HS-20 vs. HL-93 Loading for Precast Catch Basins & Vaults',
    excerpt:
      'Understanding why DOT engineers increasingly specify HL-93 lane + tandem loading alongside traditional HS-20 wheel loads — and how it changes rebar steel area.',
    image: '/images/products/heavy-duty-double-grate.jpg',
    body: [
      'While legacy municipal specifications still call out AASHTO HS-20 (16-kip wheel load plus impact), modern state DOT projects require AASHTO LRFD HL-93 design combining a 32-kip design truck axle with a uniform 640 plf lane load.',
      'For shallow-cover catch basins and double-grate trench collectors, this shift directly impacts top slab thickness, shear reinforcement around frame openings, and cast-in lifting clutch capacities.',
      'Precast Engineers™ runs dual HS-20 and HL-93 envelopes on every standard shop drawing submittal so precasters avoid costly mid-project revisions when state reviewers request LRFD backups.',
    ],
  },
  {
    id: 'pe-stamp-checklist',
    category: 'COMPLIANCE',
    date: 'NOV 2026',
    readTime: '5 MIN READ',
    code: 'TB-2026-011',
    title: 'The 50-State PE Stamping Checklist for Underground Assemblies',
    excerpt:
      'Key submittal items reviewers reject most often on manholes, storm vaults, and two-piece septic tanks — from buoyancy checks to lifting insert safety factors.',
    image: '/images/products/multi-riser-manhole-stack.jpg',
    body: [
      'The #1 cause of delayed DOT approvals is not concrete strength — it is missing supplemental checks: high-groundwater buoyancy stability, crane lifting stress at 75% strip strength, and local frost-depth lateral earth pressures.',
      'Every Precast Engineers™ submittal binder packages stamped calculations, watertight joint specifications, rebar bending schedules, and annotated pipe knockout details in one unified PDF.',
      'By aligning drafting and PE engineering under one desk, review cycles drop from weeks to days with full traceability across all 50 states and Canadian provinces.',
    ],
  },
  {
    id: 'watertight-septic-joints',
    category: 'PRODUCTION',
    date: 'OCT 2026',
    readTime: '3 MIN READ',
    code: 'TB-2026-009',
    title: 'Zero-Leak Joint Detailing for Two-Piece Septic & Interceptor Tanks',
    excerpt:
      'Best practices for ship-lap geometry, butyl mastic compression ratios, riser collar anchoring, and factory vacuum testing under ASTM C1227.',
    image: '/images/products/dual-chamber-effluent-tank.jpg',
    body: [
      'Two-piece commercial septic tanks and grease interceptors simplify crane logistics, but mid-seam integrity determines whether a unit passes mandatory vacuum or hydrostatic acceptance tests on the first run.',
      'Specifying controlled tongue-and-groove draft angles, pre-compressed butyl sealing strips, and properly detailed riser collar anchor pockets prevents infiltration throughout the structure lifecycle.',
      'Our shop drawing kits include explicit joint-seal callouts, lift sequence diagrams, and QC sign-off blocks so yard crews hit zero-leak specs consistently.',
    ],
  },
];

export const MEGA_MENUS = [
  {
    title: 'Engineering & CAD',
    links: [
      { label: '50-State PE Stamping', href: '#services', desc: 'Licensed seals across US & Canada' },
      { label: 'Shop Drawings & Detailing', href: '#services', desc: 'AutoCAD DWG & PDF pour sheets' },
      { label: 'BIM & 3D Modelling', href: '#services', desc: 'LOD 400 Revit & Tekla models' },
      { label: 'CAD/CAM & Mold Integration', href: '#services', desc: 'Automated bed nesting & molds' },
    ],
  },
  {
    title: 'Specs & Compliance',
    links: [
      { label: 'SpecWizard Matrix', href: '#specs', desc: 'Search ASTM, AASHTO & CSA codes' },
      { label: 'State DOT Standards', href: '#specs', desc: 'Region-filtered load ratings' },
      { label: 'Technical Bulletins', href: '#bulletins', desc: 'Design guides & compliance notes' },
      { label: 'Process & Turnaround', href: '#process', desc: 'Intake to stamped release flow' },
    ],
  },
  {
    title: 'Products & Systems',
    links: [
      { label: 'Catch Basins & Inlets (12)', href: '#catalog', category: 'catch-basins', desc: 'DOT curb, drop & storm inlets' },
      { label: 'Manholes & Cones (3)', href: '#catalog', category: 'manholes', desc: 'ASTM C478 modular stacks' },
      { label: 'Septic & Interceptors (4)', href: '#catalog', category: 'septic', desc: '1,000–2,000 gal watertight tanks' },
      { label: 'Trench & Collectors (3)', href: '#catalog', category: 'trench', desc: 'Twin-grate & double-pipe boxes' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Digital Catalog Flipbook', href: '#flipbook', desc: 'Interactive 2026 master catalog' },
      { label: 'Systems Guide & Quote', href: '#catalog', desc: 'Specs & direct quotation form' },
      { label: 'Knowledge Bulletins', href: '#bulletins', desc: 'Field-ready engineering articles' },
      { label: 'Request Engineering Quote', href: '#contact', desc: 'Direct intake desk & RFQ form' },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Platform',
    links: ['Precast Exchange', 'Precast Drawings', 'Estimating & Takeoff', 'Quoting & Contracts', 'BIM & Modelling', 'CAD/CAM Export'],
  },
  {
    title: 'Operations',
    links: ['Production Planning', 'Shop Floor & MES', 'Quality & QC', 'Inventory & MRP', 'Yard Management', 'Logistics & Dispatch'],
  },
  {
    title: 'Solutions',
    links: ['Compliance Engine', 'Element Passport', 'Analytics & KPIs', 'Sustainability & EPD', 'Bed Nesting', 'Mobile & Offline'],
  },
  {
    title: 'Industries',
    links: ['Structural Precast', 'Infrastructure & DOT', 'Underground & Drainage', 'Utility & Energy', 'Water & Wastewater', 'Rail & Transit'],
  },
  {
    title: 'Services',
    links: ['Shop Drawings & Detailing', '50-State PE Stamping', 'Machine Integration', 'Custom Development', 'Training & Enablement', 'Plant Audit'],
  },
  {
    title: 'Company',
    links: ['About Precast Engineers', 'Standards Index', 'Product Library', 'Technical Bulletins', 'Case Studies', 'Contact Desk'],
  },
];

export const GROUP_PORTALS = [
  { code: 'PE', name: 'Precast Engineers™', tagline: 'Structural Engineering & PE Stamping', href: '#hero' },
  { code: 'PX', name: 'Precast Exchange', tagline: 'Industrial Marketplace & Equipment', href: '#catalog' },
  { code: 'PD', name: 'Precast Drawings', tagline: 'Certified Shop Drawings & Drafting', href: '#flipbook' },
  { code: 'PM', name: 'Precast Media', tagline: '3D Animation & Technical Renders', href: '#catalog' },
  { code: 'PI', name: 'Precast Industry', tagline: 'Standards & Industry Intelligence', href: '#specs' },
  { code: 'PIM', name: 'Precast Info Mgmt', tagline: 'MES & Enterprise Automation', href: '#services' },
];
