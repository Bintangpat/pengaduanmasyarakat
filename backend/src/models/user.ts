import { Schema, model, Document } from 'mongoose';
import { z } from 'zod';

// Zod Validation Schema
export const UserZodSchema = z.object({
    name: z.string().min(3),
    email: z.string().email(),
    role: z.enum(['user', 'admin']).default('user'),
    oauthId: z.string().optional(),
});

// TypeScript Interface
export interface IUser extends Document {
    name: string;
    email: string;
    role: 'user' | 'admin';
    oauthId?: string;
}

const userSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    oauthId: { type: String },
}, { timestamps: true });

export const User = model<IUser>('User', userSchema);