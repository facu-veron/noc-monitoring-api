import { CronService } from './cron-service';

describe('cron-service.ts CronService', () => {
    const mockTick = jest.fn();

    test('should crate a cron job', (done) => {
        const job = CronService.createJob('* * * * * *', mockTick);
        setTimeout(() => {
            expect(mockTick).toHaveBeenCalledTimes(2);
            job.stop();
            done();
        }, 2000);
    }
    );
}); 