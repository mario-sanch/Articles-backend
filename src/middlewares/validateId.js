import mongoose from "mongoose";

const validateObjectId = (req, res, next) => {
  const id = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(400)
      .json({ status: "Error", message: "The format of the Id is not valid" });
  }
  next();
};

export { validateObjectId };
