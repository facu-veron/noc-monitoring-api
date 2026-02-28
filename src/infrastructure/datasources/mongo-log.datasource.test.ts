import { envs } from "../../config/plugins/envs.plugin";
import { MongoDatabase } from "../../data/mongo";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { LogModel } from "../../data/mongo/models/log.model";
import { MongoLogDataSource } from "./mongo-log.datasource";

describe('mongo-log.datasource MongoDatasource', () => {  
    beforeAll( async() => {
        await MongoDatabase.connect({
        mongoUrl: envs.MONGO_URL,
        dbName: 'test-logs-db'
        });
    });

    beforeEach(async () => {
        await LogModel.deleteMany();
    });

    afterAll(async () => {
        await MongoDatabase.disconnect();
    });

    test('should create a log in MongoDB', async () => {
        
        const logDataSource = new MongoLogDataSource();
        const log = new LogEntity({
            message: 'Test log message',
            level: LogSeverityLevel.LOW,
            origin: 'test',
            createdAt: new Date()
        });

        await logDataSource.savelog(log);
        const savedLog = await LogModel.findOne({ message: 'Test log message' });

        expect(savedLog).toBeTruthy();
        expect(savedLog?.level).toBe(LogSeverityLevel.LOW);
        expect(savedLog?.origin).toBe('test');
    });
});
    

