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
        const options = {
            message: `Service ${url} is working`,
            level: LogSeverityLevel.LOW,
            origin: 'CheckService'
        };
        try {
            const request = await fetch(url);
            if (!request.ok) {
                console.error(`Error fetching ${url}:`, request.statusText);
            } 
           
            const log = new LogEntity(options);
            this.logRepository.savelog(log);
            this.successCallback(true); 
            return true;
  

        } catch (error) {
            const log = new LogEntity(options);
            this.logRepository.savelog(log);
            this.errorCallback(error);
            return false;
        }
    }
}