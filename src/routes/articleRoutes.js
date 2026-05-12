import express from "express";
import { validateObjectId } from "../middlewares/validateId.js";
import { uploadImageMulter } from "../middlewares/uploadImgMulter.js";
const articleRouter = express.Router();

import {
  getArticles,
  getArticleById,
  createArticle,
  deleteArticle,
  updateArticle,
  uploadImage,
  getImage,
  search,
} from "../controllers/articlesController.js";

//{/:amount}{/:skip}
articleRouter.get("/articles/search/:searchCriteria", search);
articleRouter.get("/articles{/:amount}{/:skip}", getArticles);
articleRouter.get("/articles/:id", getArticleById);
articleRouter.post("/articles", createArticle);
articleRouter.delete("/articles/:id", deleteArticle);
articleRouter.put("/articles/:id", updateArticle);
articleRouter.post(
  "/articles/:id/uploadImage",
  [validateObjectId, uploadImageMulter],
  uploadImage
);
articleRouter.get("/article/image/:imgId", getImage);

export { articleRouter };
