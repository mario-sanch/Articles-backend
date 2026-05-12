//const mongoose = require("mongoose");
import { mongoose } from "mongoose";

const connection = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/my_blog");
    console.log("Successfyly connected to db my_blog");
  } catch (err) {
    console.log(err);
    throw new Error("An error occured connecting to db");
  }
};

/*module.exports = {
  connection,
};*/

export { connection };
