require("dotenv").config();
const pool = require("./config/db");

const products = [
  {
    name: "Sunglasses",
    slug: "sunglasses",
    description:
      "Stylish silver sunglasses with a modern design. Perfect for everyday wear and outdoor activities.",
    price: 999,
    stock: 25,
    category: "Sunglasses",
    imageUrl:
      "https://rukminim2.flixcart.com/image/1600/2140/xif0q/sunglass/k/q/f/free-size-arjun-reddy-silver-130-starglass-original-imahcjzymmqxyxgh.jpeg?q=60",
  },
  {
    name: "Striped Blue Shirt",
    slug: "striped-blue-shirt",
    description:
      "A trendy blue striped shirt with a comfortable fit. Ideal for casual outings and everyday styling.",
    price: 899,
    stock: 30,
    category: "Casual Shirt",
    imageUrl:
      "https://rukminim2.flixcart.com/image/1600/2140/xif0q/shirt/h/v/j/xxl-a-sky-leo-cambreen-resized-original-imahz95zuazbgd9r.jpeg?q=60",
  },
  {
    name: "Spiderman T-Shirt",
    slug: "spiderman-t-shirt",
    description:
      "A stylish Spider-Man graphic T-shirt featuring a cool superhero design. Perfect for Marvel fans.",
    price: 799,
    stock: 40,
    category: "Graphic T-Shirt",
    imageUrl:
      "https://rukminim2.flixcart.com/image/1600/2140/xif0q/t-shirt/u/d/x/m-1843-acid-wash-spider-red-digi-drape-original-imahme7szpnza9h4.jpeg?q=60",
  },
  {
    name: "Smart Watch",
    slug: "smart-watch",
    description:
      "A budget-friendly smartwatch with a sleek design. A great everyday accessory for a modern look.",
    price: 399,
    stock: 20,
    category: "Smart Watch",
    imageUrl:
      "https://rukminim2.flixcart.com/image/1600/2140/xif0q/watch/p/k/b/1-smartw101-roxto-boys-girls-resized-original-imahmup5tfbghf53.jpeg?q=60",
  },
  {
    name: "T-Shirt",
    slug: "t-shirt",
    description:
      "A casual graphic T-shirt with a bold printed design. Easy to pair with jeans and everyday outfits.",
    price: 799,
    stock: 35,
    category: "Graphic T-Shirt",
    imageUrl:
      "https://rukminim2.flixcart.com/image/1600/2140/xif0q/t-shirt/l/8/d/xxl-rn-soldier-magneto-original-imahgdr7pzn9xhqw.jpeg?q=60",
  },
  {
    name: "Stylish Watch",
    slug: "stylish-watch",
    description:
      "An elegant square-dial wristwatch with a fashionable appearance. Suitable for casual and formal occasions.",
    price: 699,
    stock: 15,
    category: "Analog Watch",
    imageUrl:
      "https://rukminim2.flixcart.com/image/1600/2140/xif0q/watch/a/v/c/1-elegant-series-square-quartz-for-boys-wrist-draliet-men-original-imahm9usqegqmzdf.jpeg?q=60",
  },
  {
    name: "iPhone Case",
    slug: "iphone-case",
    description:
      "A sleek silicone back cover designed for iPhone 16. Provides everyday protection with a stylish finish.",
    price: 999,
    stock: 50,
    category: "Mobile Back Cover",
    imageUrl:
      "https://rukminim2.flixcart.com/image/1600/2140/xif0q/cases-covers/back-cover/o/o/p/iphone-16-silicon-cover-celvas-original-imahsfprg32szk4r.jpeg?q=60",
  },
  {
    name: "Baggy Pants",
    slug: "baggy-pants",
    description:
      "Comfortable beige baggy-fit trousers with a relaxed silhouette. Perfect for street wear and casual outfits.",
    price: 499,
    stock: 25,
    category: "Casual Trousers",
    imageUrl:
      "https://rukminim2.flixcart.com/image/1600/2140/xif0q/trouser/0/1/w/34-8502-beig-broadstar-original-imahfuvxbzwaunwu.jpeg?q=60",
  },
];

async function seed() {
  try {
    for (const p of products) {
      await pool.query(
        "INSERT IGNORE INTO products (name, slug, description, price, stock, category, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [p.name, p.slug, p.description, p.price, p.stock, p.category, p.imageUrl]
      );
    }
    console.log("Seeded 8 products into MySQL successfully.");
    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
}

seed();
