export enum LogSeverityLevel {
    LOW    = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH   = 'HIGH'
}

export interface LogEntityOptions {
    createdAt?: Date;
    message: string;
    level: LogSeverityLevel;
    origin: string;
}

export class LogEntity {
public level: LogSeverityLevel;
public message: string;
public createdAt: Date;
public origin: string;
    constructor(
      options: LogEntityOptions
    ) {
        const {message, level, origin, createdAt = new Date()} = options;
        this.message = message;
        this.level = level;
        this.createdAt = createdAt;
        this.origin = origin;
    }
static fromJson = (json: string): LogEntity => {
    const {message, level, createdAt, origin} = JSON.parse(json);
    if (!message || !level || !createdAt || !origin) {
        throw new Error('Invalid log data');
    }
    const log = new LogEntity({
        message,
        level,
        createdAt: new Date(createdAt),
        origin: origin
    });
    return log;
}

static fromObject = (object: {[key: string]: any}): LogEntity => {
    const {message, level, createdAt, origin} = object;
    if (!message || !level || !createdAt || !origin) {
        throw new Error('Invalid log data');
    }
    const log = new LogEntity({
        message,
        level,
        createdAt: new Date(createdAt),
        origin: origin
    });
    return log; 
}


}