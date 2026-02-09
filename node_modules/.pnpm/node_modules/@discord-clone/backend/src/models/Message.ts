import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage extends Document {
    channelId: mongoose.Types.ObjectId;
    senderId: mongoose.Types.ObjectId;
    content: string;
    type: 'text' | 'image' | 'voice';
    fileUrl?: string;
}

const MessageSchema: Schema = new Schema({
    channelId: { type: Schema.Types.ObjectId, ref: 'Channel', required: true },
    senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
    type: { type: String, enum: ['text', 'image', 'voice'], default: 'text' },
    fileUrl: { type: String },
}, { timestamps: true });

export default mongoose.model<IMessage>('Message', MessageSchema);
