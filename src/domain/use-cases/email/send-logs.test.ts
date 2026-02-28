import { EmailServiceContract, SendEmailLogs } from "./send-logs";
import { LogRepository } from "../../repository/log.repository";
import { LogEntity } from "../../entities/log.entity";
import { before } from "node:test";

describe('SendEmailLogs', () => {
        const mockEmailService: EmailServiceContract = {
        sendEmailWithFileSystemAttachment: jest.fn().mockReturnValue(true),
     };
     const mockLogRepository: LogRepository = {
        savelog: jest.fn(),
        getLogs: jest.fn()
     };

     beforeEach(() => {
        jest.clearAllMocks();
     });

     
    test('should send email logs successfully', async () => {
                const sendEmailLogs = new SendEmailLogs(mockEmailService, mockLogRepository);
                const result = await sendEmailLogs.execute('facundo.veron28@gmail.com');
                expect(result).toBe(true);
                
                expect(mockEmailService.sendEmailWithFileSystemAttachment).toHaveBeenCalledTimes(1);
                expect(mockLogRepository.savelog).toHaveBeenCalledTimes(1);
                expect(mockLogRepository.savelog).toHaveBeenCalledWith(expect.any(LogEntity));
                expect(mockLogRepository.savelog).toHaveBeenCalledWith(expect.objectContaining({
                    message: 'Logs email sent to facundo.veron28@gmail.com',
                    origin: 'sendEmailLogsUseCase',
                    level: 'LOW',
                    createdAt: expect.any(Date)
                }));

    })


    test('should send email logs and handle error', async () => {
                const mockEmailServiceWithError: EmailServiceContract = {
                    sendEmailWithFileSystemAttachment: jest.fn().mockReturnValue(false),
                };
                const sendEmailLogs = new SendEmailLogs(mockEmailServiceWithError, mockLogRepository);
                const result = await sendEmailLogs.execute('facundo.veron28@gmail.com');
                expect(result).toBe(false);
                
                expect(mockEmailServiceWithError.sendEmailWithFileSystemAttachment).toHaveBeenCalledTimes(1);
                expect(mockLogRepository.savelog).toHaveBeenCalledTimes(1);
                expect(mockLogRepository.savelog).toHaveBeenCalledWith(expect.any(LogEntity));
                expect(mockLogRepository.savelog).toHaveBeenCalledWith(expect.objectContaining({
                    message: 'Failed to send logs email to facundo.veron28@gmail.com',
                    origin: 'sendEmailLogsUseCase',
                    level: 'HIGH',
                    createdAt: expect.any(Date)
                }));

    })
});