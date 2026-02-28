import { LogEntity } from "../../entities/log.entity";
import { CheckServices } from "./check-services";

describe('check-services.ts UseCase', () => {
    const mockLogRepository1 = {
        savelog: jest.fn(),
        getLogs: jest.fn()
    };

    const mockLogRepository2 = {
        savelog: jest.fn(),
        getLogs: jest.fn()
    };

    const mockLogRepository3 = {
        savelog: jest.fn(),
        getLogs: jest.fn()
    };

     
    const mockSuccessCallback = jest.fn();
    const mockErrorCallback = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });
    
    const checkServices = new CheckServices([mockLogRepository1, mockLogRepository2, mockLogRepository3], mockSuccessCallback, mockErrorCallback);
    test('should call successCallback when fetetch returns true', async () => {
        const mockUrl = await checkServices.execute('http://google.com');
        expect(mockUrl).toBe(true);
        expect(mockSuccessCallback).toHaveBeenCalledWith(true);
        expect(mockErrorCallback).not.toHaveBeenCalled();
    
        expect(mockLogRepository1.savelog).toHaveBeenCalledWith(expect.objectContaining({
            message: `Service http://google.com is working`,
            level: expect.anything(),
            origin: 'CheckServices'
        }));

        expect(mockLogRepository2.savelog).toHaveBeenCalledWith(expect.objectContaining({
            message: `Service http://google.com is working`,
            level: expect.anything(),
            origin: 'CheckServices'
        }));
        expect(mockLogRepository3.savelog).toHaveBeenCalledWith(expect.objectContaining({
            message: `Service http://google.com is working`,
            level: expect.anything(),
            origin: 'CheckServices'
        }));



    })

    test('should call errorCallback when fetch returns false', async () => {
        const mockUrl = await checkServices.execute('http://invalid-url');
        expect(mockUrl).toBe(false);
        expect(mockErrorCallback).toHaveBeenCalled();
        expect(mockSuccessCallback).not.toHaveBeenCalled();
        expect(mockLogRepository1.savelog).toHaveBeenCalledWith(expect.any(LogEntity));
        expect(mockLogRepository2.savelog).toHaveBeenCalledWith(expect.any(LogEntity));
        expect(mockLogRepository3.savelog).toHaveBeenCalledWith(expect.any(LogEntity));
    })

                

});