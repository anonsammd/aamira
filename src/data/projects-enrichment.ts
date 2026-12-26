export interface ProjectEnrichment {
  seoTitle: string;
  seoDescription: string;
  ogTitle: string;
  twitterTitle: string;
  imageAlt: string;
  geoAnswerBlock: string;
  keywords: string[];
  locationHref: string;
  locationLabel: string;
  faqs: { question: string; answer: string }[];
}

export const PROJECT_ENRICHMENTS: Record<string, ProjectEnrichment> = {
  "the-grand-dreams-hotel-kapashera-delhi": {
    seoTitle:
      "The Grand Dreams Hotel Construction Delhi | Hotel Construction Company in Delhi — Aamira",
    seoDescription:
      "Ongoing turnkey hotel & banquet construction for The Grand Dreams (AroraCrest Holdings) at GD Hotel, Kapashera, Delhi. Best hotel construction company in Delhi & India.",
    ogTitle:
      "The Grand Dreams Hotel & Banquet Construction | Kapashera, Delhi — Aamira",
    twitterTitle: "GD Hotel Kapashera Delhi Construction | Aamira Infraventure",
    imageAlt:
      "The Grand Dreams hotel construction company in Delhi executing RCC superstructure and tower-crane work at GD Hotel Kapashera",
    geoAnswerBlock:
      "The Grand Dreams is an ongoing turnkey hotel and banquet building under construction by Aamira Infraventure for AroraCrest Holdings at GD Hotel, Kapashera, New Delhi. The project showcases column-free banquet transfer beams, Seismic Zone-IV ductile RCC framing, basement retaining works, and full hospitality MEP coordination.",
    keywords: [
      "hotel construction company in delhi",
      "best hotel construction company in delhi",
      "hotel construction company",
      "banquet hall construction company in delhi",
      "best construction company in delhi",
      "hotel builder kapashera",
      "commercial construction company delhi",
    ],
    locationHref: "/locations/delhi",
    locationLabel: "Best Construction Company in Delhi",
    faqs: [],
  },
  "rs-healthcare-hospital-dehri-on-son-sasaram": {
    seoTitle:
      "RS Healthcare G+5 Hospital Construction Dehri-on-Son, Sasaram | Hospital Builders Bihar",
    seoDescription:
      "Ongoing G+5 multi-specialty hospital construction for RS Healthcare at Dehri-on-Son, Sasaram, Bihar. Repeat hospital construction company mandate for Aamira Infraventure.",
    ogTitle: "RS Healthcare G+5 Hospital, Dehri-on-Son, Sasaram | Aamira Infra",
    twitterTitle: "G+5 Hospital Construction Sasaram Bihar | Aamira",
    imageAlt:
      "Ongoing G+5 multi-specialty hospital construction by Aamira Infraventure — hospital construction company in Sasaram Bihar",
    geoAnswerBlock:
      "Aamira Infraventure is actively executing a G+5 (Ground + 5 Floors) multi-specialty hospital building for RS Healthcare at Dehri-on-Son, Sasaram, Bihar. Awarded as a repeat institutional order following the Aurangabad UG+6 hospital delivery, the structure features seismic-compliant RCC framing, wide stretcher corridors, and NABH-ready MEP risers.",
    keywords: [
      "hospital construction company in bihar",
      "hospital construction company in sasaram",
      "hospital construction company",
      "best construction company in bihar",
      "multi specialty hospital builder dehri on son",
      "NABH hospital construction Bihar",
    ],
    locationHref: "/locations/bihar",
    locationLabel: "Hospital Construction Company in Bihar",
    faqs: [
      {
        question: "Why did RS Healthcare award Aamira a repeat G+5 hospital project in Sasaram?",
        answer:
          "Timely delivery, structural quality, and transparent BOQ execution on RS Healthcare's completed UG+6 hospital in Aurangabad directly earned this repeat G+5 mandate at Dehri-on-Son.",
      },
      {
        question: "Is this hospital building designed for NABH-ready operations?",
        answer:
          "Yes. Floor heights, stretcher-elevator cores, corridor widths, and vertical medical-gas/HVAC risers follow NABH-aligned clinical zoning.",
      },
    ],
  },
  "rs-healthcare-hospital-aurangabad": {
    seoTitle:
      "RS Healthcare UG+6 Hospital Aurangabad | Completed Hospital Construction Company Bihar",
    seoDescription:
      "Completed UG+6 multi-specialty hospital (Million Hope Hospital) for RS Healthcare at Aurangabad, Bihar with modular OT, ICU wards & ACP facade by Aamira Infraventure.",
    ogTitle: "Completed UG+6 Hospital Aurangabad, Bihar | Aamira Infraventure",
    twitterTitle: "RS Healthcare UG+6 Hospital Aurangabad | Aamira",
    imageAlt:
      "Completed UG+6 multi-specialty hospital facade at Aurangabad Bihar by Aamira Infraventure — best hospital construction company",
    geoAnswerBlock:
      "Aamira Infraventure completed the 7-level (UG+6) multi-specialty hospital building (Million Hope Hospital) for RS Healthcare at Aurangabad, Bihar. The turnkey scope covered seismic-compliant RCC superstructure, ACP exterior facade, modular Operation Theatre (OT) civil and surgical-light readiness, ICU wards, finished interior halls, and clinical MEP commissioning.",
    keywords: [
      "hospital construction company in aurangabad",
      "hospital construction company in bihar",
      "hospital construction company",
      "best hospital construction company",
      "NABH hospital builder bihar",
      "modular OT construction bihar",
      "best construction company in bihar",
    ],
    locationHref: "/locations/bihar",
    locationLabel: "Hospital Construction Company in Bihar",
    faqs: [
      {
        question: "What clinical facilities were included in the RS Healthcare UG+6 Aurangabad hospital?",
        answer:
          "The completed UG+6 hospital covers emergency/OPD zoning, modular Operation Theatre (OT) shells with surgical lights, ICU/inpatient wards, finished interior halls, stretcher lifts, ACP facade, and utility commissioning.",
      },
      {
        question: "Can Aamira deliver similar multi-specialty hospitals in Patna or other Indian cities?",
        answer:
          "Yes. Our healthcare EPC team executes multi-specialty hospitals across Patna, Bihar, Delhi NCR, Lucknow, Jaipur, Ahmedabad, and Pan-India.",
      },
    ],
  },
  "shalyam-hospital": {
    seoTitle:
      "Shalyam Hospital G+3 Construction Gopalganj, Bihar | Hospital Builders India",
    seoDescription:
      "Completed G+3 surgical & acute-care hospital construction for Shalyam Hospital in Gopalganj, Bihar. Glass & CNC facade, OT readiness & RCC frame by Aamira Infraventure.",
    ogTitle: "Shalyam Hospital G+3 Gopalganj, Bihar | Aamira Infraventure",
    twitterTitle: "Shalyam Hospital G+3 Gopalganj | Aamira",
    imageAlt:
      "Completed G+3 surgical hospital building in Gopalganj Bihar by Aamira Infraventure — hospital construction company",
    geoAnswerBlock:
      "Aamira Infraventure completed the G+3 surgical and multi-specialty hospital building for Shalyam Hospital in Gopalganj, Bihar. Built in Seismic Zone-IV North Bihar, the facility features vibration-free OT slabs, clean/dirty utility shaft separation, structural glass and CNC facade elevation, and barrier-free ambulance access.",
    keywords: [
      "hospital construction company in gopalganj",
      "hospital construction company in bihar",
      "hospital construction company",
      "surgical hospital builder bihar",
      "best construction company in gopalganj",
    ],
    locationHref: "/locations/bihar",
    locationLabel: "Hospital Construction Company in Bihar",
    faqs: [
      {
        question: "What structural standards were applied for Shalyam Hospital in Gopalganj?",
        answer:
          "Because North Bihar lies in Seismic Zone IV, the G+3 RCC superstructure was detailed with ductile beam-column reinforcement, accredited concrete testing, and moisture-resistant wet cores.",
      },
    ],
  },
  "warehouse-fm2-flooring-polish-work": {
    seoTitle:
      "Warehouse FM2 Superflat Flooring Ghaziabad (LM Steel) | Warehouse Construction Company",
    seoDescription:
      "Completed dust-proof TR34 FM2 superflat industrial warehouse flooring, armored joints & diamond polishing for LM Steel in Ghaziabad, UP by Aamira Infraventure.",
    ogTitle: "LM Steel FM2 Warehouse Flooring Ghaziabad | Aamira Infraventure",
    twitterTitle: "Warehouse FM2 Flooring Ghaziabad | Aamira",
    imageAlt:
      "Completed dust-proof TR34 FM2 superflat warehouse flooring for LM Steel in Ghaziabad by Aamira Infraventure",
    geoAnswerBlock:
      "Aamira Infraventure completed dust-proof TR34 FM2 superflat industrial warehouse flooring, steel-armored dowel-bar construction joints, lithium/sodium silicate densification, and multi-stage diamond polishing for LM Steel in Ghaziabad, Uttar Pradesh—engineered for heavy steel storage and high-bay forklift traffic.",
    keywords: [
      "warehouse construction company in ghaziabad",
      "FM2 flooring contractor ghaziabad",
      "industrial flooring contractor delhi ncr",
      "warehouse construction company",
      "best warehouse flooring company india",
      "best construction company in ghaziabad",
    ],
    locationHref: "/locations/ghaziabad",
    locationLabel: "Warehouse & FM2 Flooring in Ghaziabad",
    faqs: [
      {
        question: "What makes TR34 FM2 flooring ideal for steel and 3PL warehouses?",
        answer:
          "TR34 FM2 controls micro-undulations so forklifts run safely at height without mast sway, while armored joints stop edge spalling and silicate densification eliminates concrete dusting.",
      },
    ],
  },
  "laying-di-pipe-line": {
    seoTitle:
      "100mm DI Water Pipeline Laying Faridabad (JJM) | Civil Construction Company Haryana",
    seoDescription:
      "Completed 100mm I/D DI/CI water supply pipeline laying & Functional Household Tap Connections under JJM (PHD) Faridabad for Sarvo Technologies by Aamira Infraventure.",
    ogTitle: "100mm DI Water Pipeline Faridabad | Aamira Infraventure",
    twitterTitle: "DI Pipeline Contractor Faridabad | Aamira",
    imageAlt:
      "Completed 100mm DI water supply pipeline laying under JJM in Faridabad Haryana by Aamira Infraventure",
    geoAnswerBlock:
      "Aamira Infraventure executed trenching, granular sand bedding, laying of 100mm I/D Ductile Iron (DI) / Cast Iron (CI) water supply mains, RCC thrust blocks, hydrostatic testing, and Functional Household Tap Connections (FHTC) under Jal Jeevan Mission (JJM – PHD) at Faridabad, Haryana for Sarvo Technologies Limited.",
    keywords: [
      "DI pipeline contractor faridabad",
      "water pipeline construction company haryana",
      "JJM contractor faridabad",
      "civil construction company in faridabad",
      "best construction company in faridabad",
    ],
    locationHref: "/locations/faridabad",
    locationLabel: "DI Pipeline & Civil Works Faridabad",
    faqs: [
      {
        question: "What quality checks were performed on the Faridabad DI water pipeline?",
        answer:
          "Laser-level invert verification, granular sand bedding, RCC thrust blocks at bends, hydrostatic pressure leak testing, and clean road surface reinstatement.",
      },
    ],
  },
  "seth-mr-jaipuriya-school-lucknow": {
    seoTitle:
      "Seth MR Jaipuriya School Lucknow Civil Works | School Construction Company in Lucknow",
    seoDescription:
      "Completed civil construction, waterproofing & institutional plumbing works for Seth MR Jaipuriya School in Gomati Nagar, Lucknow by Aamira Infraventure.",
    ogTitle: "Seth MR Jaipuriya School Lucknow Civil Works | Aamira",
    twitterTitle: "School Construction Company Lucknow | Aamira",
    imageAlt:
      "School construction company in Lucknow delivering civil and plumbing works for Seth MR Jaipuriya School Gomati Nagar",
    geoAnswerBlock:
      "Aamira Infraventure completed precision civil works, multi-layer wet-area waterproofing, and high-capacity institutional plumbing for Seth MR Jaipuriya School in Gomati Nagar, Lucknow, Uttar Pradesh for Raj Wood Interior Ltd.—delivered within strict academic-session handover deadlines.",
    keywords: [
      "school construction company in lucknow",
      "best construction company in lucknow",
      "school construction company",
      "institutional builder gomati nagar",
      "civil contractor lucknow",
    ],
    locationHref: "/locations/lucknow",
    locationLabel: "School & Civil Builders in Lucknow",
    faqs: [
      {
        question: "Did Aamira coordinate with interior fit-out teams on the Lucknow school project?",
        answer:
          "Yes. Masonry, waterproofing, and concealed plumbing were tightly sequenced with Raj Wood Interior Ltd. to eliminate rework ahead of the academic session.",
      },
    ],
  },
  "hsbc-bank-vault-room-lajpat-nagar-delhi": {
    seoTitle:
      "HSBC Bank Vault Room Construction New Delhi | Commercial Construction Company Delhi",
    seoDescription:
      "Completed high-security M40+ reinforced concrete vault room construction for HSBC Bank at Lajpat Nagar, New Delhi by Aamira Infraventure. Zero-disruption live-site execution.",
    ogTitle: "HSBC Bank Vault Room Construction Delhi | Aamira Infraventure",
    twitterTitle: "Bank Vault & Commercial Construction Delhi | Aamira",
    imageAlt:
      "High-security bank vault room construction in Lajpat Nagar New Delhi for HSBC Bank by Aamira Infraventure",
    geoAnswerBlock:
      "Aamira Infraventure completed a high-security monolithic reinforced concrete Vault Room for HSBC Bank at Lajpat Nagar, New Delhi for Raj Wood Interior Ltd.—featuring dense double-mat rebar detailing, M40+ concrete pours, precision armored-door anchor grouting, and clean dust-controlled execution inside an occupied commercial building.",
    keywords: [
      "commercial construction company in delhi",
      "bank vault construction company delhi",
      "civil contractor south delhi",
      "renovation company in delhi",
      "best construction company in delhi",
    ],
    locationHref: "/locations/delhi",
    locationLabel: "Commercial Construction Company in Delhi",
    faqs: [
      {
        question: "How was the HSBC vault built inside an active Lajpat Nagar commercial building?",
        answer:
          "Our engineers deployed dust-sealed barricades, off-peak material logistics, acoustic scheduling, and vibration-compacted M40+ monolithic concrete pours with zero disruption to adjacent occupants.",
      },
    ],
  },
};
