// REAL: projects, developers, cities and photographs (Wikimedia Commons, credited in the footer).
// PLACEHOLDER: SITE contact details, descriptions and amenity lists. Verify before launch.
// Prices are deliberately not shown ("Price on request"). Add `price` (lakh rupees) to a listing and it appears everywhere.

export const SITE = {
  name: "Investgro",
  email: "hello@investgro.example",
  phone: "+91 00000 00000",
  whatsapp: "910000000000",
  address: "Your office address, City, State, PIN",
  hours: "Monday to Saturday, 10:00 to 19:00",
};

export type PhotoKey = keyof typeof PH;
type Photo = { w: number; h: number; alt: string; by: string; lic: string; page: string };
export const PH = {
  worli: { w: 1920, h: 1236, alt: "Bandra-Worli Sea Link and the Mumbai skyline at sunset", by: "Woodysworldtv", lic: "CC BY 2.0", page: "Worli_skyline_with_BSWL.jpg" },
  gurgaon: { w: 1920, h: 1200, alt: "Gurugram skyline and expressway interchange at night", by: "Unknown23322", lic: "CC BY-SA 4.0", page: "Gurgaon-night-skyline.jpg" },
  kokapet: { w: 1920, h: 863, alt: "Kokapet and Hyderabad’s towers at dusk", by: "Mohammad Anees Qamar", lic: "CC BY 4.0", page: "Moonlit_View_of_Kokapet%27s_Skyline_and_Roads.jpg" },
  "powai-night": { w: 1920, h: 944, alt: "Hiranandani Gardens, Powai, lit across the lake at night", by: "AKS.9955", lic: "CC BY-SA 4.0", page: "Hiranandani_Gardens,_Powai_skyline.JPG" },
  "powai-day": { w: 1920, h: 1353, alt: "Hiranandani Gardens towers at Powai", by: "Sneha G Gupta", lic: "CC BY-SA 4.0", page: "Hiranandani_gardens_at_Powai_Mumbai.jpg" },
  "lodha-park": { w: 1920, h: 2560, alt: "The Lodha Park towers, Mumbai", by: "Creater903a", lic: "CC0", page: "The_Lodha_Park_cluster.jpg" },
  "world-towers": { w: 1920, h: 2560, alt: "The World Towers, Lower Parel, Mumbai", by: "Creater903a", lic: "CC0", page: "The_World_towers.jpg" },
  "mumbai-aerial": { w: 1920, h: 2559, alt: "Aerial view of the Mumbai Central skyline", by: "Sawarijoshi", lic: "CC BY 4.0", page: "Aerial_view_of_Mumbai_Central_skyline.jpg" },
  "sobha-iris": { w: 1600, h: 1043, alt: "Sobha Iris apartments, Outer Ring Road, Bengaluru", by: "Amol.Gaitonde", lic: "CC BY-SA 3.0", page: "Sobha_Iris_Apartments_Outer_Ring_Road_Bangalore_11-22-2008_2-49-46_PM.JPG" },
  "falcon-1": { w: 1920, h: 2880, alt: "Prestige Falcon City, Bengaluru", by: "Manoharhd", lic: "CC BY-SA 4.0", page: "Prestige_Falcon_City_Bangalore.jpg" },
  "falcon-2": { w: 1920, h: 2880, alt: "Prestige Falcon City tower 2, Bengaluru", by: "Manoharhd", lic: "CC BY-SA 4.0", page: "Prestige_Falcon_City_T2_Bengaluru.jpg" },
  lakeside: { w: 1920, h: 2881, alt: "Prestige Lakeside Habitat tower, Bengaluru", by: "Manoharhd", lic: "CC BY-SA 4.0", page: "Prestige_Lakeside_Habitat_tower_12.jpg" },
  exotica: { w: 1920, h: 2881, alt: "Brigade Exotica, Bengaluru", by: "Manoharhd", lic: "CC BY-SA 4.0", page: "Brigade_Exotica,_Bangalore.jpg" },
  "pashmina-1": { w: 1465, h: 2198, alt: "Pashmina Waterfront, Bengaluru", by: "Manoharhd", lic: "CC BY-SA 4.0", page: "Pashmina_Waterfront_Bangalore.jpg" },
  "pashmina-2": { w: 1831, h: 2746, alt: "Pashmina Waterfront towers, Bengaluru", by: "Manoharhd", lic: "CC BY-SA 4.0", page: "Pashmina_Waterfront_Bengaluru.jpg" },
  "marina-1": { w: 1920, h: 2560, alt: "Cybercity Marina Skies tower 1, Hyderabad", by: "Sawarijoshi", lic: "CC BY 4.0", page: "Cybercity_Marina_Skies_Tower_1_Hyderabad.jpg" },
  "marina-2": { w: 1920, h: 2486, alt: "Cybercity Marina Skies tower 2, Hyderabad", by: "Sawarijoshi", lic: "CC BY 4.0", page: "Cybercity_Marina_Skies_Tower_2_Hyderabad.jpg" },
  "marina-night": { w: 1920, h: 1280, alt: "Marina Skies, Hyderabad, lit at night", by: "iMahesh", lic: "CC BY-SA 4.0", page: "Diwali_celebrations_near_Marina_Skies,_Hyderabad.jpg" },
  "amanora-high": { w: 1920, h: 2560, alt: "High-rises at Amanora Park Town, Pune", by: "Albert_Deccan", lic: "CC BY-SA 3.0", page: "High_rises_at_Amanora_Town_.jpg" },
  "amanora-gold": { w: 1920, h: 2560, alt: "Amanora Gold Tower, Pune", by: "Albert_Deccan", lic: "CC BY-SA 3.0", page: "Amanora_Gold_Tower.jpg" },
  "amanora-center": { w: 1920, h: 1440, alt: "Town Centre dome at Amanora Park Town, Pune", by: "Abhinavgarule", lic: "CC BY-SA 4.0", page: "Amanora_Town_Park_Ciry_Center.jpg" },
  chennai: { w: 1920, h: 1117, alt: "Chennai skyline", by: "Vineeshkoomully", lic: "CC BY-SA 3.0", page: "Chennai_skyline.JPG" },
  "living-room": { w: 1920, h: 1281, alt: "A modern apartment living room with a balcony view", by: "Shixart1985", lic: "CC BY 2.0", page: "Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg" },
} satisfies Record<string, Photo>;
import blurs from "./blur.json";
export const pic = (k: PhotoKey) => ({ ...PH[k], src: `/images/${k}.jpg`, blur: (blurs as Record<string, string>)[k] });

