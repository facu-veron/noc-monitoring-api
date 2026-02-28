import { LogEntity, LogSeverityLevel } from '../entities/log.entity';
import { LogDataSource } from './log.datasource';

describe ('log.datasource LogDatasource', () => {
    const newLog: LogEntity = {
        message: 'Test log message',
        origin: 'test-origin',
        level: LogSeverityLevel.LOW,
        createdAt: new Date(),
    };

    class MockLogLogDataSource implements LogDataSource {
        async savelog(log: LogEntity): Promise<void> {
            return;
        }

        async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
            return [newLog];
        }
    }

    test('should test the abstract class', async () => {
        const mockLogDatasource = new MockLogLogDataSource();

        expect(mockLogDatasource).toBeInstanceOf(MockLogLogDataSource);
        expect(mockLogDatasource.savelog).toBeDefined();
        expect(mockLogDatasource.getLogs).toBeDefined();


        await mockLogDatasource.savelog(newLog);

        const logs = await mockLogDatasource.getLogs(LogSeverityLevel.LOW);
        expect(logs).toHaveLength(1);
        expect(logs[0]).toEqual(newLog);
    });
});
