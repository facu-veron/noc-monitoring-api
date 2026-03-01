import {envs} from './envs.plugin';

describe('EnvsPlugin',  () => {
    test('should load environment variables correctly', () => {

        expect(envs.PORT).toBe(3000);
        expect(envs.MAILER_EMAIL).toBe('faccu.veron92@gmail.com');
        expect(envs.MAILER_SERVICE).toBe('gmail');
        expect(envs.MAILER_SECRET_KEY).toBe('cnkkmffixnfonahn');
        expect(envs.PROD).toBe(true);
        expect(envs.MONGO_URL).toBe('mongodb://facundo:123456@localhost:27017');
        expect(envs.MONGO_DB_NAME).toBe('NOC-TEST');
        expect(envs.MONGO_USER).toBe('facundo');
        expect(envs.MONGO_PASSWORD).toBe('123456');
        expect(envs.POSTGRES_URL).toBe('postgresql://postgres:123456@localhost:5432/NOC-TEST');
        expect(envs.POSTGRES_USER).toBe('postgres');
        expect(envs.POSTGRES_PASSWORD).toBe('123456');
        expect(envs.POSTGRES_DB).toBe('NOC-TEST');
    })

    test('should return error if not found env', async() => {
    
    jest.resetModules();
    process.env.PORT = 'ABC';

    try {
      await import('./envs.plugin');
      expect(true).toBe(false);


    } catch (error) {
      expect(`${error}`).toContain('"PORT" should be a valid integer');
    }
  })

});
