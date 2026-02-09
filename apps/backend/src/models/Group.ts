import mongoose, { Schema, Document } from 'mongoose';

export interface IGroup extends Document {
    name: string;
    ownerId: mongoose.Types.ObjectId;
    members: mongoose.Types.ObjectId[];
}

const GroupSchema: Schema = new Schema({
    name: { type: String, required: true },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

export default mongoose.model<IGroup>('Group', GroupSchema);
