import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";
import { LogRepository } from "../../repository/log.repository";

interface CheckServiceMultipleUseCase {
    execute(url:string): Promise<boolean>;
}

type SuccessCallback = (result: boolean) => void;
type ErrorCallback = (error: any) => void;


export class CheckServiceMultiple implements CheckServiceMultipleUseCase {
    
    constructor(
        private readonly logRepository: LogRepository[],
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback
    ){}
    private callLogRepositories(log: LogEntity): void {
        this.logRepository.forEach(logRepository => logRepository.savelog(log));
    }
    
    async execute(url:string): Promise<boolean> {
        try {
            const request = await fetch(url);
            if (!request.ok) {
                // Error HTTP (4xx, 5xx)
                const errorLogOptions = {
                    message: `Service ${url} returned ${request.status}: ${request.statusText}`,
                    level: LogSeverityLevel.MEDIUM,
                    origin: 'CheckService'
                };
                const log = new LogEntity(errorLogOptions);
                this.callLogRepositories(log);
                this.errorCallback(`HTTP ${request.status}: ${request.statusText}`);
                return false;
            } 
           
            // Éxito - solo se crea el log si la petición es exitosa
            const successLogOptions = {
                message: `Service ${url} is working`,
                level: LogSeverityLevel.LOW,
                origin: 'CheckService'
            };
            const log = new LogEntity(successLogOptions);
            this.callLogRepositories(log);
            this.successCallback(true); 
            return true;

        } catch (error) {
            // Error de red, DNS, etc.
            const errorLogOptions = {
                message: `Service ${url} failed: ${error}`,
                level: LogSeverityLevel.HIGH,
                origin: 'CheckService'
            };
            const log = new LogEntity(errorLogOptions);
            this.callLogRepositories(log);
            this.errorCallback(error);
            return false;
        }
    }
}