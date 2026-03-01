import fs from 'fs';
import path from "path";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { FileSystemDataSource } from "./file-system.datasource";

describe('file-system.datasource.ts FileSystemDataSource', () => {
    const logPath = path.join(__dirname, '../../../logs');
    beforeEach(() => {
        fs.rmSync(logPath, { recursive: true, force: true });
    });
    
    test('should create a log in the file system if they do not exist', async () => {
        new FileSystemDataSource().savelog({
            message: 'Test log message',
            level: LogSeverityLevel.LOW,
            origin: 'test',
            createdAt: new Date()
        });

        new FileSystemDataSource();
        const files = fs.readdirSync( logPath );
        expect(files).toEqual( [ 'logs-all.log', 'logs-high.log', 'logs-low.log', 'logs-medium.log' ])
    }); 

    test('should save a log in logs-all.log', async () => {
        const logDataSource = new FileSystemDataSource();
        const log = {
            message: 'Test log message',
            level: LogSeverityLevel.LOW,
            origin: 'test',
            createdAt: new Date()
        };
        await logDataSource.savelog(log);
        const allLogsContent = fs.readFileSync(`${logPath}/logs-all.log`, 'utf-8');
        
        expect(allLogsContent).toContain('Test log message');
        
        const lowLogsContent = fs.readFileSync(`${logPath}/logs-low.log`, 'utf-8');
        expect(lowLogsContent).toContain('Test log message');
    });


    test('should save a log in logs-all.log and logs-medium.log', async () => {
        const logDataSource = new FileSystemDataSource();
        const log = {
            message: 'Test log message',
            level: LogSeverityLevel.MEDIUM,
            origin: 'test',
            createdAt: new Date()
        };
        await logDataSource.savelog(log);
        const allLogsContent = fs.readFileSync(`${logPath}/logs-all.log`, 'utf-8');
        expect(allLogsContent).toContain('Test log message');
        const mediumLogsContent = fs.readFileSync(`${logPath}/logs-medium.log`, 'utf-8');
        expect(mediumLogsContent).toContain('Test log message');
    });


     test('should save a log in logs-all.log and logs-high.log', async () => {
        const logDataSource = new FileSystemDataSource();
        const log = {
            message: 'Test log message',
            level: LogSeverityLevel.HIGH,
            origin: 'test',
            createdAt: new Date()
        };
        await logDataSource.savelog(log);
        const allLogsContent = fs.readFileSync(`${logPath}/logs-all.log`, 'utf-8');
        expect(allLogsContent).toContain('Test log message');
        const highLogsContent = fs.readFileSync(`${logPath}/logs-high.log`, 'utf-8');
        expect(highLogsContent).toContain('Test log message');
    });

   test('should return all logs', async() => {

    const logDatasource = new FileSystemDataSource();
    const logLow = new LogEntity({
      message: 'log-low',
      level: LogSeverityLevel.LOW,
      origin: 'low'
    });
    const logMedium = new LogEntity({
      message: 'log-medium',
      level: LogSeverityLevel.MEDIUM,
      origin: 'medium'
    });

    const logHigh = new LogEntity({
      message: 'log-high',
      level: LogSeverityLevel.HIGH,
      origin: 'high'
    });

    await logDatasource.savelog(logLow);
    await logDatasource.savelog(logMedium);
    await logDatasource.savelog(logHigh);
    const logsLow = await logDatasource.getLogs(LogSeverityLevel.LOW);  
    const logsMedium = await logDatasource.getLogs(LogSeverityLevel.MEDIUM);
    const logsHigh = await logDatasource.getLogs(LogSeverityLevel.HIGH);

    expect( logsLow ).toEqual( expect.arrayContaining([ logLow ]) )
    expect( logsMedium ).toEqual( expect.arrayContaining([ logMedium ]) )
    expect( logsHigh ).toEqual( expect.arrayContaining([ logHigh ]) )


  });



});