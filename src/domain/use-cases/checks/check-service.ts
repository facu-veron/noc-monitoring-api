import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";
import { LogRepository } from "../../repository/log.repository";

interface CheckServiceUseCase {
    execute(url:string): Promise<boolean>;
}

type SuccessCallback = (result: boolean) => void;
type ErrorCallback = (error: any) => void;


export class CheckService implements CheckServiceUseCase {
    
    constructor(
        private readonly logRepository: LogRepository,
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback
    ){}
    
    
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
                this.logRepository.savelog(log);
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
            this.logRepository.savelog(log);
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
            this.logRepository.savelog(log);
            this.errorCallback(error);
            return false;
        }
    }
}