import nodemailer from 'nodemailer';
import { envs } from '../../config/plugins/envs.plugin';
import { LogRepository } from '../../domain/repository/log.repository';
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';
import { log } from 'node:console';


export interface SendEmailOptions {
    to: string | string[];
    subject: string;
    HTMLBodyElement: string;
    attachments: Attachments[];
}

export interface Attachments {
    filename: string;
    path:string;
}
export class EmailService {

 private transporter = nodemailer.createTransport({
  service: envs.MAILER_SERVICE,
  auth: {
    user: envs.MAILER_EMAIL,
    pass: envs.MAILER_SECRET_KEY
  },
});

  constructor(
  ) {}

async sendEmail(options: SendEmailOptions) {
  const {to, subject, HTMLBodyElement, attachments = []} = options;
  try {
    const SendInformation= await this.transporter.sendMail({
      from: envs.MAILER_EMAIL,
      to,
      subject,
      html: HTMLBodyElement,
      attachments:attachments
    });


    const log = new LogEntity({
        message: `Email sent to ${to} with subject "${subject}"`,
        level: LogSeverityLevel.LOW,
        origin: 'EmailService',
    });

    console.log(SendInformation);
    return true;
  } catch (error) {
    const log = new LogEntity({
        message: `Email was not sent to ${to} with subject "${subject}"`,
        level: LogSeverityLevel.HIGH,
        origin: 'EmailService',
    });

    return false;
  }
}   

async sendEmailWithFileSystemAttachment(to: string | string[]) {
    const subject = 'Email with File System Attachment';
    const HTMLBodyElement = '<h1>Hello from EmailService</h1><p>This email contains a file system attachment.</p>';
    const attachments: Attachments[] = [
        
      { filename: 'logs-all.log', path: './logs/logs-all.log' },
        
    ];

    return this.sendEmail({
      to, subject, attachments, HTMLBodyElement
    });
   
}}