import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";

import { PostgresLogDataSource } from "./postgres-log.datasource";

describe('postgres-log.datasource.ts PostgresLogDataSource', () => {

    const logDataSource = new PostgresLogDataSource();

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

});