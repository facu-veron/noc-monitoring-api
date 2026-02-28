import { get } from "node:http";
import { CheckService } from "./check-service";
import { LogSeverityLevel } from "../../../generated/prisma/enums";
import { LogEntity } from "../../entities/log.entity";
import { before } from "node:test";

describe('CheckService UseCase', () => {
    const mockLogRepository = {
        savelog: jest.fn(),
        getLogs: jest.fn()
    };

     
    const mockSuccessCallback = jest.fn();
    const mockErrorCallback = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });
    
    const checkService = new CheckService(mockLogRepository, mockSuccessCallback, mockErrorCallback);
    test('should call successCallback when fetetch returns true', async () => {
        const mockUrl = await checkService.execute('http://google.com');
        expect(mockUrl).toBe(true);
        expect(mockSuccessCallback).toHaveBeenCalledWith(true);
        expect(mockErrorCallback).not.toHaveBeenCalled();
    
        expect(mockLogRepository.savelog).toHaveBeenCalledWith(expect.objectContaining({
            message: `Service http://google.com is working`,
            level: expect.anything(),
            origin: 'CheckService'
        }));
    })

    test('should call errorCallback when fetch returns false', async () => {
        const mockUrl = await checkService.execute('http://invalid-url');
        expect(mockUrl).toBe(false);
        expect(mockErrorCallback).toHaveBeenCalled();
        expect(mockSuccessCallback).not.toHaveBeenCalled();
        expect(mockLogRepository.savelog).toHaveBeenCalledWith(expect.any(LogEntity));
    })

                

});