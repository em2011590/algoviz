import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  totalXP: number;
  streak: number;
  completedLessons: string; // Stored as JSON string to match previous implementation
  bookmarks: string[]; // Saved algorithm ids
  profileSettings: string; // Stored as JSON string
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  totalXP: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  completedLessons: { type: String, default: "[]" },
  bookmarks: { type: [String], default: [] },
  profileSettings: {
    type: String,
    default: JSON.stringify({
      showHints: true,
      quizMode: true,
      autoPlayVisualizer: false,
      preferredCategory: "all",
    }),
  },
  createdAt: { type: Date, default: Date.now }
});

// Avoid re-defining the model if it already exists (Next.js hot reloads)
export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
