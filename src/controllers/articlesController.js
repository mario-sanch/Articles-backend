import { articleModel } from "../models/Article.js";
import { validateArticle } from "../helpers/validator.js";
import fs from "node:fs/promises";
import path from "path";

const __dirname = import.meta.dirname;

let date = Date.now;

const getArticles = async (req, res) => {
  try {
    // validate these values
    const amount = req.params.amount || 5;
    const skip = req.params.skip || 0;

    const articles = await articleModel
      .find()
      .skip(skip)
      .limit(amount)
      .sort({ date: -1 });

    res.status(200).json({ articles: articles });
  } catch (err) {
    res.status(500).json({ error: "An error ocurred getting articles" });
  }
};

const getArticleById = async (req, res) => {
  try {
    // validate this value
    const id = req.params.id;

    const article = await articleModel.findById(id);

    if (!article) {
      res.status(404).json({ msg: `no article with id: ${id}` });
    }

    res.status(200).json(article);
  } catch (err) {
    res.status(500).json(err);
  }
};

const createArticle = async (req, res) => {
  try {
    const newArticle = req.body;

    const { isValid, msg } = validateArticle(newArticle);

    if (!isValid) {
      throw new Error(msg);
    }

    const article = new articleModel(newArticle);

    const savedArticle = await article.save();

    res.status(201).json({ article: savedArticle });
  } catch (err) {
    res.status(500).json({ err });
  }
};

const deleteArticle = async (req, res) => {
  try {
    // validate with middleware
    const id = req.params.id;

    const article = await articleModel.findById(id);

    if (!article) {
      res.status(404).json({ message: "the article was not found" });
    }

    const deletedArticle = await articleModel.findByIdAndDelete(id);

    res
      .status(204)
      .json({ message: "Article deleted", deletedArticle: deletedArticle });
  } catch (err) {
    res.status(500).json({ error: "Error deleting article" });
  }
};

const updateArticle = async (req, res) => {
  try {
    const articleId = req.params.id;

    const articleToUpdate = req.body;

    const { isValid, msg } = validateArticle(articleToUpdate, res);

    if (!isValid) {
      throw new Error(msg);
    }

    const updatedArticle = await articleModel.findByIdAndUpdate(
      articleId,
      articleToUpdate,
      { new: true }
    );

    if (!updatedArticle) {
      return res.status(404).json({ msg: "article not found" });
    }

    res.status(200).json({ status: "Success", updatedArticle });
  } catch (err) {
    res.status(500).json({ status: "Error", message: err.message });
  }
};

const uploadImage = async (req, res) => {
  try {
    const articleId = req.params.id;

    const article = await articleModel.findById(articleId);

    if (!article) {
      if (req.file) {
        await fs.unlink(req.file.path);
      }
      return res
        .status(400)
        .json({ status: "error", message: "article not found" });
    }

    if (article.image) {
      const oldImgPath = path.join(
        __dirname,
        "../images/articles",
        article.image
      );

      try {
        await fs.unlink(oldImgPath);
      } catch (err) {}
    }

    const result = await articleModel.findOneAndUpdate(
      { _id: articleId },
      { image: req.file.filename },
      { new: true }
    );

    if (!result) {
      return res.status(404).json({ message: "article not found" });
    }

    res.status(200).json({ status: "success", article: result });
  } catch (err) {
    res.status(500).json({ message: "Error uploading image" });
  }
};

const getImage = async (req, res) => {
  try {
    const imgId = req.params.imgId;

    const imageRoute = `./src/images/articles/${imgId}`;

    await fs.access(imageRoute);

    return res.status(200).sendFile(path.resolve(imageRoute));
  } catch (err) {
    if (err.code === "ENOENT") {
      return res
        .status(400)
        .json({ status: "error", message: "File does not exists" });
    }

    res.status(400).json("Error getting image");
  }
};

const search = async (req, res) => {
  try {
    const search = req.params.searchCriteria;

    const articles = await articleModel
      .find({
        $or: [
          { title: { $regex: search, $options: "i" } },
          { content: { $regex: search, $options: "i" } },
        ],
      })
      .sort({ date: -1 })
      .exec();

    res.status(200).json({ status: "success", articles });
  } catch (err) {
    return res
      .status(404)
      .json({ status: "error", message: "No articles found" });
  }
};

export {
  getArticles,
  getArticleById,
  createArticle,
  deleteArticle,
  updateArticle,
  uploadImage,
  getImage,
  search,
};
