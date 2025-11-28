import { Schema, model, Document, Types } from "mongoose";

export interface IHabitCategory extends Document {
  name: string;
  subcategories: string[];
  createdBy?: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const HabitCategorySchema = new Schema<IHabitCategory>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    subcategories: {
      type: [String],
      default: [],
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null, // null = system-defined categories
    },
  },
  { timestamps: true }
);

export default model<IHabitCategory>("HabitCategory", HabitCategorySchema);