export const CITIES = [
  { name: "Mumbai", photo: "worli", note: "Island city, Powai and the suburbs" },
  { name: "Bengaluru", photo: "falcon-1", note: "Outer Ring Road, Whitefield, South" },
  { name: "Hyderabad", photo: "kokapet", note: "Hi-Tec City and the western corridor" },
  { name: "Pune", photo: "amanora-center", note: "Hadapsar, Kharadi and Hinjewadi" },
  { name: "Gurugram", photo: "gurgaon", note: "Golf Course Road and the Expressway" },
  { name: "Chennai", photo: "chennai", note: "OMR and the IT corridor" },
] as const satisfies readonly { name: string; photo: PhotoKey; note: string }[];

export const BUILDERS = ["DLF", "Godrej Properties", "Lodha", "Prestige Group", "Sobha", "Brigade Group", "Mahindra Lifespaces", "Tata Realty", "Oberoi Realty", "Puravankara", "M3M", "Embassy Group", "Hiranandani", "Shapoorji Pallonji", "Sunteck", "Kolte-Patil", "Birla Estates", "Piramal Realty", "Runwal", "Ireo", "Pashmina Group", "Cybercity Builders", "City Corporation"];
export const TYPES = ["Apartment", "Township"] as const;

export type Listing = {
  slug: string; name: string; builder: string; city: string; locality: string;
  type: (typeof TYPES)[number]; featured: boolean; photos: PhotoKey[]; blurb: string;
  price?: number; amenities: string[];
  /** Optional project facts. Leave unset until verified; the page shows "On request" and hides empty sections. */
  priceMax?: number; bhk?: string; possession?: string; rera?: string; status?: string;
  units?: number; towers?: number; floors?: number; acres?: number;
  floorPlans?: { bhk: string; sqft: number; price?: number }[];
  nearby?: { kind: string; name: string; km: number }[];
  developerAbout?: string;
};
const AM = ["Clubhouse", "Swimming pool", "Fitness centre", "Landscaped gardens", "Children’s play area", "Jogging track", "Indoor games", "Multi-level parking", "24 hour security", "Power backup"];

