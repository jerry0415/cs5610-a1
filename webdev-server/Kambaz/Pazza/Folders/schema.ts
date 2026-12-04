import mongoose from "mongoose";

// Same as frontend PazzaFolder type
const schema = new mongoose.Schema(
  {
    _id: String,
    course: String,
    name: String,
  },
  { collection: "pazza_folders" },
);

export default schema;
