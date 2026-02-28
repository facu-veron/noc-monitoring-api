import mongoose from 'mongoose';
import { MongoDatabase } from './init';

jest.mock('mongoose', () => ({
    __esModule: true,
    default: {
        connect: jest.fn(),
    },
}));

describe('Init MongoDB', () => {
    const mockMongoUrl = 'mongodb://localhost:27017';
    const mockDbName = 'NOC-TEST';

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should connect to MongoDB successfully', async () => {
        const connectMock = mongoose.connect as jest.Mock;
        connectMock.mockResolvedValueOnce({});

        const connected = await MongoDatabase.connect({
            dbName: mockDbName,
            mongoUrl: mockMongoUrl,
        });

        expect(connected).toBe(true);
        expect(connectMock).toHaveBeenCalledWith(mockMongoUrl, {
            dbName: mockDbName,
        });
    });

    test('should throw error when MongoDB connection fails', async () => {
        const connectMock = mongoose.connect as jest.Mock;
        const error = new Error('Connection failed');
        connectMock.mockRejectedValueOnce(error);

        await expect(
            MongoDatabase.connect({
                dbName: mockDbName,
                mongoUrl: mockMongoUrl,
            })
        ).rejects.toThrow('Connection failed');
    });
});