import { imageFor } from "@/lib/site";

export type Product = {
  name: string;
  country: "Saudi Arabia" | "Sudan" | "UAE" | "Egypt" | "Turkey" | "Indonesia" | "Malaysia" | "Pakistan" | "Nigeria" | "Morocco" | "Bangladesh" | "Syria";
  supplier: string;
  category: string;
  type: string;
  supplierType: string;
  minimumOrder: string;
  image: string;
};

export const products: Product[] = [
  ["Premium Gum Arabic", "Sudan", "Nile Natural Exports", "Gum Arabic", "Raw Material", "Exporter", "5 MT", "photo-1501004318641-b39e6451bec6"],
  ["White Sesame Seeds", "Sudan", "Gezira Agro Trade", "Sesame", "Agriculture Products", "Cooperative", "20 MT", "photo-1509440159596-0249088772ff"],
  ["Long Staple Cotton", "Sudan", "Sudan Cotton Alliance", "Cotton", "Textiles", "Exporter", "10 MT", "photo-1598981457915-aea220950616"],
  ["Premium Saudi Dates", "Saudi Arabia", "Al Madinah Date Co.", "Dates", "Made in Saudi", "Manufacturer", "1 Pallet", "photo-1601493700631-2b16ec4b4716"],
  ["Livestock Export Lots", "Sudan", "Red Sea Livestock", "Livestock", "Live Animals", "Aggregator", "200 Head", "photo-1500595046743-cd271d694d30"],
  ["Halal Meat Cuts", "Saudi Arabia", "Gulf Food Industries", "Meat", "Food Products", "Processor", "2 MT", "photo-1607623814075-e51df1bdc82f"],
  ["Solar Pumping Kits", "Saudi Arabia", "Najd Solar Systems", "Solar Equipment", "Renewable Energy", "Distributor", "25 Units", "photo-1509391366360-2e959784a276"],
  ["Rebar & Cement Bundles", "Saudi Arabia", "Vision Build Supply", "Construction Materials", "Building Materials", "Manufacturer", "1 Truckload", "photo-1504917595217-d4dc5ebe6122"],
  ["Agricultural Machinery", "Saudi Arabia", "DesertTech Machinery", "Machinery", "Equipment", "Distributor", "1 Unit", "photo-1592982537447-7440770cbfc9"],
  ["Packaged Food Staples", "UAE", "Gulf Food Trade", "Food Products", "Consumer Goods", "Wholesaler", "500 Cartons", "photo-1542838132-92c53300491e"]
].map(([name, country, supplier, category, type, supplierType, minimumOrder, image]) => ({
  name,
  country: country as Product["country"],
  supplier,
  category,
  type,
  supplierType,
  minimumOrder,
  image: imageFor(image)
}));
