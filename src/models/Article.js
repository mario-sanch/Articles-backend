import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  image: {
    type: String,
    required: true,
    default: "default.png",
  },
});

const articleModel = mongoose.model("Article", articleSchema);

export { articleModel };
