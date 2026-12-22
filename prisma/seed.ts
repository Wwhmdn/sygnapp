import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";
import cours from "../data/cours.json";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

async function main() {
  for (const item of cours) {
    await db.cours.upsert({
      where: { slug: item.slug },
      update: {
        mot: item.mot,
        niveau: item.niveau,
        ordre: item.ordre,
        videoUrl: item.videoUrl,
      },
      create: item,
    });
  }
  console.log(`${cours.length} cours synchronisé(s)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());