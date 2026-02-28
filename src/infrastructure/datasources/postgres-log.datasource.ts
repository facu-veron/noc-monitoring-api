import { prismaConfig } from "../../config/plugins/prisma.plugin";
import {LogDataSource} from "../../domain/datasources/log.datasource";
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';

export  class PostgresLogDataSource extends LogDataSource {
     async savelog(log: LogEntity): Promise<void> {
        const newLog = await prismaConfig.logModel.create({
        data: {
            message: log.message,
            level: log.level,
            origin: log.origin
        }
    });

    console.log('Log saved to PostgreSQL via Prisma:', newLog);
    };
      async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]>{
             const logs = await prismaConfig.logModel.findMany({
                where: {
                    level: severityLevel
                }
             });
             console.log(`Logs with severity ${severityLevel} retrieved from PostgreSQL via Prisma:`, logs);    

            return logs.map(log => LogEntity.fromObject(log));
    };
}
