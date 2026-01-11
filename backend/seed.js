import "dotenv/config";
import { connectDB } from "./config/db.js";
import Product from "./models/Product.js";

await connectDB(process.env.MONGO_URI);

await Product.deleteMany({});
await Product.insertMany([
  { title: "Sneakers Basic", price: 120, category: "shoes", stock: 12, image: "https://picsum.photos/400?1" },
  { title: "T-shirt Clean", price: 35, category: "clothes", stock: 50, image: "https://picsum.photos/400?2" },
  { title: "Backpack Pro", price: 80, category: "bags", stock: 9, image: "https://picsum.photos/400?3" }
]);

console.log(" Seed done");
process.exit(0);
