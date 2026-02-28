import { LogModel } from "../../data/mongo/models/log.model";
import {LogDataSource} from "../../domain/datasources/log.datasource";
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';

export  class MongoLogDataSource extends LogDataSource {
     async savelog(log: LogEntity): Promise<void> {
   await LogModel.create(log);
    };
      async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]>{
             const logs = await LogModel.find({
                level: severityLevel
             });

            return logs.map(mongoLog => LogEntity.fromObject(mongoLog.toObject()));
      
    };
}