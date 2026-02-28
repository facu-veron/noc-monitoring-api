import { LogEntity } from "./log.entity";
import { LogSeverityLevel } from "./log.entity";

describe('LogEntity', () => {
    const log = new LogEntity({
            message: 'Test log message',
            level: LogSeverityLevel.MEDIUM,
            origin: 'test-origin',
        });
    test('should create a LogEntity instance with valid options', () => {
        
        expect(log).toBeInstanceOf(LogEntity);
    });

    test('should create a LogEntity instance from JSON ',() => {
        // deberia crear un objeto que contenga esta informacion {"message":"Service https://www.google.com is working","level":"LOW","createdAt":"2026-02-24T19:57:35.374Z","origin":"CheckService"}
        const json = `{
            "message": "Service https://www.google.com is working",
            "level": "LOW",
            "createdAt": "2026-02-24T19:57:35.374Z",
            "origin": "CheckService"
        }`;
        const log = LogEntity.fromJson(json);

        expect(log).toBeInstanceOf(LogEntity);
        expect(log.message).toBe("Service https://www.google.com is working");
        expect(log.level).toBe(LogSeverityLevel.LOW);
        expect(log.origin).toBe("CheckService");
    });


    test('should create a LogEntity instance from an object', () => {
        const log = LogEntity.fromObject({
            message: 'Test log message',
            level: LogSeverityLevel.HIGH,
            createdAt: new Date('2026-02-24T19:57:35.374Z'),
            origin: 'test-origin',  
        });
        expect(log).toBeInstanceOf(LogEntity);
        expect(log.message).toBe('Test log message');
        expect(log.level).toBe(LogSeverityLevel.HIGH);
        expect(log.createdAt.toISOString()).toBe('2026-02-24T19:57:35.374Z');
        expect(log.origin).toBe('test-origin');
    });

});
    
