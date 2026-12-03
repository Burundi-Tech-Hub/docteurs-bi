// A few key health figures for Burundi, shown on /sante-publique.
// Values come from the World Bank's World Development Indicators (one of the
// sources gathered by burundi-statistics.org), latest year available as of
// December 2026. Update by hand: https://api.worldbank.org/v2/country/BDI/indicator/<code>?format=json&mrnev=1
const PORTAL = 'https://www.burundi-statistics.org/';
const wb = (code) => `https://data.worldbank.org/indicator/${code}?locations=BI`;

const STATS = [
  { code: 'SP.POP.TOTL', year: 2025, value: { fr: '14,4 millions', en: '14.4 million' },
    label: { fr: 'Population', en: 'Population' } },
  { code: 'SP.DYN.LE00.IN', year: 2024, value: { fr: '63,8 ans', en: '63.8 years' },
    label: { fr: 'Espérance de vie à la naissance', en: 'Life expectancy at birth' } },
  { code: 'SH.DYN.MORT', year: 2024, value: { fr: '47,1 ‰', en: '47.1 per 1,000' },
    label: { fr: 'Mortalité des moins de 5 ans (pour 1 000 naissances vivantes)', en: 'Under-5 mortality (per 1,000 live births)' } },
  { code: 'SH.STA.MMRT', year: 2023, value: { fr: '392', en: '392' },
    label: { fr: 'Mortalité maternelle (pour 100 000 naissances vivantes, estimation)', en: 'Maternal mortality (per 100,000 live births, estimate)' } },
  { code: 'SP.DYN.TFRT.IN', year: 2024, value: { fr: '4,8', en: '4.8' },
    label: { fr: 'Enfants par femme', en: 'Births per woman' } },
  { code: 'SH.IMM.MEAS', year: 2024, value: { fr: '86 %', en: '86%' },
    label: { fr: 'Vaccination contre la rougeole (enfants de 12 à 23 mois)', en: 'Measles vaccination (children aged 12–23 months)' } },
  { code: 'SH.MLR.INCD.P3', year: 2024, value: { fr: '315 ‰', en: '315 per 1,000' },
    label: { fr: 'Incidence du paludisme (pour 1 000 personnes à risque)', en: 'Malaria incidence (per 1,000 people at risk)' } },
  { code: 'SH.MED.PHYS.ZS', year: 2022, value: { fr: '0,8', en: '0.8' },
    label: { fr: 'Médecins pour 10 000 habitants', en: 'Doctors per 10,000 people' } },
].map((s) => ({ ...s, url: wb(s.code) }));

module.exports = { PORTAL, STATS };
