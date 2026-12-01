import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "The Cake Shop",
  tagline: "Custom cakes, cupcakes and cake pops in Whitby, with GTA delivery available.",
  category: "Custom cakes, cupcakes and cake pops",
  schemaType: "Bakery",
  area: "Whitby, ON (Durham Region)",
  siteUrl: "https://durham-cake-shop-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#b9807c" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Baking in Whitby",
    headline: "Custom cakes, cupcakes and cake pops",
    subhead: "The Cake Shop makes custom cakes, cupcakes and cake pops in Whitby, with pickup in Whitby and delivery available in the GTA, as posted. Posted work includes birthday, milestone and wedding cakes. A 50% non refundable deposit is required. Send an Instagram message to order.",
    images: [
      { src: "/images/post-1.jpg", alt: "A white twenty two birthday cake with piped ruffles from The Cake Shop in Whitby", width: 1080, height: 1312 },
      { src: "/images/post-3.jpg", alt: "A white fiftieth birthday cake with painted red roses from The Cake Shop", width: 1080, height: 1310 },
      { src: "/images/post-4.jpg", alt: "A burgundy heart shaped cake from The Cake Shop in Whitby", width: 1080, height: 1182 },
    ],
    secondaryCta: { label: "See the cakes", href: "#gallery" },
  },

  highlights: [
    "Custom birthday and wedding cakes",
    "Cupcakes and cake pops",
    "Pickup in Whitby",
    "Delivery available in the GTA",
  ],

  about: {
    title: "Welcome to The Cake Shop",
    body: [
      "The Cake Shop is a Whitby baker of custom cakes, cupcakes and cake pops. Recent posts include milestone birthday cakes, a heart shaped wedding cake with cherries, and themed first birthday cakes, many in a vintage piped style.",
      "Pickup is in Whitby, and delivery is available in the GTA, as posted. A 50% non refundable deposit is required. Send an Instagram message for details.",
    ],
    image: { src: "/images/post-1.jpg", alt: "A white twenty two birthday cake with piped ruffles from The Cake Shop in Whitby", width: 1080, height: 1312 },
  },

  menu: {
    label: "Menu",
    title: "What we make",
    variant: "list",
    showPrices: false,
    priceNote: "Send an Instagram message for details. A 50% non refundable deposit is required, as posted.",
    groups: [
      {
        title: "Cakes",
        items: [
          { name: "Custom birthday cakes", description: "Posted work includes milestone cakes for a 21st, 22nd, 31st and 50th birthday." },
          { name: "Wedding cakes", description: "A two tier heart shaped wedding cake with cherries was posted in September." },
          { name: "Themed cakes", description: "Posted themes include a Lion King first birthday cake and a Mickey Mouse cake." },
        ],
      },
      {
        title: "Cupcakes and cake pops",
        items: [
          { name: "Cupcakes and cake pops", description: "Listed in the Instagram bio." },
        ],
      },
    ],
    footnote: "Pickup is in Whitby, and delivery is available in the GTA, as posted.",
  },

  gallery: {
    title: "Recent cakes",
    items: [
      { src: "/images/post-1.jpg", width: 1080, height: 1312, alt: "A white twenty two birthday cake with piped ruffles from The Cake Shop", caption: "A 22nd birthday cake", href: "https://www.instagram.com/p/Df4keDfx2R5/" },
      { src: "/images/post-3.jpg", width: 1080, height: 1310, alt: "A white fiftieth birthday cake with painted red roses from The Cake Shop", caption: "A 50th birthday cake", href: "https://www.instagram.com/p/Dejt84HRM8H/" },
      { src: "/images/post-4.jpg", width: 1080, height: 1182, alt: "A burgundy heart shaped cake from The Cake Shop in Whitby", caption: "A burgundy heart cake", href: "https://www.instagram.com/p/DeMmh2vxCLH/" },
      { src: "/images/post-7.jpg", width: 1080, height: 1439, alt: "A two tier white heart shaped wedding cake with cherries from The Cake Shop", caption: "A two tier heart cake", href: "https://www.instagram.com/p/DdER70SkS2j/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1440, alt: "A Mickey Mouse themed birthday cake from The Cake Shop", caption: "A Mickey Mouse cake", href: "https://www.instagram.com/p/DcgdlBoxedU/" },
      { src: "/images/post-6.jpg", width: 900, height: 1600, alt: "A Lion King themed first birthday cake from The Cake Shop", caption: "A Lion King cake", href: "https://www.instagram.com/reel/DdOhl-oR0Zv/" },
      { src: "/images/post-5.jpg", width: 1080, height: 1355, alt: "A first birthday cake with books and flowers from The Cake Shop", caption: "A first birthday cake", href: "https://www.instagram.com/p/Dd6XujcEWy8/" },
      { src: "/images/post-12.jpg", width: 1080, height: 1440, alt: "A pink cake with a rose topper from The Cake Shop", caption: "A pink floral cake", href: "https://www.instagram.com/p/DbiWndBRI60/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "thecakeshop.dur",
    embeds: ["https://www.instagram.com/p/Df4keDfx2R5/", "https://www.instagram.com/p/Dejt84HRM8H/", "https://www.instagram.com/p/DeMmh2vxCLH/"],
  },

  order: {
    label: "How to order",
    title: "Order by Instagram DM",
    intro: "Send an Instagram message to order. A 50% non refundable deposit is required. Pickup is in Whitby, and delivery is available in the GTA.",
    dmMessage: "Hi The Cake Shop! I would like to order.\nDate needed:\nCake, cupcakes or cake pops:\nTheme or flavour:",
    links: [
      { label: "Order by Instagram DM", href: "https://ig.me/m/thecakeshop.dur" },
    ],
    note: "A 50% non refundable deposit is required, as posted.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Send an Instagram message. The bio says to DM to order." },
    { q: "Is a deposit required?", a: "Yes. The bio says a 50% non refundable deposit is required." },
    { q: "Do you deliver?", a: "Pickup is in Whitby, and the bio says delivery is available in the GTA." },
  ],

  contact: {
    title: "Contact",
    area: "Whitby, ON (Durham Region), pickup in Whitby, delivery in the GTA",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/thecakeshop.dur/" },
    ],
  },

  seo: {
    title: "The Cake Shop | Custom cakes in Whitby",
    description: "Whitby baker of custom cakes, cupcakes and cake pops. Pickup in Whitby, delivery available in the GTA. 50% deposit required. Order by Instagram DM.",
    keywords: ["The Cake Shop Whitby", "custom cakes Whitby", "Durham cake shop", "cake pops Whitby"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
