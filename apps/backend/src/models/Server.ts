import mongoose, { Schema, Document } from 'mongoose';

export interface IServer extends Document {
    name: string;
    icon?: string;
    ownerId: mongoose.Types.ObjectId;
    members: mongoose.Types.ObjectId[];
    channels: mongoose.Types.ObjectId[];
}

const ServerSchema: Schema = new Schema({
    name: { type: String, required: true },
    icon: { type: String },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    channels: [{ type: Schema.Types.ObjectId, ref: 'Channel' }],
}, { timestamps: true });

export default mongoose.model<IServer>('Server', ServerSchema);
