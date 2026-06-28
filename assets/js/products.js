// Mock product data for Verdant Sprout

const products = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Indoor",
    price: 38.00,
    image: "assets/images/plant-monstera.png",
    tag: "Best Seller",
    description: "Known for its iconic leaf holes, the Monstera Deliciosa is a statement piece for any room. It is a climbing evergreen that loves warm, humid environments and indirect sunlight.",
    rating: 4.8,
    reviewsCount: 124,
    care: {
      light: "Bright Indirect",
      water: "Every 1-2 weeks",
      level: "Easy"
    },
    reviews: [
      { author: "Sarah M.", rating: 5, text: "Absolutely stunning! Arrived in perfect condition, and it's already sprouting a new leaf.", date: "2026-06-15" },
      { author: "Liam T.", rating: 4, text: "Very nice plant. Needs a bit of support as it grows, but it is super healthy.", date: "2026-06-08" },
      { author: "Emma K.", rating: 5, text: "The perfect addition to my living room. Very easy to care for!", date: "2026-05-29" }
    ]
  },
  {
    id: 2,
    name: "Snake Plant Zeylanica",
    category: "Indoor",
    price: 24.00,
    image: "assets/images/plant-snake.png",
    tag: "Low Light",
    description: "One of the most resilient indoor plants. The Snake Plant features stiff, upright leaves that help purify indoor air. Highly tolerant of neglect, making it perfect for beginners.",
    rating: 4.9,
    reviewsCount: 98,
    care: {
      light: "Low to Bright",
      water: "Every 2-3 weeks",
      level: "Easy"
    },
    reviews: [
      { author: "Jessica P.", rating: 5, text: "Indestructible! I forgot to water it for a month and it still looks flawless.", date: "2026-06-20" },
      { author: "David K.", rating: 5, text: "Excellent air purifier, looks very modern in my study.", date: "2026-06-11" }
    ]
  },
  {
    id: 3,
    name: "Calathea Ornata",
    category: "Indoor",
    price: 29.00,
    image: "assets/images/plant-calathea.png",
    tag: "Rare Find",
    description: "Sometimes called the Pinstripe Calathea, this beautiful plant features dark green leaves painted with elegant pink stripes. It is a member of the prayer plant family, folding its leaves at night.",
    rating: 4.5,
    reviewsCount: 56,
    care: {
      light: "Medium Indirect",
      water: "Every 1 week",
      level: "Expert"
    },
    reviews: [
      { author: "Chloe R.", rating: 4, text: "Beautiful pink stripes! A bit dramatic with watering, but totally worth it.", date: "2026-06-18" },
      { author: "Julian V.", rating: 5, text: "Stunning colors. Keeping the humidity high makes it thrive.", date: "2026-06-02" }
    ]
  },
  {
    id: 4,
    name: "Echeveria Succulent",
    category: "Succulents",
    price: 12.00,
    image: "assets/images/plant-succulent.png",
    tag: "Easy Care",
    description: "A popular rosette-shaped succulent with beautiful blue-green leaves that blush pink in bright sunlight. Perfect for windowsills, office desks, or miniature dish gardens.",
    rating: 4.7,
    reviewsCount: 142,
    care: {
      light: "Direct Sun",
      water: "Every 3 weeks",
      level: "Easy"
    },
    reviews: [
      { author: "Noah B.", rating: 5, text: "Cute little succulent. Loves my sunny windowsill!", date: "2026-06-24" },
      { author: "Grace H.", rating: 4, text: "Arrived safe and sound. Very cute and compact.", date: "2026-06-19" }
    ]
  },
  {
    id: 5,
    name: "Terro Ceramic Pot",
    category: "Pots & Care",
    price: 18.50,
    image: "assets/images/plant-snake.png", // reusing snake plant image background style or clay pot
    tag: "Artisanal",
    description: "Handcrafted terracotta ceramic pot with a drainage hole and matching saucer. The porous clay lets roots breathe and absorbs excess moisture for healthier plant roots.",
    rating: 4.6,
    reviewsCount: 37,
    care: {
      light: "Anywhere",
      water: "N/A",
      level: "Easy"
    },
    reviews: [
      { author: "Mason W.", rating: 5, text: "Very sturdy pot. The raw clay texture looks extremely premium.", date: "2026-06-14" }
    ]
  },
  {
    id: 6,
    name: "Premium Plant Elixir",
    category: "Pots & Care",
    price: 15.00,
    image: "assets/images/plant-monstera.png", // reusing monstera image background style or bottle
    tag: "Organic",
    description: "An organic concentrated liquid fertilizer designed to nourish indoor foliage plants. Infused with seaweed extract and essential micro-nutrients for vibrant leaves.",
    rating: 4.8,
    reviewsCount: 82,
    care: {
      light: "Cool Dry Space",
      water: "Use monthly",
      level: "Easy"
    },
    reviews: [
      { author: "Lily E.", rating: 5, text: "My Monstera shot out 3 new leaves within two weeks of using this!", date: "2026-06-22" }
    ]
  }
];
