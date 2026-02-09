import mongoose, { Schema, Document } from 'mongoose';

export interface IChannel extends Document {
    name: string;
    serverId: mongoose.Types.ObjectId;
    type: 'text' | 'voice';
}

const ChannelSchema: Schema = new Schema({
    name: { type: String, required: true },
    serverId: { type: Schema.Types.ObjectId, ref: 'Server', required: true },
    type: { type: String, enum: ['text', 'voice'], default: 'text' },
}, { timestamps: true });

export default mongoose.model<IChannel>('Channel', ChannelSchema);
