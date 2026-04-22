import { drizzle } from "drizzle-orm/mysql2";
import { discountCodes } from "./drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

async function seed() {
  try {
    await db.insert(discountCodes).values({
      code: "test",
      discountPercent: 100,
      isActive: 1,
      expiresAt: null,
    });
    console.log("✓ Test discount code 'test' created (100% off)");
  } catch (error: any) {
    if (error.message?.includes("Duplicate")) {
      console.log("✓ Test discount code already exists");
    } else {
      console.error("Error:", error);
    }
  }
  process.exit(0);
}

seed();
