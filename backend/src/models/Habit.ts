import { Schema, model, Types } from 'mongoose';


export interface IHabit {
user: Types.ObjectId;
title: string;
category?: string;
frequency: 'daily' | 'weekly' | 'custom';
reminderTime?: string; // ISO time string hh:mm
startDate: Date;
completedDates: string[]; // ISO date strings YYYY-MM-DD
archived?: boolean;
}


const HabitSchema = new Schema<IHabit>({
user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
title: { type: String, required: true },
category: { type: String },
frequency: { type: String, default: 'daily' },
reminderTime: { type: String },
startDate: { type: Date, default: () => new Date() },
completedDates: { type: [String], default: [] },
archived: { type: Boolean, default: false }
}, { timestamps: true });


export default model<IHabit>('Habit', HabitSchema);