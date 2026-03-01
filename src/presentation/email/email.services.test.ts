import { EmailService, SendEmailOptions } from "./email.services";
import path from "path";

describe('email.services.ts EmailService', () => {
    const logPath = path.join(__dirname, '../../../logs');
    
    test('should send email', async () => {
        const emailService = new EmailService();

        const options: SendEmailOptions = {
            to: 'facundo.veron28@gmail.com',
            subject: 'Test Email',
            HTMLBodyElement: '<h1>Test Email</h1>',
            attachments: []
        };

        const emailSent = await emailService.sendEmail(options);
        expect(emailSent).toBe(true);    
    });

    test('should send email with attachment', async () => {
        const emailService = new EmailService();    
        const options: SendEmailOptions = {
            to: 'facundo.veron28@gmail.com',
            subject: 'Test Email with Attachment',
            HTMLBodyElement: '<h1>Test Email with Attachment</h1>',
            attachments: [
                {
                    filename: 'logs-all.log',
                    path: `${logPath}/logs-all.log`
                }
            ]
        };
        const emailSent = await emailService.sendEmail(options);
        expect(emailSent).toBe(true);    
    });
});