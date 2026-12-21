
export const SITE = {
  name: "Investgro",
  email: "Investgro.in@gmail.com",
  phone: "+91 93551 59441",
  whatsapp: "919355159441",
  address: "Your office address, City, State, PIN",
  hours: "Monday to Saturday, 10:00 to 19:00",
};

export type PhotoKey = keyof typeof PH;
type Photo = { w: number; h: number; alt: string; by: string; lic: string; page: string; src: string };
/** A seeded photo key ("the-arista-luxe-1"), an uploaded media URL, or a full photo object from the DB. */
export type PhotoRef = PhotoKey | string | { src: string; w?: number; h?: number; alt?: string; blur?: string };
export const PH = {
  "prestige-sector-150-1": { src: "/images/prestige-sector-150-1.jpg", w: 1400, h: 800, alt: "Illustrative artist impression of residential towers", by: "prestigenoidaproject.com", lic: "Permission for reuse unverified", page: "prestige-sector-150" },
  "prestige-sector-150-2": { src: "/images/prestige-sector-150-details.jpg", w: 447, h: 447, alt: "Prestige Sector 150 Noida project information graphic", by: "Client supplied", lic: "Client supplied; verify image rights", page: "prestige-sector-150" },
  "prestige-sector-150-3": { src: "/images/prestige-sector-150-3.jpg", w: 1200, h: 1200, alt: "Illustrative view of a clubhouse and pool", by: "prestigenoidaproject.com", lic: "Permission for reuse unverified", page: "prestige-sector-150" },
  "the-arista-luxe-1": {
    "src": "/images/the-arista-luxe-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "The Arista Luxe residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "the-arista-luxe"
  },
  "the-arista-luxe-2": {
    "src": "/images/the-arista-luxe-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "The Arista Luxe residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "the-arista-luxe"
  },
  "the-arista-luxe-3": {
    "src": "/images/the-arista-luxe-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "The Arista Luxe residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "the-arista-luxe"
  },
  "the-arista-luxe-4": {
    "src": "/images/the-arista-luxe-4.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "The Arista Luxe residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "the-arista-luxe"
  },
  "paras-tierea-1": {
    "src": "/images/paras-tierea-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Paras Tierea residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "paras-tierea"
  },
  "paras-tierea-2": {
    "src": "/images/paras-tierea-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Paras Tierea residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "paras-tierea"
  },
  "paras-tierea-3": {
    "src": "/images/paras-tierea-3.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Paras Tierea residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "paras-tierea"
  },
  "paras-tierea-4": {
    "src": "/images/paras-tierea-4.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Paras Tierea residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "paras-tierea"
  },
  "ace-starlit-1": {
    "src": "/images/ace-starlit-1.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Starlit residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-starlit"
  },
  "ace-starlit-2": {
    "src": "/images/ace-starlit-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Starlit residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-starlit"
  },
  "ace-starlit-3": {
    "src": "/images/ace-starlit-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Starlit residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-starlit"
  },
  "ace-starlit-4": {
    "src": "/images/ace-starlit-4.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Starlit residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-starlit"
  },
  "gaur-sports-wood-1": {
    "src": "/images/gaur-sports-wood-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Gaur Sportswood residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "gaur-sports-wood"
  },
  "gaur-sports-wood-2": {
    "src": "/images/gaur-sports-wood-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Gaur Sportswood residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "gaur-sports-wood"
  },
  "gaur-sports-wood-3": {
    "src": "/images/gaur-sports-wood-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Gaur Sportswood residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "gaur-sports-wood"
  },
  "gaur-sports-wood-4": {
    "src": "/images/gaur-sports-wood-4.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Gaur Sportswood residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "gaur-sports-wood"
  },
  "ajnara-ambrosia-1": {
    "src": "/images/ajnara-ambrosia-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ajnara Ambrosia residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ajnara-ambrosia"
  },
  "ajnara-ambrosia-2": {
    "src": "/images/ajnara-ambrosia-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ajnara Ambrosia residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ajnara-ambrosia"
  },
  "ajnara-ambrosia-3": {
    "src": "/images/ajnara-ambrosia-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ajnara Ambrosia residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ajnara-ambrosia"
  },
  "ajnara-ambrosia-4": {
    "src": "/images/ajnara-ambrosia-4.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ajnara Ambrosia residential project in Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ajnara-ambrosia"
  },
  "nimbus-express-park-view-2-1": {
    "src": "/images/nimbus-express-park-view-2-1.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Express Park View 2 residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "nimbus-express-park-view-2"
  },
  "nimbus-express-park-view-2-2": {
    "src": "/images/nimbus-express-park-view-2-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Express Park View 2 residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "nimbus-express-park-view-2"
  },
  "nimbus-express-park-view-2-3": {
    "src": "/images/nimbus-express-park-view-2-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Express Park View 2 residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "nimbus-express-park-view-2"
  },
  "nimbus-express-park-view-2-4": {
    "src": "/images/nimbus-express-park-view-2-4.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Express Park View 2 residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "nimbus-express-park-view-2"
  },
  "ajnara-le-garden-1": {
    "src": "/images/ajnara-le-garden-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ajnara Le Garden residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ajnara-le-garden"
  },
  "ajnara-le-garden-2": {
    "src": "/images/ajnara-le-garden-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ajnara Le Garden residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ajnara-le-garden"
  },
  "ajnara-le-garden-3": {
    "src": "/images/ajnara-le-garden-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ajnara Le Garden residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ajnara-le-garden"
  },
  "ajnara-le-garden-4": {
    "src": "/images/ajnara-le-garden-4.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ajnara Le Garden residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ajnara-le-garden"
  },
  "arihant-ambar-1": {
    "src": "/images/arihant-ambar-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Arihant Ambar residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "arihant-ambar"
  },
  "arihant-ambar-2": {
    "src": "/images/arihant-ambar-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Arihant Ambar residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "arihant-ambar"
  },
  "arihant-ambar-3": {
    "src": "/images/arihant-ambar-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Arihant Ambar residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "arihant-ambar"
  },
  "arihant-ambar-4": {
    "src": "/images/arihant-ambar-4.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Arihant Ambar residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "arihant-ambar"
  },
  "panchsheel-greens-1": {
    "src": "/images/panchsheel-greens-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Panchsheel Greens residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "panchsheel-greens"
  },
  "panchsheel-greens-2": {
    "src": "/images/panchsheel-greens-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Panchsheel Greens residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "panchsheel-greens"
  },
  "panchsheel-greens-3": {
    "src": "/images/panchsheel-greens-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Panchsheel Greens residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "panchsheel-greens"
  },
  "panchsheel-greens-4": {
    "src": "/images/panchsheel-greens-4.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Panchsheel Greens residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "panchsheel-greens"
  },
  "gaur-aspire-centurian-park-1": {
    "src": "/images/gaur-aspire-centurian-park-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Gaur Aspire Centurian Park residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "gaur-aspire-centurian-park"
  },
  "gaur-aspire-centurian-park-2": {
    "src": "/images/gaur-aspire-centurian-park-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Gaur Aspire Centurian Park residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "gaur-aspire-centurian-park"
  },
  "gaur-aspire-centurian-park-3": {
    "src": "/images/gaur-aspire-centurian-park-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Gaur Aspire Centurian Park residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "gaur-aspire-centurian-park"
  },
  "gaur-aspire-centurian-park-4": {
    "src": "/images/gaur-aspire-centurian-park-4.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Gaur Aspire Centurian Park residential project in Greater Noida West",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "gaur-aspire-centurian-park"
  },
  "eldeco-7-peaks-residences-1": {
    "src": "/images/eldeco-7-peaks-residences-1.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Eldeco 7 Peaks Residences residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "eldeco-7-peaks-residences"
  },
  "eldeco-7-peaks-residences-2": {
    "src": "/images/eldeco-7-peaks-residences-2.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Eldeco 7 Peaks Residences residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "eldeco-7-peaks-residences"
  },
  "eldeco-7-peaks-residences-3": {
    "src": "/images/eldeco-7-peaks-residences-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Eldeco 7 Peaks Residences residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "eldeco-7-peaks-residences"
  },
  "eldeco-7-peaks-residences-4": {
    "src": "/images/eldeco-7-peaks-residences-4.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Eldeco 7 Peaks Residences residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "eldeco-7-peaks-residences"
  },
  "renox-thrive-1": {
    "src": "/images/renox-thrive-1.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Renox Thrive residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "renox-thrive"
  },
  "renox-thrive-2": {
    "src": "/images/renox-thrive-2.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Renox Thrive residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "renox-thrive"
  },
  "renox-thrive-3": {
    "src": "/images/renox-thrive-3.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Renox Thrive residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "renox-thrive"
  },
  "renox-thrive-4": {
    "src": "/images/renox-thrive-4.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Renox Thrive residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "renox-thrive"
  },
  "irish-platinum-1": {
    "src": "/images/irish-platinum-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Irish Platinum residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "irish-platinum"
  },
  "irish-platinum-2": {
    "src": "/images/irish-platinum-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Irish Platinum residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "irish-platinum"
  },
  "irish-platinum-3": {
    "src": "/images/irish-platinum-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Irish Platinum residential project in Greater Noida",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "irish-platinum"
  },
  "apex-quebec-1": {
    "src": "/images/apex-quebec-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Apex Quebec residential project in Ghaziabad",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "apex-quebec"
  },
  "apex-quebec-2": {
    "src": "/images/apex-quebec-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Apex Quebec residential project in Ghaziabad",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "apex-quebec"
  },
  "apex-quebec-3": {
    "src": "/images/apex-quebec-3.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Apex Quebec residential project in Ghaziabad",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "apex-quebec"
  },
  "ramprastha-attalika-1": {
    "src": "/images/ramprastha-attalika-1.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Ramprastha Attalika residential project in Ghaziabad",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ramprastha-attalika"
  },
  "ramprastha-attalika-2": {
    "src": "/images/ramprastha-attalika-2.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Ramprastha Attalika residential project in Ghaziabad",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ramprastha-attalika"
  },
  "ramprastha-attalika-3": {
    "src": "/images/ramprastha-attalika-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ramprastha Attalika residential project in Ghaziabad",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ramprastha-attalika"
  },
  "ats-advantage-1": {
    "src": "/images/ats-advantage-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "ATS Advantage residential project in Ghaziabad",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ats-advantage"
  },
  "ats-advantage-2": {
    "src": "/images/ats-advantage-2.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "ATS Advantage residential project in Ghaziabad",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ats-advantage"
  },
  "ace-verde-1": {
    "src": "/images/ace-verde-1.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Verde residential project in Yamuna Expressway",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-verde"
  },
  "ace-verde-2": {
    "src": "/images/ace-verde-2.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Verde residential project in Yamuna Expressway",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-verde"
  },
  "ace-verde-3": {
    "src": "/images/ace-verde-3.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Verde residential project in Yamuna Expressway",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-verde"
  },
  "ace-verde-4": {
    "src": "/images/ace-verde-4.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Verde residential project in Yamuna Expressway",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-verde"
  },
  "ace-terra-1": {
    "src": "/images/ace-terra-1.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Terra residential project in Yamuna Expressway",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-terra"
  },
  "ace-terra-2": {
    "src": "/images/ace-terra-2.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Terra residential project in Yamuna Expressway",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-terra"
  },
  "ace-terra-3": {
    "src": "/images/ace-terra-3.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Terra residential project in Yamuna Expressway",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-terra"
  },
  "ace-terra-4": {
    "src": "/images/ace-terra-4.webp",
    "w": 1600,
    "h": 1000,
    "alt": "Ace Terra residential project in Yamuna Expressway",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "ace-terra"
  },
  "horizon-belmond-1": {
    "src": "/images/horizon-belmond-1.png",
    "w": 1600,
    "h": 1000,
    "alt": "Horizon Belmond residential project in Mohali",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "horizon-belmond"
  },
  "horizon-belmond-2": {
    "src": "/images/horizon-belmond-2.png",
    "w": 1600,
    "h": 1000,
    "alt": "Horizon Belmond residential project in Mohali",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "horizon-belmond"
  },
  "horizon-belmond-3": {
    "src": "/images/horizon-belmond-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "Horizon Belmond residential project in Mohali",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "horizon-belmond"
  },
  "the-medallion-aurum-1": {
    "src": "/images/the-medallion-aurum-1.png",
    "w": 1600,
    "h": 1000,
    "alt": "The Medallion Aurum residential project in Mohali",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "the-medallion-aurum"
  },
  "the-medallion-aurum-2": {
    "src": "/images/the-medallion-aurum-2.webp",
    "w": 1600,
    "h": 1000,
    "alt": "The Medallion Aurum residential project in Mohali",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "the-medallion-aurum"
  },
  "the-medallion-aurum-3": {
    "src": "/images/the-medallion-aurum-3.jpg",
    "w": 1600,
    "h": 1000,
    "alt": "The Medallion Aurum residential project in Mohali",
    "by": "Investgro catalogue",
    "lic": "Licensed/source-provided project image",
    "page": "the-medallion-aurum"
  }
} satisfies Record<string, Photo>;
import blurs from "./blur.json";
const FALLBACK_BLUR = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
export function pic(k: PhotoRef) {
  if (k && typeof k === "object") return { src: k.src, w: k.w ?? 1600, h: k.h ?? 1000, alt: k.alt ?? "", blur: k.blur ?? FALLBACK_BLUR };
  const hit = (PH as Record<string, Photo>)[k as string];
  if (hit) return { ...hit, src: hit.src, blur: (blurs as Record<string, string>)[k as string] ?? FALLBACK_BLUR };
  return { src: String(k), w: 1600, h: 1000, alt: "", blur: FALLBACK_BLUR };
}

