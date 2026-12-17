import dotenv from "dotenv";
import mongoose from "mongoose";
import { dbConnection } from "./db.js";
import { Transaction } from "./models/TransactionSchema.js";
import { Loom } from "./models/LoomSchema.js";
import { Babin } from "./models/BabinSchema.js";
import { Weaver } from "./models/WeaverSchema.js";
import { Product } from "./models/ProductSchema.js";
import { MaterialRate } from "./models/MaterialRateSchema.js";
import { Buyer } from "./models/BuyerSchema.js";
import { ProductBuyerPrice } from "./models/ProductBuyerPriceSchema.js";
import { Counter } from "./models/CounterSchema.js";
import { User } from "./models/UserSchema.js";

dotenv.config();

async function clearData() {
  await dbConnection();

  const [
    txRes,
    loomRes,
    babinRes,
    weaverRes,
    productRes,
    rateRes,
    buyerRes,
    buyerPriceRes,
    counterRes,
    userCount
  ] = await Promise.all([
    Transaction.deleteMany({}),
    Loom.deleteMany({}),
    Babin.deleteMany({}),
    Weaver.deleteMany({}),
    Product.deleteMany({}),
    MaterialRate.deleteMany({}),
    Buyer.deleteMany({}),
    ProductBuyerPrice.deleteMany({}),
    Counter.deleteMany({}),
    User.countDocuments({})
  ]);

  console.log("Cleared collections:", {
    transactions: txRes.deletedCount,
    looms: loomRes.deletedCount,
    babins: babinRes.deletedCount,
    weavers: weaverRes.deletedCount,
    products: productRes.deletedCount,
    materialRates: rateRes.deletedCount,
    buyers: buyerRes.deletedCount,
    productBuyerPrices: buyerPriceRes.deletedCount,
    counters: counterRes.deletedCount,
    preservedUsers: userCount
  });

  await mongoose.disconnect();
  process.exit(0);
}

clearData().catch((err) => {
  console.error("Failed to clear data:", err);
  process.exit(1);
});

