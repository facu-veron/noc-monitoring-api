import { sendEmailLogs } from "../domain/use-cases/email/send-logs";
import { FileSystemDataSource } from "../infrastructure/datasources/file-system.datasource";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository.imp";
import { EmailService } from './email/email.services';


const fileSystemLogRepository = new LogRepositoryImpl(
    new FileSystemDataSource(),
);

const emailService = new EmailService();
export class Server {
    public static start() {
        console.log('Server started');

        new sendEmailLogs(
            emailService,
            fileSystemLogRepository,
        ).execute(['faccundo.veron28@gmail.com','Test Email Subject','<h1>Hello from EmailService</h1><p>This email contains logs as an attachment.</p>']);


        /*const emailService = new EmailService();
 */
/*     emailService.sendEmailWithFileSystemAttachment(['facundo.veron28@gmail.com']);
 */
    // emailService.sendEmail({
    //     to: 'facundo.veron28@gmail.com',
    //     subject: 'Test Email',
    //     HTMLBodyElement: '<h1>Hello from EmailService</h1><p>This is a test email.</p>'
    // });

    // console.log('Server started');
    // CronService.createJob("*/5 * * * * *", () => {
    //     new CheckService(
    //         fileSystemLogRepository,
    //         (result) => console.log('Success:', result),
    //         (error) => console.error('Error:', error)
    //      ).execute('https://www.google.com');
    // });
   
}
}
