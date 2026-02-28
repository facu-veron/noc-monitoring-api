import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";
import { LogRepository } from "../../repository/log.repository";

export interface EmailServiceContract {
    sendEmailWithFileSystemAttachment: (to: string | string[]) => Promise<boolean>;
}

interface SendLogEmailUseCase {
    execute : (to:string | string[])  => Promise<boolean>
}



export class SendEmailLogs implements SendLogEmailUseCase {
constructor(
    private readonly emailService: EmailServiceContract,
    private readonly logRepository: LogRepository,
){}
    async execute(to: string | string[]){
        try {
            const send = await this.emailService.sendEmailWithFileSystemAttachment(to);
            if(!send){
                throw new Error('Email was not sent');
            }
            const log = new LogEntity({
                message: `Logs email sent to ${to}`,
                level: LogSeverityLevel.LOW,
                origin: 'sendEmailLogsUseCase',
            });
            this.logRepository.savelog(log);
            return true;
        }catch (error) {
            this.logRepository.savelog(new LogEntity({
                message: `Failed to send logs email to ${to}`,
                level: LogSeverityLevel.HIGH,
                origin: 'sendEmailLogsUseCase',
            }));
            return false;
        }
    }
}