/* ==========================================================================
   The Royal Fashion Hub — Seed Data
   Demo catalogue, categories and starter accounts for the three modules.
   ========================================================================== */

const RFH_CATEGORIES = [
  { id: "men", name: "Men", icon: "👔", blurb: "Shirts, tees & blazers" },
  { id: "women", name: "Women", icon: "👗", blurb: "Dresses, tops & sarees" },
  { id: "kids", name: "Kids", icon: "🧸", blurb: "Playful everyday wear" },
  { id: "ethnic", name: "Ethnic Wear", icon: "🪭", blurb: "Kurtas, sherwanis & more" },
  { id: "footwear", name: "Footwear", icon: "👞", blurb: "Shoes, heels & sneakers" },
  { id: "accessories", name: "Accessories", icon: "👜", blurb: "Bags, belts & jewellery" }
];

/* Unsplash CDN photos — direct hotlink, no key required. A graceful
   gradient placeholder (see ui.js -> imgFallback) covers any that fail. */
function img(id, w = 600, h = 750) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}

const RFH_PRODUCTS = [
  {
    id: "p01", name: "Classic White Formal Shirt", category: "men", price: 1299, mrp: 1799,
    images: [img("photo-1596755094514-f87e34085b2c"), img("photo-1620012253295-c15cc3e65df4")],
    sizes: ["S", "M", "L", "XL", "XXL"], colors: ["White", "Sky Blue"], rating: 4.5, reviews: 128,
    stock: 40, ownerId: "own1", featured: true, recommended: true,
    desc: "A crisp, tailored formal shirt in breathable cotton — the everyday foundation of a sharp wardrobe."
  },
  {
    id: "p02", name: "Slim Fit Navy Blazer", category: "men", price: 3499, mrp: 4999,
    images: [img("photo-1594938298603-c8148c4dae35")],
    sizes: ["M", "L", "XL"], colors: ["Navy"], rating: 4.7, reviews: 64,
    stock: 18, ownerId: "own1", featured: true, recommended: false,
    desc: "Structured shoulders and a slim silhouette make this blazer perfect for weddings and boardrooms alike."
  },
  {
    id: "p03", name: "Casual Denim Jacket", category: "men", price: 2199, mrp: 2799,
    images: [img("photo-1551028719-00167b16eac5")],
    sizes: ["S", "M", "L", "XL"], colors: ["Blue"], rating: 4.3, reviews: 91,
    stock: 33, ownerId: "own1", featured: false, recommended: true,
    desc: "A rugged, wash-treated denim jacket that layers well over tees and shirts."
  },
  {
    id: "p04", name: "Cotton Round-Neck Tee", category: "men", price: 499, mrp: 699,
    images: [img("photo-1521572163474-6864f9cf17ab")],
    sizes: ["S", "M", "L", "XL"], colors: ["Black", "White", "Maroon"], rating: 4.2, reviews: 210,
    stock: 80, ownerId: "own1", featured: false, recommended: true,
    desc: "Soft, breathable cotton tee built for daily comfort."
  },
  {
    id: "p05", name: "Men's Chino Trousers", category: "men", price: 1399, mrp: 1899,
    images: [img("photo-1473966968600-fa801b869a1a")],
    sizes: ["30", "32", "34", "36"], colors: ["Beige", "Olive"], rating: 4.4, reviews: 77,
    stock: 25, ownerId: "own1", featured: false, recommended: false,
    desc: "Tapered chinos that move easily from desk to dinner."
  },

  {
    id: "p06", name: "Floral Wrap Dress", category: "women", price: 1899, mrp: 2599,
    images: [img("photo-1595777457583-95e059d581b8")],
    sizes: ["XS", "S", "M", "L"], colors: ["Floral Pink"], rating: 4.6, reviews: 143,
    stock: 30, ownerId: "own2", featured: true, recommended: true,
    desc: "A flowing wrap silhouette in a soft floral print — effortless for brunch or an evening out."
  },
  {
    id: "p07", name: "Elegant Evening Gown", category: "women", price: 4299, mrp: 5999,
    images: [img("photo-1566174053879-31528523f8ae")],
    sizes: ["S", "M", "L"], colors: ["Emerald"], rating: 4.8, reviews: 52,
    stock: 12, ownerId: "own2", featured: true, recommended: false,
    desc: "A floor-length gown with a fitted bodice, designed to make an entrance."
  },
  {
    id: "p08", name: "High-Waist Denim Jeans", category: "women", price: 1599, mrp: 2199,
    images: [img("photo-1541099649105-f69ad21f3246")],
    sizes: ["26", "28", "30", "32"], colors: ["Blue"], rating: 4.4, reviews: 168,
    stock: 45, ownerId: "own2", featured: false, recommended: true,
    desc: "High-rise denim with a flattering stretch fit."
  },
  {
    id: "p09", name: "Silk Blend Blouse", category: "women", price: 1299, mrp: 1699,
    images: [img("photo-1485462537746-965f33f7f6a7")],
    sizes: ["XS", "S", "M", "L"], colors: ["Ivory", "Blush"], rating: 4.3, reviews: 58,
    stock: 22, ownerId: "own2", featured: false, recommended: false,
    desc: "A lustrous silk-blend blouse that dresses up any bottom."
  },
  {
    id: "p10", name: "Casual Knit Cardigan", category: "women", price: 1099, mrp: 1499,
    images: [img("photo-1434389677669-e08b4cac3105")],
    sizes: ["S", "M", "L"], colors: ["Camel"], rating: 4.1, reviews: 39,
    stock: 27, ownerId: "own2", featured: false, recommended: true,
    desc: "A cosy open-front knit for cooler evenings."
  },

  {
    id: "p11", name: "Kids Dino Print Tee & Shorts Set", category: "kids", price: 799, mrp: 1099,
    images: [img("photo-1519238263530-99bdd11df2ea")],
    sizes: ["2-3Y", "4-5Y", "6-7Y"], colors: ["Green"], rating: 4.6, reviews: 84,
    stock: 36, ownerId: "own2", featured: true, recommended: true,
    desc: "A playful, breathable co-ord set built for endless movement."
  },
  {
    id: "p12", name: "Girls Party Frock", category: "kids", price: 1199, mrp: 1599,
    images: [img("photo-1519457851564-9942a3b0b6c8")],
    sizes: ["3-4Y", "5-6Y", "7-8Y"], colors: ["Pink"], rating: 4.7, reviews: 46,
    stock: 20, ownerId: "own2", featured: false, recommended: true,
    desc: "A twirl-ready frock with a soft tulle underlayer, perfect for celebrations."
  },
  {
    id: "p13", name: "Boys Hooded Sweatshirt", category: "kids", price: 899, mrp: 1199,
    images: [img("photo-1519238360530-56f8e5f52f1e")],
    sizes: ["4-5Y", "6-7Y", "8-9Y"], colors: ["Grey"], rating: 4.3, reviews: 31,
    stock: 24, ownerId: "own2", featured: false, recommended: false,
    desc: "A cosy fleece-lined hoodie for playground weather."
  },
  {
    id: "p14", name: "Kids Denim Dungaree", category: "kids", price: 999, mrp: 1349,
    images: [img("photo-1522771930-78848d9293e8")],
    sizes: ["2-3Y", "4-5Y"], colors: ["Blue"], rating: 4.4, reviews: 22,
    stock: 15, ownerId: "own2", featured: false, recommended: false,
    desc: "Durable denim dungarees with adjustable straps for growing kids."
  },

  {
    id: "p15", name: "Embroidered Silk Kurta", category: "ethnic", price: 2199, mrp: 2999,
    images: [img("photo-1610030181087-540f6a916cd6")],
    sizes: ["M", "L", "XL"], colors: ["Maroon", "Gold"], rating: 4.7, reviews: 97,
    stock: 20, ownerId: "own1", featured: true, recommended: true,
    desc: "Hand-finished embroidery on pure silk — festive elegance for any occasion."
  },
  {
    id: "p16", name: "Designer Banarasi Saree", category: "ethnic", price: 3799, mrp: 4999,
    images: [img("photo-1610189844466-9b1f6e4a4b3c")],
    sizes: ["Free Size"], colors: ["Red-Gold"], rating: 4.9, reviews: 61,
    stock: 10, ownerId: "own2", featured: true, recommended: false,
    desc: "Woven on traditional looms, this Banarasi saree carries a rich zari border."
  },
  {
    id: "p17", name: "Men's Sherwani Set", category: "ethnic", price: 5499, mrp: 6999,
    images: [img("photo-1617627143750-d86bc21e42bb")],
    sizes: ["M", "L", "XL"], colors: ["Cream-Gold"], rating: 4.8, reviews: 38,
    stock: 8, ownerId: "own1", featured: false, recommended: true,
    desc: "A regal sherwani set with intricate thread work, tailored for wedding-day presence."
  },

  {
    id: "p18", name: "White Leather Sneakers", category: "footwear", price: 1999, mrp: 2599,
    images: [img("photo-1595950653106-6c9ebd614d3a")],
    sizes: ["6", "7", "8", "9", "10"], colors: ["White"], rating: 4.5, reviews: 152,
    stock: 50, ownerId: "own1", featured: true, recommended: true,
    desc: "Clean, minimal leather sneakers that pair with everything from denim to chinos."
  },
  {
    id: "p19", name: "Women's Block Heels", category: "footwear", price: 1699, mrp: 2199,
    images: [img("photo-1543163521-1bf539c55dd2")],
    sizes: ["5", "6", "7", "8"], colors: ["Nude"], rating: 4.4, reviews: 66,
    stock: 28, ownerId: "own2", featured: false, recommended: true,
    desc: "Comfortable block heels engineered for all-day wear without compromising style."
  },
  {
    id: "p20", name: "Running Sports Shoes", category: "footwear", price: 2299, mrp: 2999,
    images: [img("photo-1542291026-7eec264c27ff")],
    sizes: ["7", "8", "9", "10", "11"], colors: ["Black-Red"], rating: 4.6, reviews: 189,
    stock: 42, ownerId: "own1", featured: false, recommended: false,
    desc: "Lightweight cushioned soles built for long runs and longer days."
  },
  {
    id: "p21", name: "Formal Leather Loafers", category: "footwear", price: 2499, mrp: 3199,
    images: [img("photo-1533867617858-e7b97e060509")],
    sizes: ["7", "8", "9", "10"], colors: ["Tan"], rating: 4.5, reviews: 44,
    stock: 19, ownerId: "own1", featured: false, recommended: false,
    desc: "Genuine leather loafers, hand-stitched for a refined finish."
  },

  {
    id: "p22", name: "Structured Handbag", category: "accessories", price: 2199, mrp: 2899,
    images: [img("photo-1584917865442-de89df76afd3")],
    sizes: ["One Size"], colors: ["Tan"], rating: 4.6, reviews: 73,
    stock: 21, ownerId: "own2", featured: true, recommended: true,
    desc: "A structured top-handle bag with gold-tone hardware — the finishing touch."
  },
  {
    id: "p23", name: "Classic Leather Belt", category: "accessories", price: 699, mrp: 999,
    images: [img("photo-1553062407-98eeb64c6a62")],
    sizes: ["32", "34", "36", "38"], colors: ["Black", "Brown"], rating: 4.3, reviews: 55,
    stock: 60, ownerId: "own1", featured: false, recommended: false,
    desc: "Full-grain leather belt with a polished brass buckle."
  },
  {
    id: "p24", name: "Statement Gold Earrings", category: "accessories", price: 899, mrp: 1199,
    images: [img("photo-1611591437281-460bfbe1220a")],
    sizes: ["One Size"], colors: ["Gold"], rating: 4.7, reviews: 40,
    stock: 33, ownerId: "own2", featured: false, recommended: true,
    desc: "Lightweight statement earrings that elevate an ethnic or evening look."
  }
];

const RFH_SEED_USERS = [
  {
    id: "admin1", name: "Royal Admin", email: "admin@royalfashionhub.com", password: "admin123",
    role: "admin", phone: "9999900001"
  },
  {
    id: "own1", name: "Rajesh Patel", email: "owner@royalfashionhub.com", password: "owner123",
    role: "owner", phone: "9999900002", shopName: "Royal Menswear Co."
  },
  {
    id: "own2", name: "Meera Shah", email: "owner2@royalfashionhub.com", password: "owner123",
    role: "owner", phone: "9999900003", shopName: "Royal Women & Kids Studio"
  },
  {
    id: "cust1", name: "Aarav Sharma", email: "customer@demo.com", password: "customer123",
    role: "customer", phone: "9999900004",
    addresses: [{ label: "Home", line: "12 Station Road", city: "Diyodar", state: "Gujarat", pin: "385330" }]
  }
];

const RFH_SHOP_INFO = {
  name: "The Royal Fashion Hub",
  tagline: "Wear the Crown of Style",
  location: "Diyodar, Gujarat 385330, India",
  phone: "+91 97258 27254",
  email: "hello@royalfashionhub.com",
  hours: "Mon–Sun, 10:00 AM – 9:00 PM"
};
