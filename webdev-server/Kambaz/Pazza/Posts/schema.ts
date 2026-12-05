import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    _id: String,
    course: String,
    type: { type: String, enum: ["QUESTION", "NOTE"], required: true },
    summary: { type: String, required: true, maxlength: 100 },
    details: { type: String, required: true },
    folders: [String],
    visibility: {
      type: String,
      enum: ["EVERYONE", "SELECTED"],
      default: "EVERYONE",
    },
    visibleTo: { type: [String], default: [] },
    author: String,
    authorRole: String,
    viewers: { type: [String], default: [] },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: "pazza_posts" },
);

export default schema;
