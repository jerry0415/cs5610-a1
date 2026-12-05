import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    _id: String,
    post: String,
    course: String,
    content: { type: String, required: true },
    author: String,
    authorRole: String,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: "pazza_answers" },
);

export default schema;
