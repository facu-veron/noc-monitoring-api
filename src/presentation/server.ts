import { log } from "node:console";
import { LogModel } from "../data/mongo/models/log.model";
import { CheckService } from "../domain/use-cases/checks/check-service";
import { sendEmailLogs } from "../domain/use-cases/email/send-logs";
import { FileSystemDataSource } from "../infrastructure/datasources/file-system.datasource";
import { MongoLogDataSource } from "../infrastructure/datasources/mongo-log.datasource";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository.imp";
import { CronService } from "./cron/cron-service";
import { EmailService } from './email/email.services';
import { LogSeverityLevel } from "../domain/entities/log.entity";
import { PostgresLogDataSource } from "../infrastructure/datasources/postgres-log.tatasource";
import { CheckServiceMultiple } from "../domain/use-cases/checks/check-service-multiple";


/* const logRepository = new LogRepositoryImpl(
     new FileSystemDataSource(),
    new MongoLogDataSource(), 
    new PostgresLogDataSource()
); */


const fsLogRepository = new LogRepositoryImpl(new FileSystemDataSource());
const mongoLogRepository = new LogRepositoryImpl(new MongoLogDataSource());
const postgresLogRepository = new LogRepositoryImpl(new PostgresLogDataSource());
const emailService = new EmailService();
export class Server {
    public static async start() {
        console.log('Server started');


        // const logs = await logRepository.getLogs(LogSeverityLevel.MEDIUM);
        // console.log('High severity logs:', logs);
        /* const newLog = await LogModel.create({
            message: 'This is a test log',
            level: 'LOW',
            origin: 'Server.start'
        });
        const logs = await LogModel.find();
        console.log('Logs from MongoDB:', logs); */
        /* 
        new sendEmailLogs(
            emailService,
            fileSystemLogRepository,
        ).execute([
            'faccundo.veron28@gmail.com',
            'Test Email Subject',
            '<h1>Hello from EmailService</h1><p>This email contains logs as an attachment.</p>'
        ]); */


    // const emailService = new EmailService();
    // emailService.sendEmailWithFileSystemAttachment(['facundo.veron28@gmail.com']);
 
    // emailService.sendEmail({
    //     to: 'facundo.veron28@gmail.com',
    //     subject: 'Test Email',
    //     HTMLBodyElement: '<h1>Hello from EmailService</h1><p>This is a test email.</p>'
    // });

    CronService.createJob("*/5 * * * * *", () => {
        new CheckServiceMultiple(
            [fsLogRepository, mongoLogRepository, postgresLogRepository],
            (result) => console.log('Success:', result),
            (error) => console.error('Error:', error)
         ).execute('https://www.google.com');
    });
   
}
}
