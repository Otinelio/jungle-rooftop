export type MenuItem = {
  id: string;
  category: "Cocktails Signature" | "Cocktails Classiques" | "Softs & Jus" | "Bières & Vins" | "Food" | "Cigares & Hookah";
  name: string;
  description?: string;
  price: number;
  image?: string;
  available: boolean;
};

export const defaultMenu: MenuItem[] = [
  // Cocktails Signature
  { id: "s1", category: "Cocktails Signature", name: "Le Jungle Fever", description: "Rhum ambré, gingembre frais, citron vert, sirop passion", price: 5000, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80", available: true },
  { id: "s2", category: "Cocktails Signature", name: "Lomé Sunset", description: "Vodka, grenadine, jus d'orange, pétillant", price: 4500, image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80", available: true },
  { id: "s3", category: "Cocktails Signature", name: "Tiger's Blood", description: "Tequila, melon, fraise, citron", price: 5500, image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&q=80", available: true },
  { id: "s4", category: "Cocktails Signature", name: "Maison Mayaki Mule", description: "Vodka, bière gingembre, citron vert, menthe", price: 4500, image: "https://images.unsplash.com/photo-1587223962930-cb7f31384c19?w=800&q=80", available: true },
  { id: "s5", category: "Cocktails Signature", name: "Green Canopy", description: "Gin, concombre, basilic, tonic", price: 5000, image: "https://images.unsplash.com/photo-1609951651556-5334e2706168?w=800&q=80", available: true },
  { id: "s6", category: "Cocktails Signature", name: "Night Safari", description: "Whisky, miel, thé noir froid, orange", price: 5500, image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80", available: true },
  // Classiques
  { id: "c1", category: "Cocktails Classiques", name: "Mojito", price: 4000, available: true },
  { id: "c2", category: "Cocktails Classiques", name: "Caïpirinha", price: 4000, available: true },
  { id: "c3", category: "Cocktails Classiques", name: "Piña Colada", price: 4500, available: true },
  { id: "c4", category: "Cocktails Classiques", name: "Margarita", price: 4000, available: true },
  { id: "c5", category: "Cocktails Classiques", name: "Spritz", price: 3500, available: true },
  { id: "c6", category: "Cocktails Classiques", name: "Sex on the Beach", price: 4000, available: true },
  // Softs
  { id: "j1", category: "Softs & Jus", name: "Jus de gingembre maison", price: 1500, available: true },
  { id: "j2", category: "Softs & Jus", name: "Jus de tamarin", price: 1500, available: true },
  { id: "j3", category: "Softs & Jus", name: "Limonade maison", price: 1500, available: true },
  { id: "j4", category: "Softs & Jus", name: "Sodas (Coca, Fanta, Sprite)", price: 1000, available: true },
  { id: "j5", category: "Softs & Jus", name: "Eau minérale", price: 500, available: true },
  // Bières & Vins
  { id: "b1", category: "Bières & Vins", name: "Pression locale (Flag, Eku)", price: 1500, available: true },
  { id: "b2", category: "Bières & Vins", name: "Bière importée", price: 2500, available: true },
  { id: "b3", category: "Bières & Vins", name: "Verre de vin (rouge / blanc / rosé)", price: 3500, available: true },
  // Food
  { id: "f1", category: "Food", name: "Brochettes de bœuf marinées", description: "Servi avec sauce maison", price: 4500, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&q=80", available: true },
  { id: "f2", category: "Food", name: "Ailes de poulet sauce piquante", price: 3500, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&q=80", available: true },
  { id: "f3", category: "Food", name: "Plateau de fromages & charcuterie", price: 8000, image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?w=800&q=80", available: true },
  { id: "f4", category: "Food", name: "Nachos & guacamole", price: 3000, image: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=800&q=80", available: true },
  { id: "f5", category: "Food", name: "Salade César au poulet grillé", price: 5000, available: true },
  { id: "f6", category: "Food", name: "Mini-burgers (x3)", price: 5500, available: true },
  { id: "f7", category: "Food", name: "Planche à partager (pour 2)", price: 12000, image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&q=80", available: true },
  // Cigares
  { id: "h1", category: "Cigares & Hookah", name: "Hookah / Narguilé (saveur au choix)", price: 8000, image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800&q=80", available: true },
  { id: "h2", category: "Cigares & Hookah", name: "Accompagnement cigare (verre de whisky)", price: 7500, available: true },
];
