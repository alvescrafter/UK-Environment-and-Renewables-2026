// ============================================================
// UK Renewables Deployment Supply Chain Readiness Study (2026 Update)
// Data sourced from Baringa Partners LLP / DESNZ report
// ============================================================

const REPORT_DATA = {
  meta: {
    title: "UK Renewables Deployment Supply Chain Readiness Study",
    subtitle: "2026 Update",
    commissionedBy: "Department for Energy Security and Net Zero (DESNZ)",
    conductedBy: "Baringa Partners LLP",
    publishedDate: "30 April 2026",
    context: "Clean Power 2030 Action Plan",
    target: "≥95% low-carbon electricity generation by 2030",
    methodology: "16 interviews with developers & trade associations + updated supply/demand modelling (building on 85 interviews from 2024 study)",
    scope: "Offshore wind, onshore wind, solar PV (transmission & distribution networks excluded from this update)"
  },

  // Key headline stats for animated counters
  keyStats: [
    { value: 95, suffix: "%", label: "Low-carbon electricity target by 2030", color: "green" },
    { value: 16, suffix: "", label: "Developer & trade association interviews", color: "blue" },
    { value: 85, suffix: "", label: "Total interviews (incl. 2024 study)", color: "blue" },
    { value: 1.79, prefix: "£", suffix: "bn", label: "CfD AR7 total budget", color: "yellow" },
    { value: 1, prefix: "£", suffix: "bn+", label: "Offshore wind supply chain investment", color: "yellow" },
    { value: 14, suffix: "", label: "New & expanded factories since 2024", color: "green" }
  ],

  // Technology sectors with constraint details
  technologies: [
    {
      id: "offshore-wind",
      name: "Offshore Wind",
      icon: "wind",
      severity: "severe",
      severityLabel: "Most Severe Constraints",
      summary: "The greatest supply chain pressures remain on turbines, floating foundations, HVDC cables, converter stations, installation vessels and ports. Turbine market uncertainty continues with financial strain on OEMs and reduced competition.",
      components: [
        {
          name: "Turbines",
          severity: "severe",
          summary: "Developers increasingly concerned about turbine supply. OEMs face significant financial limitations across offshore and onshore portfolios. Limited data on manufacturing capacity.",
          details: "Many turbine suppliers continue to face significant financial limitations. OEMs reluctant to engage with floating projects due to smaller size and greater commercial/technical uncertainty. Financial strain may reduce onshore turbine model offerings, including Class I-A models needed in the UK.",
          changed: "Turbine market uncertainty persists. Short-term demand dip from project delays/cancellations in UK, EU, and US has temporarily eased some pressure."
        },
        {
          name: "Floating Foundations",
          severity: "severe",
          summary: "OEMs reluctant to engage due to smaller project size and greater commercial/technical uncertainty.",
          details: "Floating offshore wind projects face particular challenges as turbine OEMs are hesitant to commit. Port capacity for floating wind assembly remains insufficient.",
          changed: "Still a major constraint. Limited progress since 2024."
        },
        {
          name: "HVDC Cables & Converter Stations",
          severity: "severe",
          summary: "Lead times remain long despite slight improvement from expanded manufacturing capacity.",
          details: "High-voltage direct current (HVDC) cables and converter stations are critical for connecting offshore wind farms to the grid. Competition from other sectors (interconnectors, oil & gas) for the same limited supply.",
          changed: "Slight easing of lead times due to expanded manufacturing capacity. Improved monopile supply."
        },
        {
          name: "Cable Installation Vessels",
          severity: "moderate",
          summary: "Limited global fleet for cable installation, with competition from other sectors.",
          details: "Intense national and international competition for installation vessels. Suppliers likely to favour customers offering most certainty, lowest cost to serve, and best prices.",
          changed: "Short-term demand dip has temporarily eased pressure on some components."
        },
        {
          name: "Ports",
          severity: "severe",
          summary: "Insufficient capacity, particularly for floating offshore wind assembly.",
          details: "Port capacity remains a critical bottleneck. Floating offshore wind requires larger, deeper ports with heavy-lift capabilities. Limited UK port infrastructure suitable for next-generation turbines (15MW+).",
          changed: "No significant improvement since 2024."
        }
      ]
    },
    {
      id: "onshore-wind",
      name: "Onshore Wind",
      icon: "wind-turbine",
      severity: "moderate",
      severityLabel: "Moderate Constraints",
      summary: "Supply chain constraints are generally less acute than offshore wind, though planning consent and grid connections remain greater barriers than component availability. OEM financial pressure may reduce turbine model offerings.",
      components: [
        {
          name: "Turbines (Onshore)",
          severity: "moderate",
          summary: "OEM financial pressure may reduce the number of turbine models offered, including Class I-A models in greatest UK demand.",
          details: "Financial strain on turbine manufacturers could lead to reduced onshore product portfolios. Class I-A models (needed for UK wind conditions) may be particularly affected.",
          changed: "Largely unchanged since 2024. Lifting of de facto ban on onshore wind in England is a positive policy signal."
        },
        {
          name: "Transformers & Switchgear",
          severity: "moderate",
          summary: "Significant bottleneck due to competing demand from grid and industrial/commercial buyers.",
          details: "Transformers and switchgear face shortages across both onshore wind and solar PV sectors. Demand from grid reinforcement and industrial buyers creates intense competition.",
          changed: "Unchanged since 2024. Remains a persistent bottleneck."
        },
        {
          name: "Planning & Grid Connections",
          severity: "moderate",
          summary: "Now a greater barrier than component availability for onshore wind deployment.",
          details: "Securing planning consent and grid connections has become more prominent than supply chain constraints. NSIP threshold raised from 50MW to 100MW (Jan 2026) should help medium-scale developments.",
          changed: "Reportedly eased a little since 2024, but still a major constraint."
        }
      ]
    },
    {
      id: "solar-pv",
      name: "Solar PV",
      icon: "sun",
      severity: "low",
      severityLabel: "Lowest Constraints",
      summary: "Solar PV module supply remains broadly sufficient. However, traceability and forced-labour risks in polysilicon supply chains continue to require close attention. Planning and grid connections are also barriers.",
      components: [
        {
          name: "Solar PV Modules",
          severity: "low",
          summary: "Module supply is broadly sufficient to meet deployment targets.",
          details: "Global manufacturing capacity for solar PV modules has expanded significantly. Supply is generally adequate for UK deployment needs.",
          changed: "Improved since 2024 with continued global manufacturing expansion."
        },
        {
          name: "Polysilicon & Traceability",
          severity: "moderate",
          summary: "Traceability and forced-labour risks in polysilicon supply chains persist.",
          details: "The Solar Stewardship Initiative (SSI) has expanded coverage of ESG and supply chain traceability standards and completed its first assessments. However, upstream polysilicon traceability remains challenging. Developers continue to supplement SSI frameworks with their own due diligence.",
          changed: "Growing maturity in solar supply chain governance through SSI, but upstream verification still challenging."
        },
        {
          name: "Transformers & Switchgear",
          severity: "moderate",
          summary: "Same bottleneck as onshore wind — competing demand from grid and industrial buyers.",
          details: "Shared constraint with onshore wind. Transformers and switchgear shortages affect both sectors due to demand from grid reinforcement and industrial/commercial buyers.",
          changed: "Unchanged since 2024."
        },
        {
          name: "Planning & Grid Connections",
          severity: "moderate",
          summary: "Planning consent and grid connection delays remain barriers for solar deployment.",
          details: "Similar to onshore wind, planning and grid constraints are now more prominent than component availability for solar PV deployment.",
          changed: "Reportedly eased a little since 2024."
        }
      ]
    }
  ],

  // Cross-cutting skills constraints
  skills: {
    title: "Skills — A Cross-Cutting Constraint",
    summary: "All renewable energy sectors face skills-related constraints. Shortages remain particularly acute for design and commissioning engineers, project managers, and installation technicians. There is intense national and international competition for new and experienced hires.",
    roles: [
      { name: "Design & Commissioning Engineers", severity: "severe", description: "Acute shortage across all renewables sectors. Critical for project delivery and commissioning." },
      { name: "Project Managers", severity: "severe", description: "High demand, limited supply. Competition from oil & gas, networks, and other infrastructure." },
      { name: "Installation Technicians", severity: "severe", description: "Essential for offshore and onshore deployment. International competition for skilled workers." },
      { name: "Electrical Engineers", severity: "moderate", description: "Needed for grid connection work, substation design, and cable installation." },
      { name: "Health & Safety Specialists", severity: "moderate", description: "Growing demand as deployment scales up." }
    ]
  },

  // What's changed since 2024
  whatsChanged: {
    improvements: [
      {
        title: "Improved Monopile Supply",
        description: "Expanded manufacturing capacity has improved monopile availability for fixed-bottom offshore wind.",
        direction: "positive"
      },
      {
        title: "Eased HVDC Cable Lead Times",
        description: "Slight reduction in lead times due to expanded manufacturing capacity for HVDC cables.",
        direction: "positive"
      },
      {
        title: "Short-Term Demand Dip",
        description: "Withdrawal of two major UK projects, delays to Dutch auctions, and no bids in Danish/German auctions have temporarily reduced pressure on some components.",
        direction: "positive"
      },
      {
        title: "US Factory Cancellations",
        description: "Most new US nacelle, blade, tower, monopile, and cable factories announced under the Inflation Reduction Act have been cancelled or failed to proceed. This could limit mid-to-long-term supply and increase US reliance on European imports.",
        direction: "negative"
      },
      {
        title: "New & Expanded Factories",
        description: "6 new and 8 expanded factories across cables (5 — 2 in UK), monopiles (4 — 1 in UK), nacelles (2), blades (1), and towers (3) have entered or completed construction since 2024.",
        direction: "positive"
      },
      {
        title: "Mingyang European Expansion",
        description: "Chinese turbine OEM Mingyang Wind Power has announced potential factories across Europe, subject to stringent legal, regulatory, and national security assessments.",
        direction: "neutral"
      }
    ],
    policyChanges: [
      {
        title: "Higher CfD AR7 Strike Prices",
        description: "Administrative Strike Prices increased to reflect input costs and cost of capital. Fixed offshore: £113/MWh, Floating offshore: £271/MWh, Onshore wind: £92/MWh, Solar PV: £75/MWh (2024 prices). Total budget: £1.79bn.",
        direction: "positive"
      },
      {
        title: "Modern Industrial Strategy",
        description: "\"Make Britain a Clean Energy Superpower\" — doubling clean energy investment to over £30bn/yr by 2035.",
        direction: "positive"
      },
      {
        title: "Clean Industry Bonus",
        description: "Encourages sustainable offshore wind supply chain investment. Consultation on extending to onshore wind and expanding to include skills development and workforce protection.",
        direction: "positive"
      },
      {
        title: "£1bn+ Offshore Wind Supply Chain Investment",
        description: "£300m GBE grants + £400m Crown Estate + £300m Industrial Growth Plan. Plus £700m GBE clean supply chain investment.",
        direction: "positive"
      },
      {
        title: "Onshore Wind Ban Lifted",
        description: "The de facto ban on onshore wind in England has been lifted, removing a major policy barrier.",
        direction: "positive"
      },
      {
        title: "NSIP Threshold Raised",
        description: "Nationally Significant Infrastructure Project threshold increased from 50MW to 100MW (from January 2026), reducing planning complexity for medium-scale developments.",
        direction: "positive"
      },
      {
        title: "Clean Energy Jobs Plan",
        description: "Aims to provide certainty for employers to invest in skills, training for a pipeline of skilled workers, and routes for existing workers to transition into clean energy.",
        direction: "positive"
      },
      {
        title: "Onshore Wind Council & Solar Council",
        description: "Established to support acceleration of onshore wind and solar PV delivery through industry collaboration and Government-backed initiatives.",
        direction: "positive"
      }
    ]
  },

  // CfD AR7 Strike Prices
  cfdPrices: [
    { technology: "Fixed Offshore Wind", price: 113, unit: "/MWh", color: "blue" },
    { technology: "Floating Offshore Wind", price: 271, unit: "/MWh", color: "blue-dark" },
    { technology: "Onshore Wind", price: 92, unit: "/MWh", color: "green" },
    { technology: "Solar PV", price: 75, unit: "/MWh", color: "yellow" }
  ],
  cfdBudget: "£1.79bn",
  cfdGapNote: "Capacity weighted average difference between AR7 Clearing and Administrative Strike Prices was 18%",

  // Factory tracker — new & expanded since 2024
  factories: [
    { name: "Cable factories", count: 5, inUK: 2, type: "new", category: "cables" },
    { name: "Monopile factories", count: 4, inUK: 1, type: "new", category: "monopiles" },
    { name: "Nacelle factories", count: 2, inUK: 0, type: "new", category: "nacelles" },
    { name: "Blade factories", count: 1, inUK: 0, type: "new", category: "blades" },
    { name: "Tower factories", count: 3, inUK: 0, type: "new", category: "towers" },
    { name: "Expanded cable facilities", count: 0, inUK: 0, type: "expanded", category: "cables" },
    { name: "Expanded monopile facilities", count: 0, inUK: 0, type: "expanded", category: "monopiles" },
    { name: "Expanded nacelle facilities", count: 0, inUK: 0, type: "expanded", category: "nacelles" },
    { name: "Expanded blade facilities", count: 0, inUK: 0, type: "expanded", category: "blades" },
    { name: "Expanded tower facilities", count: 0, inUK: 0, type: "expanded", category: "towers" }
  ],
  factorySummary: {
    newCount: 6,
    expandedCount: 8,
    totalNewInUK: 3,
    note: "The majority of new and expanded factories announced in the UK and Europe since the last report have now entered or completed construction."
  },

  // Supplier behaviour insights
  supplierInsights: [
    "Suppliers remain unwilling to invest speculatively in new manufacturing capacity without a concrete pipeline of orders and certainty about component specifications.",
    "This is most acute for offshore wind, where projects are largest and most dependent on securing a financially viable CfD offer.",
    "Unlike in the USA, the majority of new and expanded factories announced in the UK and Europe have now entered or completed construction.",
    "Competition for components and installation services comes from other renewables sectors, oil & gas, networks, and interconnectors.",
    "Suppliers likely to favour customers and markets offering the most certainty, the lowest cost to serve, and the best prices.",
    "Further opportunities exist for standardisation and collaboration across developers, network operators, and suppliers."
  ],

  // Devolved support
  devolvedSupport: [
    { region: "Wales", measure: "£10m renewable energy capital grant programme (2025)" },
    { region: "Scotland", measure: "Fit For Offshore Renewables (F4OR) programme relaunched (2026), originally established 2019" }
  ]
};