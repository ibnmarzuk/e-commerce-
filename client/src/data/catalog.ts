export type Category = "Women" | "Men" | "Objects";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  subcategory: string;
  price: number;
  currency: string;
  colour: string;
  description: string;
  details: string[];
  sizes?: string[];
  image: string;
  secondaryImage: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "p-01",
    slug: "the-column-coat",
    name: "The Column Coat",
    category: "Women",
    subcategory: "Outerwear",
    price: 890,
    currency: "EUR",
    colour: "Oatmeal",
    description: "A longline silhouette cut from brushed Italian wool. The Column Coat is quietly structured, with a generous shoulder and a clean, architectural fall.",
    details: ["100% brushed Italian wool", "Relaxed fit with dropped shoulder", "Horn buttons and fully lined interior", "Made in Portugal"],
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=88",
    badge: "New arrival",
  },
  {
    id: "p-02",
    slug: "studio-shirt",
    name: "Studio Shirt",
    category: "Women",
    subcategory: "Shirts",
    price: 260,
    currency: "EUR",
    colour: "Chalk",
    description: "An elevated everyday shirt in compact cotton poplin. Cut with an elongated cuff and a softly curved hem for an effortless, considered proportion.",
    details: ["100% compact cotton poplin", "Mother-of-pearl buttons", "Elongated cuff with two-button closure", "Made in Italy"],
    sizes: ["34", "36", "38", "40", "42"],
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1564257577054-8f9c0db0e9e9?auto=format&fit=crop&w=1200&q=88",
  },
  {
    id: "p-03",
    slug: "frame-trouser",
    name: "Frame Trouser",
    category: "Men",
    subcategory: "Trousers",
    price: 340,
    currency: "EUR",
    colour: "Ink",
    description: "A precise, single-pleat trouser in a dry wool blend. The Frame Trouser balances a full leg with a considered taper at the hem.",
    details: ["55% wool, 45% recycled polyester", "Single front pleat", "Adjustable side tabs", "Made in Portugal"],
    sizes: ["44", "46", "48", "50", "52"],
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1506629905607-45e0f5aef7c1?auto=format&fit=crop&w=1200&q=88",
    badge: "Best seller",
  },
  {
    id: "p-04",
    slug: "no-07-leather-tote",
    name: "No. 07 Leather Tote",
    category: "Objects",
    subcategory: "Bags",
    price: 620,
    currency: "EUR",
    colour: "Espresso",
    description: "An unlined, softly structured tote in vegetable-tanned Tuscan leather. Designed to carry a day's essentials and improve with time.",
    details: ["Vegetable-tanned Italian leather", "Unlined suede interior", "Internal slip pocket", "Made in Italy"],
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=88",
  },
  {
    id: "p-05",
    slug: "merino-rib-knit",
    name: "Merino Rib Knit",
    category: "Men",
    subcategory: "Knitwear",
    price: 295,
    currency: "EUR",
    colour: "Graphite",
    description: "A close-ribbed merino layer with a generous crew neck. Light enough for transitional days, substantial enough to wear alone.",
    details: ["100% extra-fine merino wool", "12-gauge rib knit", "Relaxed fit", "Made in Scotland"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1200&q=88",
  },
  {
    id: "p-06",
    slug: "lucent-frame-sunglasses",
    name: "Lucent Frame Sunglasses",
    category: "Objects",
    subcategory: "Accessories",
    price: 210,
    currency: "EUR",
    colour: "Tortoise",
    description: "A slim, softly squared frame handmade from Italian acetate. Finished with tonal lenses and a discreet gold temple mark.",
    details: ["Italian Mazzucchelli acetate", "CR-39 lenses with UV protection", "Hand-finished in Japan", "Includes leather case"],
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1200&q=88",
  },
  {
    id: "p-07",
    slug: "atelier-slingback",
    name: "Atelier Slingback",
    category: "Women",
    subcategory: "Shoes",
    price: 460,
    currency: "EUR",
    colour: "Cuoio",
    description: "A softly pointed slingback with a sculptural low heel. Crafted in supple leather with an adjustable brushed-gold buckle.",
    details: ["Nappa leather upper", "35mm architectural heel", "Leather sole and lining", "Made in Italy"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1535048705086-a9a9d43f8b1f?auto=format&fit=crop&w=1200&q=88",
  },
  {
    id: "p-08",
    slug: "the-linen-jacket",
    name: "The Linen Jacket",
    category: "Men",
    subcategory: "Tailoring",
    price: 510,
    currency: "EUR",
    colour: "Stone",
    description: "An unstructured jacket in washed Irish linen. Designed to be worn open, layered, and lived in through the warmer months.",
    details: ["100% washed Irish linen", "Unlined construction", "Patch pockets", "Made in Portugal"],
    sizes: ["46", "48", "50", "52", "54"],
    image: "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=1200&q=88",
    badge: "Just in",
  },
  {
    id: "p-09",
    slug: "desert-candle",
    name: "Desert Candle",
    category: "Objects",
    subcategory: "Home",
    price: 78,
    currency: "EUR",
    colour: "Raw clay",
    description: "A hand-poured soy wax candle with notes of dry cedar, saffron and warm stone. Housed in a low-fired clay vessel.",
    details: ["Soy and coconut wax blend", "50-hour burn time", "Cedar, saffron and mineral notes", "Made in France"],
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1602607204116-76d3e3eade3e?auto=format&fit=crop&w=1200&q=88",
  },
  {
    id: "p-10",
    slug: "silk-voile-scarf",
    name: "Silk Voile Scarf",
    category: "Women",
    subcategory: "Accessories",
    price: 145,
    currency: "EUR",
    colour: "Sable",
    description: "A weightless silk voile scarf printed with an abstract study of shadow and light. Wear it close to the neck or knotted to a handle.",
    details: ["100% silk voile", "90 × 90 cm", "Hand-rolled edges", "Made in Italy"],
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1601924928376-5b4d5fbe7e47?auto=format&fit=crop&w=1200&q=88",
  },
  {
    id: "p-11",
    slug: "form-01-vase",
    name: "Form 01 Vase",
    category: "Objects",
    subcategory: "Home",
    price: 130,
    currency: "EUR",
    colour: "Chalk",
    description: "A quiet, tactile object for the home. Form 01 is wheel-thrown in a matte stoneware and finished with a single hand-brushed line.",
    details: ["Hand-thrown stoneware", "Matte mineral glaze", "18 cm high", "Made in Copenhagen"],
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=1200&q=88",
  },
  {
    id: "p-12",
    slug: "serein-watch",
    name: "Serein Watch",
    category: "Objects",
    subcategory: "Accessories",
    price: 780,
    currency: "EUR",
    colour: "Steel",
    description: "A considered timepiece with a brushed steel case, midnight dial and hand-stitched leather strap. Nothing more than necessary.",
    details: ["39mm brushed steel case", "Swiss quartz movement", "Sapphire crystal", "Two-year international warranty"],
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=88",
    secondaryImage: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=88",
  },
];

export const categories = [
  { label: "Women", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=88", note: "Quiet forms, considered lines." },
  { label: "Men", image: "https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=1200&q=88", note: "Modern tailoring, softened." },
  { label: "Objects", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=88", note: "The details that stay." },
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
