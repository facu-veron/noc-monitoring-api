import { LogModel } from "../../data/mongo/models/log.model";
import {LogDataSource} from "../../domain/datasources/log.datasource";
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';

export  class MongoLogDataSource extends LogDataSource {
     async savelog(log: LogEntity): Promise<void> {
        const newLog = await LogModel.create(log);
        console.log('Log saved to MongoDB:', newLog);
    };
      async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]>{
             const logs = await LogModel.find({
                level: severityLevel
             });

            return logs.map(mongoLog => LogEntity.fromObject(mongoLog.toObject()));
      
    };
}