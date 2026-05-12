import validator from "validator";

const validateArticle = (article) => {
  let isValid = true;
  let missingData = "";

  if (validator.isEmpty(article.title)) {
    isValid = false;
    missingData = "Title";
  }

  if (validator.isEmpty(article.content)) {
    isValid = false;
    missingData = missingData.isEmpty() ? "Content" : missingData + ", Content";
  }

  const msg = `missing data: ${missingData}`;

  return { isValid, msg };
};

export { validateArticle };
