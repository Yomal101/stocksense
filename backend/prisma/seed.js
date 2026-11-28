const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Clear old data, children before parents
  await prisma.product.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.category.deleteMany();
  await prisma.businessMember.deleteMany();
  await prisma.business.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('Password123!', 10);

  const user = await prisma.user.create({
    data: {
      name: 'Demo Owner',
      email: 'owner@demo.lk',
      passwordHash,
      memberships: {
        create: {
          role: 'OWNER',
          business: { create: { name: 'Demo Mart', address: 'Colombo' } },
        },
      },
    },
    include: { memberships: true },
  });

  const businessId = user.memberships[0].businessId;

  const groceries = await prisma.category.create({
    data: { businessId, name: 'Groceries' },
  });

  const supplier = await prisma.supplier.create({
    data: { businessId, name: 'Lanka Wholesale', phone: '0112345678', leadTimeDays: 3 },
  });

  await prisma.product.createMany({
    data: [
      { businessId, categoryId: groceries.id, supplierId: supplier.id, sku: 'RICE-5KG', name: 'Rice 5kg', purchasePrice: 1100, sellingPrice: 1350, stockQuantity: 40, minStockLevel: 10 },
      { businessId, categoryId: groceries.id, supplierId: supplier.id, sku: 'OIL-1L', name: 'Cooking Oil 1L', purchasePrice: 650, sellingPrice: 780, stockQuantity: 25, minStockLevel: 8 },
      { businessId, categoryId: groceries.id, supplierId: supplier.id, sku: 'SUGAR-1KG', name: 'Sugar 1kg', purchasePrice: 240, sellingPrice: 290, stockQuantity: 60, minStockLevel: 15 },
    ],
  });

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());