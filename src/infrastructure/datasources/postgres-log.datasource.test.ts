import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { prismaConfig } from "../../config/plugins/prisma.plugin";

import { PostgresLogDataSource } from "./postgres-log.datasource";
import { before } from "node:test";

describe('postgres-log.datasource.ts PostgresLogDataSource', () => {

    const logDataSource = new PostgresLogDataSource();
   beforeAll(async () => {
    //remove all logs before starting the tests
    await prismaConfig.logModel.deleteMany();
   });
    afterAll(async () => {
        await prismaConfig.$disconnect();
    });
 
    test('should create a log in PostgreSQL', async () => {
        const log = new LogEntity({
            message: 'Test log message',
            level: LogSeverityLevel.LOW,
            origin: 'test',
            createdAt: new Date()
        });
        await logDataSource.savelog(log);
        const logs = await logDataSource.getLogs(LogSeverityLevel.LOW);
        const savedLog = logs.find(l => l.message === 'Test log message');
        expect(savedLog).toBeTruthy();
        expect(savedLog?.level).toBe(LogSeverityLevel.LOW);
        expect(savedLog?.origin).toBe('test');
    });


    test('should get all logs', async () => {
        const logs = await logDataSource.getLogs(LogSeverityLevel.LOW);
        expect(logs).toHaveLength(1);
        expect(logs[0].message).toBe('Test log message');
    });
});