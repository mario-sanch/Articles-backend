import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "src/images/articles/");
  },

  filename: (req, file, cb) => {
    cb(null, "article" + Date.now() + file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedExtensions = /jpeg|jpg|png|gif/;
  const extension = allowedExtensions.test(
    path.extname(file.originalname).toLowerCase()
  );

  const mimetype = allowedExtensions.test(file.mimetype);

  if (extension && mimetype) {
    return cb(null, true);
  } else {
    return cb(
      new Error("wrong file format, only jpeg, jpg, png and gif allowed")
    );
  }
};

const uploads = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
});

const uploadImageMulter = (req, res, next) => {
  uploads.single("file")(req, res, (err) => {
    if (err) {
      return res
        .status(400)
        .json({ status: "error", message: err.message || "error" });
    }

    if (!req.file) {
      return res
        .status(400)
        .json({ status: "error", message: "No file attached" });
    }

    next();
  });
};

export { uploadImageMulter };
