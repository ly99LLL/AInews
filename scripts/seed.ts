/**
 * Seed script: initialize feed sources and fetch initial articles.
 * Run with: npx tsx scripts/seed.ts
 */

import "dotenv/config";
import { seedFeedSources, fetchAllFeeds } from "../src/lib/feeds/fetcher";

async function main() {
  console.log("🌱 AINEWS Seed Script");
  console.log("=======================\n");

  // Step 1: Seed feed sources
  console.log("📡 Step 1: Seeding feed sources...");
  await seedFeedSources();
  console.log("✅ Feed sources seeded\n");

  // Step 2: Fetch initial articles
  console.log("📥 Step 2: Fetching articles from all sources...");
  console.log("This may take a few minutes...\n");
  const result = await fetchAllFeeds();

  console.log("\n📊 Results:");
  console.log(`   Total fetched: ${result.total.fetched}`);
  console.log(`   New articles:  ${result.total.new}`);
  console.log(`   Duplicates:    ${result.total.duplicates}`);
  console.log(`   Errors:        ${result.total.errors}`);

  console.log("\n✅ Seed complete!");
  process.exit(0);
}

main().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});