export const LISTINGS: Listing[] = ([
  { slug: "lodha-park-mumbai", name: "Lodha Park", builder: "Lodha", city: "Mumbai", locality: "Lower Parel", type: "Apartment", featured: true, photos: ["lodha-park", "world-towers", "worli", "mumbai-aerial"], blurb: "A cluster of residential towers in the heart of Lower Parel, within reach of the island city’s business districts and the sea." },
  { slug: "world-towers-mumbai", name: "The World Towers", builder: "Lodha", city: "Mumbai", locality: "Lower Parel", type: "Apartment", featured: true, photos: ["world-towers", "lodha-park", "mumbai-aerial", "worli"], blurb: "Super-tall residential towers that define the Lower Parel skyline, with city and sea views from the upper floors." },
  { slug: "hiranandani-gardens-powai", name: "Hiranandani Gardens", builder: "Hiranandani", city: "Mumbai", locality: "Powai", type: "Township", featured: true, photos: ["powai-night", "powai-day", "worli", "mumbai-aerial"], blurb: "A planned township on the Powai lakefront, built around its own streets, retail and open space." },
  { slug: "prestige-falcon-city-bengaluru", name: "Prestige Falcon City", builder: "Prestige Group", city: "Bengaluru", locality: "Kanakapura Road", type: "Apartment", featured: true, photos: ["falcon-1", "falcon-2"], blurb: "A large gated community of high-rise towers on the southern edge of Bengaluru." },
  { slug: "marina-skies-hyderabad", name: "Cybercity Marina Skies", builder: "Cybercity Builders", city: "Hyderabad", locality: "Hi-Tec City", type: "Apartment", featured: false, photos: ["marina-1", "marina-2", "marina-night", "kokapet"], blurb: "High-rise residences beside Hi-Tec City, close to the offices and campuses of the western corridor." },
  { slug: "amanora-park-town-pune", name: "Amanora Park Town", builder: "City Corporation", city: "Pune", locality: "Hadapsar", type: "Township", featured: false, photos: ["amanora-high", "amanora-gold", "amanora-center"], blurb: "A self-contained township in Hadapsar with towers, a town centre and landscaped open ground." },
  { slug: "brigade-exotica-bengaluru", name: "Brigade Exotica", builder: "Brigade Group", city: "Bengaluru", locality: "East Bengaluru", type: "Apartment", featured: false, photos: ["exotica"], blurb: "A landmark tower community on the eastern side of Bengaluru." },
  { slug: "pashmina-waterfront-bengaluru", name: "Pashmina Waterfront", builder: "Pashmina Group", city: "Bengaluru", locality: "East Bengaluru", type: "Apartment", featured: false, photos: ["pashmina-2", "pashmina-1"], blurb: "A cluster of high-rise towers on Bengaluru’s eastern fringe." },
  { slug: "prestige-lakeside-habitat-bengaluru", name: "Prestige Lakeside Habitat", builder: "Prestige Group", city: "Bengaluru", locality: "Varthur Road", type: "Apartment", featured: false, photos: ["lakeside"], blurb: "A lakeside residential development of high-rise towers off Varthur Road." },
  { slug: "sobha-iris-bengaluru", name: "Sobha Iris", builder: "Sobha", city: "Bengaluru", locality: "Outer Ring Road", type: "Apartment", featured: false, photos: ["sobha-iris"], blurb: "Apartments on the Outer Ring Road, close to the city’s major tech parks." },
] as Omit<Listing, "amenities">[]).map((l) => ({ ...l, amenities: AM }));

export const fmtPrice = (l?: number) => (l == null ? "Price on request" : l >= 100 ? `₹ ${+(l / 100).toFixed(2)} Cr` : `₹ ${l} L`);
export const getListing = (slug: string) => LISTINGS.find((l) => l.slug === slug);
