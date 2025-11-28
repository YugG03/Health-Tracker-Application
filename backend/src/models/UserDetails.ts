import { Schema, model, Types } from "mongoose";

export interface IUserDetails {
  userId: Types.ObjectId;
  height: number;
  weight: number;
  gender: string;
  preferredCategories: Types.ObjectId[];
  preferredSubcategories: string[];
}

const UserDetailsSchema = new Schema<IUserDetails>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },

  height: { type: Number, required: true },
  weight: { type: Number, required: true },
  gender: { type: String, required: true },

  // NEW FIELDS
  preferredCategories: [
    {
      type: Schema.Types.ObjectId,
      ref: "HabitCategory",
      default: [],
    },
  ],

  preferredSubcategories: {
    type: [String],
    default: [],
  },
});

export default model<IUserDetails>("UserDetails", UserDetailsSchema);