export const CITIES = [
  {
    "name": "Noida",
    "photo": "the-arista-luxe-1",
    "note": "Established and premium sectors across the central and eastern corridor"
  },
  {
    "name": "Greater Noida West",
    "photo": "nimbus-express-park-view-2-1",
    "note": "New residential communities across Techzone and Sector 1–16"
  },
  {
    "name": "Greater Noida",
    "photo": "eldeco-7-peaks-residences-1",
    "note": "Township, Knowledge Park and expressway developments"
  },
  {
    "name": "Ghaziabad",
    "photo": "apex-quebec-1",
    "note": "NH 24, Crossing Republik and eastern NCR communities"
  },
  {
    "name": "Yamuna Expressway",
    "photo": "ace-verde-1",
    "note": "Expressway communities near the international airport corridor"
  },
  {
    "name": "Mohali",
    "photo": "horizon-belmond-1",
    "note": "Premium sector-led residences in Greater Chandigarh"
  }
] as const satisfies readonly { name: string; photo: string; note: string }[];

export const BUILDERS = [
  "Prestige Group",
  "ATS Infrastructure Ltd.",
  "Ace Group",
  "Ajnara Group",
  "Apex Group",
  "Arihant Group",
  "Eldeco Group",
  "Gaurs Group",
  "Horizon Group Mohali",
  "Irish Developers",
  "Nimbus Projects",
  "OPC Group",
  "Panchsheel Group Builders",
  "Ramprastha Group",
  "Renox Group",
  "Supertech",
  "The Medallion"
];
export const TYPES = ["Apartment"] as const;

