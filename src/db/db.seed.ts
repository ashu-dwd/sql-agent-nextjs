import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
console.log("TURSO_DATABASE_URL:", process.env.TURSO_DATABASE_URL);
console.log("TURSO_AUTH_TOKEN:", process.env.TURSO_AUTH_TOKEN);
import { db } from "./db";
import { sales, product } from "./schema";

// 20 realistic product entries
const PRODUCTS = [
  { name: "Acme Stainless Steel Water Bottle - 750ml", price: 24.99 },
  { name: "Wayfarer Active Noise-Cancelling Headphones", price: 199.99 },
  { name: "Lumina LED Desk Lamp with USB-C", price: 59.5 },
  { name: "Verde Organic Cotton T-Shirt (M)", price: 29.0 },
  { name: "Orbit Wireless Ergonomic Mouse", price: 49.95 },
  { name: "Crescent Ceramic Coffee Mug - 12oz", price: 12.0 },
  { name: "Nimbus 10,000mAh Portable Power Bank", price: 39.9 },
  { name: "Solara Indoor Plant Grow Light", price: 79.0 },
  { name: "Atlas Travel Backpack 30L", price: 129.99 },
  { name: "EchoSmart Bluetooth Speaker", price: 89.5 },
  { name: "PureAir HEPA Desk Air Purifier", price: 159.0 },
  { name: "TerraCast Nonstick Frying Pan 10in", price: 44.25 },
  { name: "Vista Ultra HD Webcam", price: 89.99 },
  { name: "Flux USB-C Hub 7-in-1", price: 34.95 },
  { name: "Hearthstone Ceramic Planter", price: 22.5 },
  { name: "PaperTrail Lined Notebook A5 (Pack of 3)", price: 14.99 },
  { name: "Aurora Sleep Mask & Earplugs Set", price: 11.99 },
  { name: "ChefPro 8-Piece Knife Set", price: 149.0 },
  { name: "StencilKids Building Blocks (200 pcs)", price: 39.99 },
  { name: "Nordic Plush Throw Blanket - 50x60in", price: 59.99 },
];

function randomPastDate(daysBack = 180) {
  const now = Date.now();
  const past = now - Math.floor(Math.random() * daysBack * 24 * 60 * 60 * 1000);
  return new Date(past).toISOString();
}

function buildProductRows() {
  return PRODUCTS.map((p, i) => ({
    id: i + 1,
    name: p.name,
    price: p.price,
    createdAt: randomPastDate(365),
    updatedAt: randomPastDate(30),
  }));
}

function buildSalesRows(products: { id: number; price: number }[]) {
  const rows: {
    id: number;
    productId: number;
    quantity: number;
    totalPrice: number;
    soldAt?: string;
  }[] = [];
  let sid = 1;
  for (const p of products) {
    // 2-6 sales per product for more realistic volume
    const salesCount = Math.floor(Math.random() * 5) + 2;
    for (let i = 0; i < salesCount; i++) {
      const qty = Math.floor(Math.random() * 4) + 1; // 1-4
      const soldAt = randomPastDate(180);
      rows.push({
        id: sid++,
        productId: p.id,
        quantity: qty,
        totalPrice: Number((p.price * qty).toFixed(2)),
        soldAt,
      });
    }
  }
  return rows;
}

async function seed() {
  const productRows = buildProductRows();

  // Insert products
  await db.insert(product).values(
    productRows.map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
    }))
  );

  // Build realistic sales entries and insert
  const salesRows = buildSalesRows(productRows);
  if (salesRows.length > 0) {
    await db.insert(sales).values(
      salesRows.map((s) => ({
        id: s.id,
        productId: s.productId,
        quantity: s.quantity,
        totalPrice: s.totalPrice,
        soldAt: s.soldAt,
      }))
    );
  }

  console.log(
    `Seeded ${productRows.length} products and ${salesRows.length} sales entries.`
  );
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exitCode = 1;
});
