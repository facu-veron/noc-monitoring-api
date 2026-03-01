import { CronJob } from "cron";

type CornTime = string | Date;
type OnTick = () => void;

export class CronService {
    startCronJob() {
        throw new Error('Method not implemented.');
    }
    static createJob(cronTime: CornTime, onTick: OnTick) {
        const job = new CronJob(
        cronTime,
        onTick,
        );
        job.start();

        return job;
    }
}