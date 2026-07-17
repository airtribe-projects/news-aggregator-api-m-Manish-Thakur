import mongoose from "mongoose";

const preferenceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    categories: {
      type: [String],
      default: ["general"],
    },

    language: {
      type: String,
      default: "en",
    },

    country: {
      type: String,
      default: "us",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Preference", preferenceSchema);