export type Listing = {
  slug: string; name: string; builder: string; city: string; locality: string;
  type: string; featured: boolean; photos: PhotoRef[]; blurb: string;
  price?: number; amenities: string[];
  priceMax?: number; bhk?: string; possession?: string; rera?: string; status?: string;
  units?: number; towers?: number; floors?: number; acres?: number;
  floorPlans?: { bhk: string; sqft: number; price?: number }[];
  nearby?: { kind: string; name: string; km: number }[];
  developerAbout?: string;
  disclaimer?: string;
  mapLat?: number; mapLng?: number;
};

/** "lat,lng" when an exact map pin is set in admin, else null (fall back to text search). */
export function mapCoords(l: Listing): string | null {
  if (l.mapLat == null || l.mapLng == null) return null;
  const lat = Number(l.mapLat); const lng = Number(l.mapLng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  return `${lat},${lng}`;
}

function mapQuery(l: Listing): string {
  return mapCoords(l) ?? `${l.name}, ${l.locality}, ${l.city}`;
}

export function mapEmbedSrc(l: Listing): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(mapQuery(l))}&output=embed`;
}

export function mapOpenHref(l: Listing): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(l))}`;
}

export const LISTINGS: Listing[] = [
  {
    slug: "prestige-sector-150",
    mapLat: 28.4174211, mapLng: 77.4877634, name: "Prestige Sector 150", builder: "Prestige Group", city: "Noida", locality: "Sector 150", type: "Apartment", featured: false,
    photos: ["prestige-sector-150-1", "prestige-sector-150-2", "prestige-sector-150-3"],
    blurb: "Discover Prestige Sector 150, a planned residential project in Noida. Explore the location, proposed amenities and project details with our team.",
    amenities: ["Clubhouse", "Swimming pool", "Fitness centre", "Landscaped gardens", "Jogging track"],
    status: "Planned — details to be confirmed",
    disclaimer: "Images are illustrative. Project details and RERA registration are subject to confirmation.",
  },
  {
    "slug": "the-arista-luxe",
    mapLat: 28.4935751, mapLng: 77.4064223,
    "name": "The Arista Luxe",
    "builder": "OPC Group",
    "city": "Noida",
    "locality": "Sector 1",
    "type": "Apartment",
    "featured": true,
    "photos": [
      "the-arista-luxe-1",
      "the-arista-luxe-2",
      "the-arista-luxe-3",
      "the-arista-luxe-4"
    ],
    "blurb": "The Arista Luxe is a ready to move residential apartment project in Sector 1, Noida, with 3 bhk, 4 bhk, 5 bhk configurations.",
    "price": 161.0,
    "priceMax": 349.0,
    "bhk": "3 BHK, 4 BHK, 5 BHK",
    "possession": "2021",
    "rera": "UPRERAPRJ11625",
    "status": "Ready To Move",
    "units": 342,
    "towers": 10,
    "floors": 31,
    "acres": 10.0,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Mini Theatre",
      "Kid's Play Area",
      "Landscape Garden",
      "Gazebo",
      "Amphitheatre",
      "Jogging Track",
      "Badminton Court",
      "Squash Court",
      "Yoga Area",
      "Library",
      "Pet Park",
      "Sun Deck",
      "Indoor Games",
      "Billiards",
      "Foosball",
      "Table Tennis",
      "Jacuzzi",
      "Spa"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "Shiv Nadar School",
        "km": 1.2
      },
      {
        "kind": "METRO",
        "name": "Sector 143 Metro Station",
        "km": 4.3
      },
      {
        "kind": "HOSPITAL",
        "name": "Max Super Specialty Hospital",
        "km": 7.5
      },
      {
        "kind": "COLLEGE",
        "name": "Maharishi University",
        "km": 8.4
      },
      {
        "kind": "MALL",
        "name": "Mall Of Noida",
        "km": 10.1
      },
      {
        "kind": "GOLF COURSE",
        "name": "Golf Course Noida",
        "km": 15.3
      }
    ],
    "developerAbout": "Nimbus Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "paras-tierea",
    mapLat: 28.5060768, mapLng: 77.4106671,
    "name": "Paras Tierea",
    "builder": "Supertech",
    "city": "Noida",
    "locality": "Sector 137",
    "type": "Apartment",
    "featured": true,
    "photos": [
      "paras-tierea-1",
      "paras-tierea-2",
      "paras-tierea-3",
      "paras-tierea-4"
    ],
    "blurb": "Paras Tierea is a ready to move residential apartment project in Sector 137, Noida, with 1 bhk, 2 bhk, 3 bhk configurations.",
    "price": 45.0,
    "priceMax": 163.0,
    "bhk": "1 BHK, 2 BHK, 3 BHK",
    "possession": "2023",
    "rera": "UPRERAPRJ14831",
    "status": "Ready To Move",
    "units": 4087,
    "towers": 28,
    "floors": 27,
    "acres": 30.0,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Park",
      "Banquet Hall",
      "Amphitheatre",
      "Jogging Track",
      "Badminton Court",
      "Squash Court",
      "Basketball Court",
      "Yoga Area",
      "Lawn Tennis Court",
      "Library",
      "Sun Deck",
      "Indoor Games",
      "Pool Table",
      "Fountain",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "HOSPITAL",
        "name": "Felix Hospital",
        "km": 0.3
      },
      {
        "kind": "SCHOOL",
        "name": "SKS World School",
        "km": 1
      },
      {
        "kind": "METRO",
        "name": "Sector 137 Metro Station",
        "km": 1.3
      },
      {
        "kind": "COLLEGE",
        "name": "Panchsheel Balak International College",
        "km": 3.1
      },
      {
        "kind": "STADIUM",
        "name": "Shaheed Bhagat Singh Stadium",
        "km": 3.7
      },
      {
        "kind": "MALL",
        "name": "Gulshan One29 Mall",
        "km": 5
      },
      {
        "kind": "HOTEL",
        "name": "Sandal Suites",
        "km": 5.2
      }
    ],
    "developerAbout": "Paras Buildtech is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "ace-starlit",
    mapLat: 28.4450592, mapLng: 77.4708685,
    "name": "Ace Starlit",
    "builder": "Ace Group",
    "city": "Noida",
    "locality": "Sector 152",
    "type": "Apartment",
    "featured": true,
    "photos": [
      "ace-starlit-1",
      "ace-starlit-2",
      "ace-starlit-3",
      "ace-starlit-4"
    ],
    "blurb": "Ace Starlit is a ready to move residential apartment project in Sector 152, Noida, with 2 bhk, 3 bhk configurations.",
    "price": 190.0,
    "priceMax": 250.0,
    "bhk": "2 BHK, 3 BHK",
    "possession": "2025",
    "rera": "UPRERAPRJ677294",
    "status": "Ready To Move",
    "units": 492,
    "towers": 5,
    "floors": 26,
    "acres": 6.79,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Park",
      "Gazebo",
      "Banquet Hall",
      "Amphitheatre",
      "Jogging Track",
      "Badminton Court",
      "Basketball Court",
      "Skating Rink",
      "Yoga Area",
      "Cricket Pitch",
      "Lawn Tennis Court",
      "Library",
      "Sun Deck",
      "Indoor Games",
      "Jacuzzi",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "METRO",
        "name": "Sector 148 Metro Station",
        "km": 1.3
      },
      {
        "kind": "SCHOOL",
        "name": "Greater Valley School",
        "km": 3.6
      },
      {
        "kind": "GOLF COURSE",
        "name": "Golf Course",
        "km": 4.3
      },
      {
        "kind": "HOSPITAL",
        "name": "Yatharth Super Specialty Hospital",
        "km": 4.8
      },
      {
        "kind": "COLLEGE",
        "name": "Amity University Greater Noida",
        "km": 5.2
      },
      {
        "kind": "MALL",
        "name": "The Grand Venice Mall",
        "km": 7.2
      },
      {
        "kind": "HOTEL",
        "name": "Radisson Blu Hotel",
        "km": 7.9
      }
    ],
    "developerAbout": "Ace Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "gaur-sports-wood",
    mapLat: 28.5632213, mapLng: 77.3995259,
    "name": "Gaur Sportswood",
    "builder": "Gaurs Group",
    "city": "Noida",
    "locality": "Sector 79",
    "type": "Apartment",
    "featured": true,
    "photos": [
      "gaur-sports-wood-1",
      "gaur-sports-wood-2",
      "gaur-sports-wood-3",
      "gaur-sports-wood-4"
    ],
    "blurb": "Gaur Sportswood is a ready to move residential apartment project in Sector 79, Noida, with 3 bhk configurations.",
    "price": 237.0,
    "priceMax": 319.0,
    "bhk": "3 BHK",
    "possession": "2022",
    "rera": "UPRERAPRJ3528",
    "status": "Ready To Move",
    "units": 819,
    "towers": 11,
    "floors": 27,
    "acres": 9.88,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Park",
      "Day Care",
      "Banquet Hall",
      "Gazebo",
      "Amphitheatre",
      "Jogging Track",
      "Badminton Court",
      "Squash Court",
      "Basketball Court",
      "Skating Rink",
      "Yoga Area",
      "Aerobics Centre",
      "Cricket Pitch",
      "Volleyball Court",
      "Lawn Tennis Court",
      "Restaurant",
      "Sun Deck",
      "Party Lawn",
      "Indoor Games",
      "Chess",
      "Billiards",
      "Table Tennis",
      "Jacuzzi",
      "Sauna",
      "Steam Room",
      "Fountain",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "Manthan School",
        "km": 2.5
      },
      {
        "kind": "METRO",
        "name": "Sector 101 Metro Station",
        "km": 3.2
      },
      {
        "kind": "MALL",
        "name": "Noida Spectrum Mall",
        "km": 3.7
      },
      {
        "kind": "HOTEL",
        "name": "Regenta Central Hotel",
        "km": 5.1
      },
      {
        "kind": "HOSPITAL",
        "name": "Yatharth Super Specialty Hospital",
        "km": 7.3
      },
      {
        "kind": "GOLF COURSE",
        "name": "Golf Course Noida",
        "km": 9
      },
      {
        "kind": "COLLEGE",
        "name": "Amity University",
        "km": 14
      },
      {
        "kind": "AIRPORT",
        "name": "Indira Gandhi International Airport",
        "km": 34.6
      }
    ],
    "developerAbout": "Gaurs Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "ajnara-ambrosia",
    mapLat: 28.5826895, mapLng: 77.407419,
    "name": "Ajnara Ambrosia",
    "builder": "Ajnara Group",
    "city": "Noida",
    "locality": "Sector 118",
    "type": "Apartment",
    "featured": true,
    "photos": [
      "ajnara-ambrosia-1",
      "ajnara-ambrosia-2",
      "ajnara-ambrosia-3",
      "ajnara-ambrosia-4"
    ],
    "blurb": "Ajnara Ambrosia is a ready to move residential apartment project in Sector 118, Noida, with 2 bhk, 3 bhk configurations.",
    "price": 44.79,
    "priceMax": 112.00000000000001,
    "bhk": "2 BHK, 3 BHK",
    "possession": "2022",
    "rera": "UPRERAPRJ5814",
    "status": "Ready To Move",
    "units": 2032,
    "towers": 14,
    "floors": 32,
    "acres": 18.0,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Golf Course",
      "Kid's Play Area",
      "Terrace Garden",
      "Park",
      "Banquet Hall",
      "Gazebo",
      "Amphitheatre",
      "Jogging Track",
      "Badminton Court",
      "Basketball Court",
      "Yoga Area",
      "Indoor Games",
      "Pool Table",
      "Spa",
      "Sauna",
      "Steam Room",
      "Fountain",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "Global Indian International School",
        "km": 5.1
      },
      {
        "kind": "METRO",
        "name": "Sector 51 Metro Station",
        "km": 5.7
      },
      {
        "kind": "HOSPITAL",
        "name": "Life Care Hospital",
        "km": 6.2
      },
      {
        "kind": "MALL",
        "name": "Gaur City Mall",
        "km": 7.6
      },
      {
        "kind": "HOTEL",
        "name": "Radisson Blu",
        "km": 9.6
      },
      {
        "kind": "GOLF COURSE",
        "name": "Golf Course Noida",
        "km": 9.7
      },
      {
        "kind": "AIRPORT",
        "name": "Indira Gandhi Airport",
        "km": 37.4
      }
    ],
    "developerAbout": "Ajnara Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "nimbus-express-park-view-2",
    mapLat: 28.4310716, mapLng: 77.5024607,
    "name": "Express Park View 2",
    "builder": "Nimbus Projects",
    "city": "Greater Noida West",
    "locality": "Techzone 4",
    "type": "Apartment",
    "featured": true,
    "photos": [
      "nimbus-express-park-view-2-1",
      "nimbus-express-park-view-2-2",
      "nimbus-express-park-view-2-3",
      "nimbus-express-park-view-2-4"
    ],
    "blurb": "Express Park View 2 is a ready to move residential apartment project in Techzone 4, Greater Noida West, with 2 bhk, 3 bhk, 4 bhk configurations.",
    "price": 88.4,
    "priceMax": 175.0,
    "bhk": "2 BHK, 3 BHK, 4 BHK",
    "possession": "2024",
    "rera": "UPRERAPRJ555694",
    "status": "Ready To Move",
    "units": 1320,
    "towers": 10,
    "floors": 22,
    "acres": 12.97,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Park",
      "Gazebo",
      "Amphitheatre",
      "Jogging track",
      "Badminton Court",
      "Basketball Court",
      "Skating Rink",
      "Yoga Area",
      "Lawn Tennis Court",
      "Sun Deck",
      "Party Lawn",
      "Table Tennis",
      "Sauna",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "COLLEGE",
        "name": "Gautam Buddha University",
        "km": 2.6
      },
      {
        "kind": "SCHOOL",
        "name": "Greater Valley School",
        "km": 3.1
      },
      {
        "kind": "MALL",
        "name": "MSX Mall",
        "km": 5.2
      },
      {
        "kind": "METRO",
        "name": "Sector 148 Metro Station",
        "km": 5.4
      },
      {
        "kind": "HOSPITAL",
        "name": "Kailash Hospital",
        "km": 6.8
      },
      {
        "kind": "HOTEL",
        "name": "Radisson Blu",
        "km": 4.2
      }
    ],
    "developerAbout": "Nimbus Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "ajnara-le-garden",
    mapLat: 28.6072318, mapLng: 77.4553316,
    "name": "Ajnara Le Garden",
    "builder": "Ajnara Group",
    "city": "Greater Noida West",
    "locality": "Sector 16",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "ajnara-le-garden-1",
      "ajnara-le-garden-2",
      "ajnara-le-garden-3",
      "ajnara-le-garden-4"
    ],
    "blurb": "Ajnara Le Garden is a ready to move residential apartment project in Sector 16, Greater Noida West, with 2 bhk, 3 bhk, 4 bhk configurations.",
    "price": 37.39,
    "priceMax": 136.0,
    "bhk": "2 BHK, 3 BHK, 4 BHK",
    "possession": "2018",
    "rera": "UPRERAPRJ3852",
    "status": "Ready To Move",
    "units": 2000,
    "towers": 24,
    "floors": 26,
    "acres": 18.0,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Park",
      "Banquet Hall",
      "Gazebo",
      "Amphitheatre",
      "Jogging Track",
      "Badminton Court",
      "Squash Court",
      "Basketball Court",
      "Skating Rink",
      "Yoga Area",
      "ATM",
      "Cricket Pitch",
      "Lawn Tennis Court",
      "Library",
      "Sun Deck",
      "Billiards",
      "Table Tennis",
      "Jacuzzi",
      "Sauna",
      "Flower Garden",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "Aryan International School",
        "km": 2.6
      },
      {
        "kind": "MALL",
        "name": "Gaur City Mall",
        "km": 3.3
      },
      {
        "kind": "HOTEL",
        "name": "The Gaurs Sarovar",
        "km": 4.3
      },
      {
        "kind": "COLLEGE",
        "name": "ABES College of Engineering",
        "km": 4.7
      },
      {
        "kind": "HOSPITAL",
        "name": "Yatharth Super Specialty Hospital",
        "km": 4.9
      },
      {
        "kind": "METRO",
        "name": "Sector 52 Metro Station",
        "km": 9.6
      },
      {
        "kind": "AIRPORT",
        "name": "Indira Gandhi International Airport",
        "km": 39.3
      }
    ],
    "developerAbout": "Ajnara Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "arihant-ambar",
    mapLat: 28.5560419, mapLng: 77.4430359,
    "name": "Arihant Ambar",
    "builder": "Arihant Group",
    "city": "Greater Noida West",
    "locality": "Techzone 4",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "arihant-ambar-1",
      "arihant-ambar-2",
      "arihant-ambar-3",
      "arihant-ambar-4"
    ],
    "blurb": "Arihant Ambar is a ready to move residential apartment project in Techzone 4, Greater Noida West, with 3 bhk, 2 bhk configurations.",
    "price": 69.96,
    "priceMax": 128.0,
    "bhk": "3 BHK, 2 BHK",
    "possession": "2019",
    "rera": "UPRERAPRJ4569",
    "status": "Ready To Move",
    "units": 630,
    "towers": 4,
    "floors": 20,
    "acres": 3.46,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Park",
      "Amphitheatre",
      "Jogging Track",
      "Badminton Court",
      "Basketball Court",
      "Skating Rink",
      "Yoga Area",
      "Cricket Pitch",
      "Sun Deck",
      "Party Lawn",
      "Indoor Games",
      "Table Tennis",
      "Jacuzzi",
      "Steam Room",
      "Fountain",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "KC International School",
        "km": 0.9
      },
      {
        "kind": "HOSPITAL",
        "name": "Yatharth Super Specialty Hospital",
        "km": 4.4
      },
      {
        "kind": "METRO",
        "name": "Sector 101 Metro Station",
        "km": 8.5
      },
      {
        "kind": "MALL",
        "name": "Gaur City Mall",
        "km": 9.2
      },
      {
        "kind": "HOTEL",
        "name": "The Gaurs Sarovar",
        "km": 10
      },
      {
        "kind": "COLLEGE",
        "name": "ABES Engineering College",
        "km": 13.7
      }
    ],
    "developerAbout": "Arihant Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "panchsheel-greens",
    mapLat: 28.6094736, mapLng: 77.4450708,
    "name": "Panchsheel Greens",
    "builder": "Panchsheel Group Builders",
    "city": "Greater Noida West",
    "locality": "Sector 16",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "panchsheel-greens-1",
      "panchsheel-greens-2",
      "panchsheel-greens-3",
      "panchsheel-greens-4"
    ],
    "blurb": "Panchsheel Greens is a ready to move residential apartment project in Sector 16, Greater Noida West, with 2 bhk, 3 bhk, 4 bhk configurations.",
    "price": 94.6,
    "priceMax": 206.0,
    "bhk": "2 BHK, 3 BHK, 4 BHK",
    "possession": "2026",
    "rera": "Applied",
    "status": "Ready To Move",
    "units": 1514,
    "towers": 15,
    "floors": 19,
    "acres": 13.0,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Day Care",
      "Park",
      "Banquet Hall",
      "Jogging Track",
      "Badminton Court",
      "Basketball Court",
      "Party Lawn",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "The Wisdom Tree School",
        "km": 1.6
      },
      {
        "kind": "COLLEGE",
        "name": "Metro University",
        "km": 4.9
      },
      {
        "kind": "HOSPITAL",
        "name": "Numed Super SpecialtyHospital",
        "km": 5.2
      },
      {
        "kind": "MALL",
        "name": "Gaur City Centre Mall",
        "km": 5.4
      },
      {
        "kind": "METRO",
        "name": "Sector 52 Metro Station",
        "km": 11.7
      },
      {
        "kind": "GOLF COURSE",
        "name": "Golf Course Noida",
        "km": 14.7
      }
    ],
    "developerAbout": "Panchsheel Group Builders is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "gaur-aspire-centurian-park",
    mapLat: 28.5940413, mapLng: 77.440612,
    "name": "Gaur Aspire Centurian Park",
    "builder": "Gaurs Group",
    "city": "Greater Noida West",
    "locality": "Techzone 4",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "gaur-aspire-centurian-park-1",
      "gaur-aspire-centurian-park-2",
      "gaur-aspire-centurian-park-3",
      "gaur-aspire-centurian-park-4"
    ],
    "blurb": "Gaur Aspire Centurian Park is a new launch residential apartment project in Techzone 4, Greater Noida West, with 3 bhk, 4 bhk configurations.",
    "price": 357.0,
    "bhk": "3 BHK, 4 BHK",
    "possession": "2026",
    "rera": "UPRERAPRJ11256",
    "status": "New Launch",
    "units": 1000,
    "towers": 10,
    "floors": 32,
    "acres": 12.0,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Landscape Garden",
      "Gazebo",
      "Jogging Track",
      "Badminton Court",
      "Basketball Court",
      "Skating Rink",
      "Yoga Area",
      "Cricket Pitch",
      "Volleyball Court",
      "Lawn Tennis Court",
      "Library",
      "Pet Park",
      "Billiards",
      "Table Tennis",
      "Jacuzzi",
      "Fountain",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "Ramagya School",
        "km": 9.3
      },
      {
        "kind": "HOTEL",
        "name": "Crowne Plaza",
        "km": 16
      },
      {
        "kind": "MALL",
        "name": "Gaur City Mall",
        "km": 3.4
      },
      {
        "kind": "COLLEGE",
        "name": "Sharda Univerisity",
        "km": 23
      },
      {
        "kind": "GOLF COURSE",
        "name": "Golf Course Noida",
        "km": 13
      },
      {
        "kind": "AIRPORT",
        "name": "Indira Gandhi Airport",
        "km": 40
      }
    ],
    "developerAbout": "Gaurs Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "eldeco-7-peaks-residences",
    mapLat: 28.4557917, mapLng: 77.5627213,
    "name": "Eldeco 7 Peaks Residences",
    "builder": "Eldeco Group",
    "city": "Greater Noida",
    "locality": "Sector 10",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "eldeco-7-peaks-residences-1",
      "eldeco-7-peaks-residences-2",
      "eldeco-7-peaks-residences-3",
      "eldeco-7-peaks-residences-4"
    ],
    "blurb": "Eldeco 7 Peaks Residences is a new launch residential apartment project in Sector 10, Greater Noida, with 3 bhk, 4 bhk configurations.",
    "price": 240.0,
    "priceMax": 351.0,
    "bhk": "3 BHK, 4 BHK",
    "possession": "2030",
    "rera": "UPRERAPRJ106523/01/2026",
    "status": "New Launch",
    "units": 820,
    "towers": 7,
    "floors": 30,
    "acres": 7.5,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Badminton Court",
      "Pickleball Court",
      "Mini Theater",
      "Banquet Hall",
      "Spa",
      "Yoga Area",
      "Restaurant",
      "Party Lounge",
      "Library",
      "Day Care",
      "Kid's Play Area",
      "Music Room",
      "Dance Room",
      "Arts and Craft Room",
      "Jogging Track",
      "Cycling Track"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "Harvard Learning School",
        "km": 4.3
      },
      {
        "kind": "HOSPITAL",
        "name": "Fortis Hospital",
        "km": 4.9
      },
      {
        "kind": "MALL",
        "name": "The Grand Venice Mall",
        "km": 6.4
      }
    ],
    "developerAbout": "Eldeco Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "renox-thrive",
    mapLat: 28.5726772, mapLng: 77.4760778,
    "name": "Renox Thrive",
    "builder": "Renox Group",
    "city": "Greater Noida",
    "locality": "Sector 10",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "renox-thrive-1",
      "renox-thrive-2",
      "renox-thrive-3",
      "renox-thrive-4"
    ],
    "blurb": "Renox Thrive is a under construction residential apartment project in Sector 10, Greater Noida, with 4 bhk, 3 bhk configurations.",
    "price": 142.0,
    "priceMax": 238.0,
    "bhk": "4 BHK, 3 BHK",
    "possession": "2029",
    "rera": "UPRERAPRJ742692/09/2024",
    "status": "Under Construction",
    "units": 350,
    "towers": 4,
    "floors": 25,
    "acres": 3.03,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Amphitheatre",
      "Jogging Track",
      "Basketball Court",
      "Pool Table"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "GD Goenka School",
        "km": 2
      },
      {
        "kind": "HOSPITAL",
        "name": "Yatharth Hospital Noida Extension",
        "km": 6.5
      },
      {
        "kind": "COLLEGE",
        "name": "JIMS College Noida Extension",
        "km": 6.5
      },
      {
        "kind": "MALL",
        "name": "Gaur City Mall",
        "km": 7.5
      },
      {
        "kind": "HOTEL",
        "name": "Crowne Plaza Hotel",
        "km": 10.9
      },
      {
        "kind": "GOLF COURSE",
        "name": "Golf Course Greater Noida",
        "km": 11.6
      }
    ],
    "developerAbout": "Renox Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "irish-platinum",
    mapLat: 28.5730539, mapLng: 77.4822629,
    "name": "Irish Platinum",
    "builder": "Irish Developers",
    "city": "Greater Noida",
    "locality": "Knowledge Park 5",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "irish-platinum-1",
      "irish-platinum-2",
      "irish-platinum-3"
    ],
    "blurb": "Irish Platinum is a under construction residential apartment project in Knowledge Park 5, Greater Noida, with 3 bhk, 4 bhk configurations.",
    "price": 170.0,
    "priceMax": 312.0,
    "bhk": "3 BHK, 4 BHK",
    "possession": "2029",
    "rera": "UPRERAPRJ503189/03/2024",
    "status": "Under Construction",
    "units": 566,
    "towers": 4,
    "floors": 30,
    "acres": 4.65,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Amphitheatre",
      "Jogging Track",
      "Badminton Court",
      "Squash Court",
      "Basketball Court",
      "Skating Rink",
      "Yoga Area",
      "Cricket Pitch",
      "Party Lawn",
      "Fountain",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "GD Goenka International School",
        "km": 3.7
      },
      {
        "kind": "HOSPITAL",
        "name": "Arogya Hospital",
        "km": 3.6
      },
      {
        "kind": "MALL",
        "name": "Gaur City Mall",
        "km": 8.3
      },
      {
        "kind": "HOTEL",
        "name": "The Gaur Sarovar Hotel",
        "km": 9.3
      },
      {
        "kind": "COLLEGE",
        "name": "JIMS College Noida Extension",
        "km": 7.3
      },
      {
        "kind": "GOLF COURSE",
        "name": "Golf Course Crossing Republic",
        "km": 10.3
      }
    ],
    "developerAbout": "Irish Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "apex-quebec",
    mapLat: 28.6466185, mapLng: 77.4017255,
    "name": "Apex Quebec",
    "builder": "Apex Group",
    "city": "Ghaziabad",
    "locality": "NH 24",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "apex-quebec-1",
      "apex-quebec-2",
      "apex-quebec-3"
    ],
    "blurb": "Apex Quebec is a under construction residential apartment project in NH 24, Ghaziabad, with 2 bhk, 3 bhk, 4 bhk configurations.",
    "price": 104.0,
    "priceMax": 305.0,
    "bhk": "2 BHK, 3 BHK, 4 BHK",
    "possession": "2026",
    "rera": "UPRERAPRJ239050",
    "status": "Under Construction",
    "units": 701,
    "towers": 5,
    "floors": 33,
    "acres": 4.88,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Landscape Garden",
      "Jogging Track",
      "Basketball Court",
      "Lawn Tennis Court",
      "Indoor Games",
      "Car Parking",
      "Community Hall"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "The Paradise School",
        "km": 2.7
      },
      {
        "kind": "HOSPITAL",
        "name": "Astha Hospital",
        "km": 3.2
      },
      {
        "kind": "COLLEGE",
        "name": "MMH College",
        "km": 5.8
      },
      {
        "kind": "METRO",
        "name": "Noida Electronic City",
        "km": 6.9
      },
      {
        "kind": "MALL",
        "name": "Shipra Mall Indrapuram",
        "km": 8.2
      }
    ],
    "developerAbout": "Apex Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "ramprastha-attalika",
    mapLat: 28.6495742, mapLng: 77.3447404,
    "name": "Ramprastha Attalika",
    "builder": "Ramprastha Group",
    "city": "Ghaziabad",
    "locality": "NH 24",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "ramprastha-attalika-1",
      "ramprastha-attalika-2",
      "ramprastha-attalika-3"
    ],
    "blurb": "Ramprastha Attalika is a under construction residential apartment project in NH 24, Ghaziabad, with 3 bhk, 4 bhk configurations.",
    "price": 366.0,
    "bhk": "3 BHK, 4 BHK",
    "possession": "2026",
    "rera": "UPRERAPRJ149247",
    "status": "Under Construction",
    "units": 137,
    "towers": 4,
    "floors": 29,
    "acres": 4.05,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Amphitheatre",
      "Jogging Track",
      "Badminton Court",
      "Yoga Area"
    ],
    "nearby": [
      {
        "kind": "METRO",
        "name": "Vaishali Metro Station",
        "km": 0.8
      },
      {
        "kind": "MALL",
        "name": "Ansal Plaza mall",
        "km": 1.9
      },
      {
        "kind": "SCHOOL",
        "name": "Indrapuram Public School",
        "km": 1.7
      },
      {
        "kind": "COLLEGE",
        "name": "Lovely Professional University",
        "km": 1
      },
      {
        "kind": "HOTEL",
        "name": "Radisson Blu Hotel",
        "km": 3.2
      },
      {
        "kind": "METRO",
        "name": "Sahibabad Rapid Metro Station",
        "km": 3.8
      },
      {
        "kind": "AIRPORT",
        "name": "Hindon Airport",
        "km": 10.2
      }
    ],
    "developerAbout": "Ramprastha Real Estate is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "ats-advantage",
    mapLat: 28.6392157, mapLng: 77.3650642,
    "name": "ATS Advantage",
    "builder": "ATS Infrastructure Ltd.",
    "city": "Ghaziabad",
    "locality": "NH 24",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "ats-advantage-1",
      "ats-advantage-2"
    ],
    "blurb": "ATS Advantage is a ready to move residential apartment project in NH 24, Ghaziabad, with 2 bhk, 3 bhk, 4 bhk configurations.",
    "price": 175.0,
    "priceMax": 550.0,
    "bhk": "2 BHK, 3 BHK, 4 BHK",
    "possession": "2025",
    "rera": "Applied",
    "status": "Ready To Move",
    "units": 1554,
    "towers": 23,
    "floors": 24,
    "acres": 24.0,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club house",
      "Landscape Garden",
      "Gazebo",
      "Amphitheatre",
      "Jogging Track",
      "Badminton Court",
      "Squash Court",
      "Basketball Court",
      "Skating Rink",
      "Cricket Pitch",
      "Volleyball Court",
      "Lawn Tennis Court",
      "Sun Deck",
      "Indoor Games",
      "Billiards",
      "Fountain",
      "Car Parking",
      "Kid's Play Area"
    ],
    "nearby": [
      {
        "kind": "MALL",
        "name": "Indrapuram Habitat Centre",
        "km": 0.7
      },
      {
        "kind": "SCHOOL",
        "name": "Presidium School Indrapuram",
        "km": 1.5
      },
      {
        "kind": "MALL",
        "name": "Shipra Mall",
        "km": 1.9
      },
      {
        "kind": "HOSPITAL",
        "name": "Shanti Gopal Hospital",
        "km": 2.2
      },
      {
        "kind": "COLLEGE",
        "name": "IMS Law College",
        "km": 2.7
      },
      {
        "kind": "METRO",
        "name": "Noida Electronic City Metro Station",
        "km": 3.1
      },
      {
        "kind": "HOTEL",
        "name": "Golden Tulip",
        "km": 5.5
      }
    ],
    "developerAbout": "ATS Infrastructure Ltd. is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "ace-verde",
    mapLat: 28.3344605, mapLng: 77.5458355,
    "name": "Ace Verde",
    "builder": "Ace Group",
    "city": "Yamuna Expressway",
    "locality": "Sector 22D",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "ace-verde-1",
      "ace-verde-2",
      "ace-verde-3",
      "ace-verde-4"
    ],
    "blurb": "Ace Verde is a under construction residential apartment project in Sector 22D, Yamuna Expressway, with 1 bhk, 2 bhk, 3 bhk configurations.",
    "price": 85.89,
    "priceMax": 335.0,
    "bhk": "1 BHK, 2 BHK, 3 BHK",
    "possession": "2029",
    "rera": "UPRERAPRJ913692/03/2025",
    "status": "Under Construction",
    "units": 1287,
    "towers": 7,
    "floors": 25,
    "acres": 7.97,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Day Care",
      "Kid's Play Area",
      "Banquet Hall",
      "Amphitheatre",
      "Pilates Studios",
      "Badminton Court",
      "Basketball Court",
      "Skating Rink",
      "Yoga Area",
      "Aerobics Centre",
      "Cricket Pitch",
      "Restaurant",
      "Library",
      "Card Room",
      "Pool Table",
      "Table Tennis",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "STADIUM",
        "name": "Jaypee Sports City Cricket Stadium",
        "km": 2.3
      },
      {
        "kind": "COLLEGE",
        "name": "Galgotia University",
        "km": 4.8
      },
      {
        "kind": "SCHOOL",
        "name": "Gaur International School",
        "km": 5.4
      },
      {
        "kind": "HOSPITAL",
        "name": "Yatharth Super Specialty Hospital",
        "km": 14.6
      },
      {
        "kind": "HOTEL",
        "name": "Radisson Blu",
        "km": 15.1
      },
      {
        "kind": "MALL",
        "name": "The Grand Venice Mall",
        "km": 17.1
      },
      {
        "kind": "HOSPITAL",
        "name": "Kailash Hospital",
        "km": 18.1
      },
      {
        "kind": "METRO",
        "name": "Sector 148 Metro Station",
        "km": 20.5
      }
    ],
    "developerAbout": "Ace Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "ace-terra",
    mapLat: 28.2925132, mapLng: 77.5589173,
    "name": "Ace Terra",
    "builder": "Ace Group",
    "city": "Yamuna Expressway",
    "locality": "Sector 22D",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "ace-terra-1",
      "ace-terra-2",
      "ace-terra-3",
      "ace-terra-4"
    ],
    "blurb": "Ace Terra is a under construction residential apartment project in Sector 22D, Yamuna Expressway, with 3 bhk, 4 bhk configurations.",
    "price": 195.0,
    "priceMax": 333.0,
    "bhk": "3 BHK, 4 BHK",
    "possession": "2028",
    "rera": "UPRERAPRJ683816/04/2024",
    "status": "Under Construction",
    "units": 298,
    "towers": 12,
    "floors": 25,
    "acres": 10.98,
    "amenities": [
      "Swimming Pool",
      "Club House",
      "Kid's Play Area",
      "Park",
      "Banquet Hall",
      "Lawn Tennis Court",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "SCHOOL",
        "name": "Gaurs International School",
        "km": 3.6
      },
      {
        "kind": "HOSPITAL",
        "name": "Divya Multi Specialty Hospital",
        "km": 6.3
      },
      {
        "kind": "STADIUM",
        "name": "Tehra Cricket Stadium",
        "km": 7.9
      },
      {
        "kind": "COLLEGE",
        "name": "Noida International University",
        "km": 10.5
      },
      {
        "kind": "MALL",
        "name": "The Grand Venice Mall",
        "km": 22.3
      },
      {
        "kind": "METRO",
        "name": "Delta 1 Metro Station",
        "km": 24.7
      }
    ],
    "developerAbout": "Ace Group is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "horizon-belmond",
    mapLat: 30.6869014, mapLng: 76.6893032,
    "name": "Horizon Belmond",
    "builder": "Horizon Group Mohali",
    "city": "Mohali",
    "locality": "Sector 88",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "horizon-belmond-1",
      "horizon-belmond-2",
      "horizon-belmond-3"
    ],
    "blurb": "Horizon Belmond is a under construction residential apartment project in Sector 88, Mohali, with 4 bhk, 3 bhk configurations.",
    "price": 129.0,
    "priceMax": 272.0,
    "bhk": "4 BHK, 3 BHK",
    "possession": "2027",
    "rera": "PBRERA-SAS81-PR0813",
    "status": "Under Construction",
    "units": 340,
    "towers": 8,
    "floors": 30,
    "acres": 12.54,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Club House",
      "Kid's Play Area",
      "Park",
      "Banquet Hall",
      "Gazebo",
      "Amphitheatre",
      "Badminton Court",
      "Basketball Court",
      "Yoga Area",
      "Aerobic Centre",
      "Cricket Pitch",
      "Restaurant",
      "Cafeteria",
      "Library",
      "Pet Park",
      "Party Lawn",
      "Card Room",
      "Indoor Games",
      "Billiards",
      "Fountain",
      "Car Parking"
    ],
    "nearby": [
      {
        "kind": "HOSPITAL",
        "name": "Sohana Hospital, Mohali",
        "km": 0.85
      },
      {
        "kind": "SCHOOL",
        "name": "Shri Hemkunt Public School",
        "km": 2.6
      },
      {
        "kind": "COLLEGE",
        "name": "Chandigarh Group of Colleges",
        "km": 3.4
      },
      {
        "kind": "MALL",
        "name": "VR Punjab Mall",
        "km": 7.7
      }
    ],
    "developerAbout": "Horizon Group Mohali is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  },
  {
    "slug": "the-medallion-aurum",
    mapLat: 30.6751409, mapLng: 76.7289032,
    "name": "The Medallion Aurum",
    "builder": "The Medallion",
    "city": "Mohali",
    "locality": "Sector 67",
    "type": "Apartment",
    "featured": false,
    "photos": [
      "the-medallion-aurum-1",
      "the-medallion-aurum-2",
      "the-medallion-aurum-3"
    ],
    "blurb": "The Medallion Aurum is a under construction residential apartment project in Sector 67, Mohali, with 3 bhk, 4 bhk configurations.",
    "price": 325.0,
    "priceMax": 429.0,
    "bhk": "3 BHK, 4 BHK",
    "possession": "2026",
    "rera": "PBRERA-SAS81-PR0866",
    "status": "Under Construction",
    "units": 8208,
    "towers": 12,
    "floors": 19,
    "acres": 12.61,
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Clubhouse",
      "Spa and Sauna",
      "Indoor games area",
      "Terrace Lounge",
      "Cricket Pitch",
      "Lawn Tennis Court",
      "Basketball Court",
      "Volleyball Court",
      "Gaming Zone",
      "Art and Craft Studio"
    ],
    "nearby": [
      {
        "kind": "HOSPITAL",
        "name": "Fortis Hospital",
        "km": 3.4
      },
      {
        "kind": "SCHOOL",
        "name": "Manav Rachna School",
        "km": 4.9
      },
      {
        "kind": "COLLEGE",
        "name": "Amity University",
        "km": 5.9
      },
      {
        "kind": "MALL",
        "name": "Elante Mall",
        "km": 9.5
      },
      {
        "kind": "AIRPORT",
        "name": "Chandigarh International Airport",
        "km": 7.4
      }
    ],
    "developerAbout": "Turnstone Realty LLP is listed as the developer. Verify current approvals, RERA records, pricing and availability directly before purchase."
  }
];

export const fmtPrice = (l?: number) => (l == null ? "Price on request" : l >= 100 ? `₹ ${+(l / 100).toFixed(2)} Cr` : `₹ ${l} L`);
export const getListing = (slug: string) => LISTINGS.find((l) => l.slug === slug);
