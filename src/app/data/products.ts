export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  specs: { label: string; value: string }[];
  inStock: boolean;
  isNew?: boolean;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Solar Power Inverter 5KW",
    category: "Solar & Power",
    price: 1250,
    originalPrice: 1450,
    image: "https://images.unsplash.com/photo-1715433807693-138d921ef529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwaW52ZXJ0ZXIlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzcxOTk4NjM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "High-efficiency solar power inverter with advanced MPPT technology for optimal energy conversion. Perfect for residential and small commercial applications.",
    specs: [
      { label: "Power Output", value: "5000W" },
      { label: "Input Voltage", value: "DC 48V" },
      { label: "Output Voltage", value: "AC 220V/230V" },
      { label: "Efficiency", value: "97.5%" },
      { label: "Warranty", value: "5 Years" },
    ],
    inStock: true,
    isNew: true,
    rating: 4.8,
    reviews: 24,
  },
  {
    id: "2",
    name: "LED Smart Bulb Set (4-Pack)",
    category: "Lighting",
    price: 45,
    image: "https://images.unsplash.com/photo-1594559714378-9849a7597b56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxMRUQlMjBzbWFydCUyMGxpZ2h0JTIwYnVsYiUyMHdoaXRlJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzE5OTg2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Energy-efficient LED smart bulbs with WiFi connectivity. Control brightness and color temperature from your smartphone.",
    specs: [
      { label: "Wattage", value: "9W (60W equivalent)" },
      { label: "Lumens", value: "800lm" },
      { label: "Color Temperature", value: "2700K-6500K" },
      { label: "Lifespan", value: "25,000 hours" },
      { label: "Base Type", value: "E27" },
    ],
    inStock: true,
    isNew: true,
    rating: 4.6,
    reviews: 89,
  },
  {
    id: "3",
    name: "Ceiling Fan with Remote",
    category: "Home Appliances",
    price: 180,
    image: "https://images.unsplash.com/photo-1648027908919-a60b0015d2a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZWlsaW5nJTIwZmFuJTIwbW9kZXJuJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3MTk5ODYzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Modern 52-inch ceiling fan with energy-efficient DC motor and wireless remote control. Silent operation and elegant design.",
    specs: [
      { label: "Blade Span", value: "52 inches" },
      { label: "Motor Type", value: "BLDC" },
      { label: "Speed Settings", value: "6 speeds" },
      { label: "Power Consumption", value: "35W" },
      { label: "Air Flow", value: "230 CMM" },
    ],
    inStock: true,
    rating: 4.7,
    reviews: 56,
  },
  {
    id: "4",
    name: "USB-C Fast Charger 65W",
    category: "Accessories",
    price: 35,
    image: "https://images.unsplash.com/photo-1624272673361-335d488ef9f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVU0IlMjBjaGFyZ2VyJTIwd2hpdGUlMjBiYWNrZ3JvdW5kJTIwcHJvZHVjdHxlbnwxfHx8fDE3NzE5OTg2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Compact and powerful USB-C charger with GaN technology. Fast charging for laptops, tablets, and smartphones.",
    specs: [
      { label: "Power Output", value: "65W" },
      { label: "Ports", value: "2x USB-C, 1x USB-A" },
      { label: "Technology", value: "GaN III" },
      { label: "Input Voltage", value: "100-240V" },
      { label: "Protection", value: "Over-current, Over-voltage" },
    ],
    inStock: true,
    rating: 4.9,
    reviews: 142,
  },
  {
    id: "5",
    name: "Solar Panel 300W Monocrystalline",
    category: "Solar & Power",
    price: 320,
    image: "https://images.unsplash.com/photo-1715644678117-d703a6330b80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwZXF1aXBtZW50JTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3MTk5ODYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "High-efficiency monocrystalline solar panel with 21% conversion efficiency. Durable aluminum frame and tempered glass.",
    specs: [
      { label: "Power Output", value: "300W" },
      { label: "Cell Type", value: "Monocrystalline" },
      { label: "Efficiency", value: "21%" },
      { label: "Dimensions", value: "1640×992×35mm" },
      { label: "Warranty", value: "25 Years" },
    ],
    inStock: true,
    rating: 4.8,
    reviews: 37,
  },
  {
    id: "6",
    name: "Motion Sensor LED Floodlight",
    category: "Lighting",
    price: 65,
    image: "https://images.unsplash.com/photo-1543424635-7be11bf99ee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxMRUQlMjBmbG9vZGxpZ2h0JTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3MTk5ODYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Weather-resistant LED floodlight with PIR motion sensor. Perfect for outdoor security lighting.",
    specs: [
      { label: "Power", value: "50W" },
      { label: "Lumens", value: "5000lm" },
      { label: "Detection Range", value: "12 meters" },
      { label: "IP Rating", value: "IP65" },
      { label: "Beam Angle", value: "120°" },
    ],
    inStock: true,
    rating: 4.5,
    reviews: 68,
  },
  {
    id: "7",
    name: "Electric Kettle 1.8L",
    category: "Home Appliances",
    price: 28,
    image: "https://images.unsplash.com/photo-1695585321330-7ee20d5bef77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGtldHRsZSUyMHN0YWlubGVzcyUyMHN0ZWVsJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3MTk5ODYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Stainless steel electric kettle with rapid boiling technology. Auto shut-off and boil-dry protection.",
    specs: [
      { label: "Capacity", value: "1.8 Liters" },
      { label: "Power", value: "2200W" },
      { label: "Material", value: "Stainless Steel" },
      { label: "Boiling Time", value: "4-6 minutes" },
      { label: "Safety", value: "Auto shut-off" },
    ],
    inStock: true,
    rating: 4.4,
    reviews: 213,
  },
  {
    id: "8",
    name: "Extension Cable 5-Outlet",
    category: "Accessories",
    price: 22,
    image: "https://images.unsplash.com/photo-1741666998073-7df07563d4d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGV4dGVuc2lvbiUyMGNhYmxlJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3MTk5ODYzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Heavy-duty extension cable with 5 outlets and surge protection. 3-meter cable length for convenient placement.",
    specs: [
      { label: "Outlets", value: "5 sockets" },
      { label: "Cable Length", value: "3 meters" },
      { label: "Max Load", value: "2500W" },
      { label: "Protection", value: "Surge protected" },
      { label: "Certification", value: "CE, RoHS" },
    ],
    inStock: true,
    rating: 4.6,
    reviews: 94,
  },
];

export const categories = [
  { name: "Solar & Power", icon: "Zap", count: 45 },
  { name: "Lighting", icon: "Lightbulb", count: 128 },
  { name: "Home Appliances", icon: "Home", count: 87 },
  { name: "Accessories", icon: "Cable", count: 156 },
];