const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Create default admin if not exists
  const adminExists = await prisma.admin.findUnique({
    where: { username: 'admin' }
  });

  if (!adminExists) {
    const passwordHash = await bcrypt.hash('admin123', 10);
    await prisma.admin.create({
      data: {
        username: 'admin',
        passwordHash
      }
    });
    console.log('Created default admin user (admin/admin123)');
  }

  // Add sample projects
  const count = await prisma.project.count();
  if (count === 0) {
    await prisma.project.createMany({
      data: [
        {
          name: 'Nagam Substation Upgrade',
          client: 'PDD J&K',
          location: 'Budgam, J&K',
          sector: 'Electrical',
          description: 'Upgradation of 250 KVA distribution substation including new transformer installation and LT/HT line maintenance.',
          status: 'Completed',
          images: [],
        },
        {
          name: 'Srinagar Smart City IT Park',
          client: 'Private IT Consortium',
          location: 'Srinagar, J&K',
          sector: 'IT & Smart Infrastructure',
          description: 'Development of a state-of-the-art IT park with modern amenities and high-speed connectivity infrastructure.',
          status: 'Ongoing',
          images: [],
        }
      ]
    });
    console.log('Created sample projects');
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
