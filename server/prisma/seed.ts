import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";

// 1. Connection setup
const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// Global arrays (Inka naam change kar dete hain taake confusion na ho)
const CATEGORY_NAMES = ['Sneakers', 'Apparel', 'Accessories', 'Limited Edition', 'Luxury'];
const BRANDS = ['CyberStride', 'UrbanTitan', 'Monarch', 'Aether', 'Nexus'];

async function main() {
    console.log('--- Database Cleanup Starting ---');

    // Order matters: Pehle child (Product), phir parent (Category)
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();

    console.log('--- Creating Categories ---');

    // Promise.all use karke categories create karein
    const createdCategories = await Promise.all(
        CATEGORY_NAMES.map((name) =>
            prisma.category.create({
                data: {
                    name,
                    slug: name.toLowerCase().replace(/\s+/g, '-'), // URL safe slug
                    image: `https://picsum.photos/seed/${name}/400/400`,
                },
            })
        )
    );

    console.log('--- Generating 100 Products ---');

    const productsData = Array.from({ length: 100 }).map(() => {
        const selectedBrand = faker.helpers.arrayElement(BRANDS);
        const selectedCategory = faker.helpers.arrayElement(createdCategories);

        return {
            name: `${selectedBrand} ${faker.commerce.productAdjective()} ${faker.commerce.product()}`,
            slug: faker.helpers.slugify(faker.commerce.productName().toLowerCase() + "-" + faker.string.nanoid(5)),
            description: faker.commerce.productDescription(),
            price: parseFloat(faker.commerce.price({ min: 50, max: 2000 })),
            categoryId: selectedCategory.id, // ID link kar di
            brand: selectedBrand,
            images: [
                faker.image.urlLoremFlickr({ category: 'sneakers', width: 800, height: 800 }),
                faker.image.urlLoremFlickr({ category: 'fashion', width: 800, height: 800 })
            ],
            stock: faker.number.int({ min: 5, max: 100 }),
            // Category name string use karein tags ke liye
            tags: [selectedCategory.name.toLowerCase(), selectedBrand.toLowerCase(), 'new-arrival'],
        };
    });

    // Bulk insert
    await prisma.product.createMany({
        data: productsData,
    });

    console.log('--- Seed Finished Successfully: 100 Products & 5 Categories ---');
}

main()
    .then(async () => {
        await prisma.$disconnect();
        await pool.end();
    })
    .catch(async (e) => {
        console.error("Seed Error:", e);
        await prisma.$disconnect();
        await pool.end();
        process.exit(1);
    });