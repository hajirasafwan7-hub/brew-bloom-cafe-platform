const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  try {
    const menuItems = await prisma.menuItem.findMany({
      select: {
        id: true,
        name: true,
        price: true,
        available: true,
        categoryId: true,
      },
      orderBy: {
        id: 'asc',
      },
    });

    console.log('MenuItem records:');
    console.table(menuItems);
    
    console.log('\nTotal MenuItems:', menuItems.length);
    console.log('Available items:', menuItems.filter(m => m.available).length);
    console.log('Unavailable items:', menuItems.filter(m => !m.available).length);
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
