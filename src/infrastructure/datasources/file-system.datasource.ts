import fs from 'fs';
import { LogDataSource } from "../../domain/datasources/log.datasource";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";

export class FileSystemDataSource  implements LogDataSource {
    private readonly logPath        = 'logs/';
    private readonly allLogsPath    = `${this.logPath}logs-all.log`;
    private readonly lowLogsPath    = `${this.logPath}logs-low.log`;
    private readonly mediumLogsPath = `${this.logPath}logs-medium.log`;
    private readonly highLogsPath   = `${this.logPath}logs-high.log`;
    
    constructor () {
       this.createLogsFiles();
               
    }

    private createLogsFiles = () => {
        if (!fs.existsSync(this.logPath)) {
            fs.mkdirSync(this.logPath);
        } 
        [this.allLogsPath, this.lowLogsPath, this.mediumLogsPath, this.highLogsPath].forEach(path => {
            if (!fs.existsSync(path)) {
                fs.writeFileSync(path, '');
            }
        });
    }
  
    async savelog(newLog: LogEntity): Promise<void> {
        const logAsJson = JSON.stringify(newLog) + '\n';

        fs.appendFileSync(this.allLogsPath, logAsJson);

        if(newLog.level === LogSeverityLevel.LOW) {
            fs.appendFileSync(this.lowLogsPath, logAsJson);
            return;
        }

        if (newLog.level === LogSeverityLevel.MEDIUM) {
            fs.appendFileSync(this.mediumLogsPath, logAsJson);
        }else {
            fs.appendFileSync(this.highLogsPath, logAsJson);
        }
    }

    private getLogsFromFile = (path: string): LogEntity[] => {
        const content = fs.readFileSync(path, 'utf-8');
        const logs = content.split('\n').filter(line => line.trim() !== '').map(line => LogEntity.fromJson(line));
        return logs;
    }

    async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
        switch (severityLevel) {
            case LogSeverityLevel.LOW:
                return this.getLogsFromFile(this.lowLogsPath);
            case LogSeverityLevel.MEDIUM:
                return this.getLogsFromFile(this.mediumLogsPath);
            case LogSeverityLevel.HIGH:
                return this.getLogsFromFile(this.highLogsPath);
            default:
                throw new Error(`Invalid severity level: ${severityLevel}`);
        }
    }
}