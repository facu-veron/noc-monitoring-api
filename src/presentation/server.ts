import { CheckService } from "../domain/use-cases/checks/check-service";
import { FileSystemDataSource } from "../infrastructure/datasources/file-system.datasource";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository.imp";
import { CronService } from "./cron/cron-service";


const fileSystemLogRepository = new LogRepositoryImpl(
    new FileSystemDataSource(),
);
export class Server {
public static start() {

console.log('Server started');
CronService.createJob("*/5 * * * * *", () => {
    new CheckService(
        fileSystemLogRepository,
        (result) => console.log('Success:', result),
        (error) => console.error('Error:', error)
     ).execute('https://www.google.com');
});
   
}
}
