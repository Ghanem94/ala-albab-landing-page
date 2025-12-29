const { PrismaClient } = require('@prisma/client');
const { PrismaLibSQL } = require('@prisma/adapter-libsql');
const { createClient } = require('@libsql/client');

const libsql = createClient({
    url: 'file:./prisma/dev.db'
});

const adapter = new PrismaLibSQL(libsql);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('إضافة بيانات تجريبية...');

    const reviews = [
        {
            customerName: 'أحمد محمد',
            rating: 5,
            comment: 'خدمة ممتازة وتوصيل سريع جداً! الطعام وصل ساخن وطازج. شكراً لكم',
            location: 'الرياض، السعودية',
        },
        {
            customerName: 'Sarah Johnson',
            rating: 5,
            comment: 'Amazing service! The delivery was super fast and the driver was very professional.',
            location: 'Jeddah, Saudi Arabia',
        },
        {
            customerName: 'فاطمة علي',
            rating: 4,
            comment: 'تجربة رائعة بشكل عام. التطبيق سهل الاستخدام والأسعار معقولة',
            location: 'الدمام، السعودية',
        },
        {
            customerName: 'Mohammed Al-Rashid',
            rating: 5,
            comment: 'Best delivery service in town! Always on time and great customer support.',
            location: 'Riyadh, Saudi Arabia',
        },
        {
            customerName: 'نورة خالد',
            rating: 5,
            comment: 'خدمة توصيل الصيدلية ممتازة. وصلت الأدوية بسرعة وبحالة جيدة',
            location: 'مكة المكرمة، السعودية',
        },
    ];

    for (const review of reviews) {
        await prisma.review.create({
            data: review,
        });
    }

    console.log('✅ تم إضافة البيانات بنجاح!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
