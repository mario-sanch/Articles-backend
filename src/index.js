import { connection } from "./database/connection.js";
import express from "express";
import cors from "cors";
import { articleRouter } from "./routes/articleRoutes.js";

connection();

const app = express();

const port = 3900;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", articleRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
