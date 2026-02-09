import mongoose, { Schema, Document } from 'mongoose';

export interface IInvite extends Document {
    code: string;
    serverId: mongoose.Types.ObjectId;
    inviterId: mongoose.Types.ObjectId;
    expiresAt?: Date;
    uses: number;
    maxUses?: number;
}

const InviteSchema: Schema = new Schema({
    code: { type: String, required: true, unique: true },
    serverId: { type: Schema.Types.ObjectId, ref: 'Server', required: true },
    inviterId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    expiresAt: { type: Date },
    uses: { type: Number, default: 0 },
    maxUses: { type: Number },
}, { timestamps: true });

export default mongoose.model<IInvite>('Invite', InviteSchema);
