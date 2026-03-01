import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { LogRepositoryImpl } from "./log.repository.imp";

describe('log.repository.impl.ts LogRepositoryImpl', () => {

    const mockLogDataSource = {
        savelog: jest.fn(),
        getLogs: jest.fn()
    };
        

    const logRepository = new LogRepositoryImpl(mockLogDataSource);     

        beforeEach(()=> {
        jest.clearAllMocks();
    });

    test('should call the datasource with arguments', async () => {
        

        const log = new LogEntity ({
            message: 'Test log message',
            level: LogSeverityLevel.LOW,
            origin: 'test',
            createdAt: new Date()
        });

        await logRepository.savelog(log);
        expect(mockLogDataSource.savelog).toHaveBeenCalledTimes(1);
        expect(mockLogDataSource.savelog).toHaveBeenCalledWith(log);
    });

    test('should call the datasource getLogs with arguments', async () => {
        const mockLogDataSource = {
            savelog: jest.fn(),
            getLogs: jest.fn()
        };
        const logRepository = new LogRepositoryImpl(mockLogDataSource);
        await logRepository.getLogs(LogSeverityLevel.HIGH);
        expect(mockLogDataSource.getLogs).toHaveBeenCalledTimes(1);
        expect(mockLogDataSource.getLogs).toHaveBeenCalledWith(LogSeverityLevel.HIGH);
     });
});