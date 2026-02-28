import { envs } from '../../../config/plugins/envs.plugin';
import { MongoDatabase } from '../init';
import {LogModel} from './log.model';

describe('LogModel', () => {

    beforeAll(async () => {
        const connected = await MongoDatabase.connect({
                    dbName: envs.MONGO_DB_NAME,
                    mongoUrl: envs.MONGO_URL,
        });
    }); 


    afterAll(async () => {
        await MongoDatabase.disconnect();
    });


    test('should create a log entry successfully', async () => {
        const logData = {
            origin: 'test-origin',
            message: 'Test log message',
            level: 'info',
        };
        const log = new LogModel(logData);
        expect(log).toEqual(expect.objectContaining({
            ...logData,
            createdAt: expect.any(Date),
            id: expect.any(String),
        }));

        await LogModel.findByIdAndDelete(log.id); // Limpia la base de datos después de la prueba
       
    });


    test('should return the correct schema object', async () => {
        const schema = LogModel.schema.obj;
        expect(schema).toEqual(expect.objectContaining({
            message: {type: expect.any(Function), required: true},
            origin: {type: expect.any(Function), required: true},

            level: {
            type: expect.any(Function),
            required: true,
            enum: ['LOW', 'MEDIUM', 'HIGH'],
            default: 'LOW'
          },
            createdAt: {type: expect.any(Function), default: expect.any(Function)},   
        }));
    });
});