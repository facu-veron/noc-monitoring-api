import { envs } from './config/plugins/envs.plugin';
import { MongoDatabase } from './data/mongo';


import { Server } from './presentation/server';

(async() => {
    main()
})();


async function main() {
    await MongoDatabase.connect({
        mongoUrl: envs.MONGO_URL,
        dbName: envs.MONGO_DB_NAME
    });


    /* const connectionString = `${process.env.POSTGRES_URL}`;
    const adapter = new PrismaPg({ connectionString });
    const prisma =  new PrismaClient({ adapter });
    const newLog = await prisma.logModel.create({
        data: {
            message: 'This is a test log from Prisma',
            level: 'MEDIUM',
            origin: 'Server.main'
        }
    });
    console.log('Log saved to PostgreSQL via Prisma:', newLog); */
    Server.start();
}  