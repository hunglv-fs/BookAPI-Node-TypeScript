import express from "express";
import { BookController } from "../controllers/book.controller";
export const bookRouter = express.Router();

bookRouter.get("/", BookController.getAll);
bookRouter.get("/:id", BookController.getById);
bookRouter.post("/", BookController.create);
bookRouter.get("/author/:id", BookController.getAuthorById);