import mongoose from 'mongoose';

const LogSchema = new mongoose.Schema({
    message: { type: String, required: true },
    level: { type: String, required: true, enum: ['LOW', 'MEDIUM', 'HIGH'], default: 'LOW' },
    origin: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});


export const LogModel = mongoose.model('Log', LogSchema); 