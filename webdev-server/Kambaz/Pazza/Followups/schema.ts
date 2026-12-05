import mongoose from "mongoose";

// nested replies on each follow-up, do not exist without a follow-up
const replySchema = new mongoose.Schema(
  {
    _id: String,
    content: String,
    author: String,
    parentReply: { type: String, default: null },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: false },
);

const schema = new mongoose.Schema(
  {
    _id: String,
    post: String,
    course: String,
    content: { type: String, required: true },
    author: String,
    resolved: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    replies: { type: [replySchema], default: [] },
  },
  { collection: "pazza_followups" },
);

export default schema;
