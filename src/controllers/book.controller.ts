import { Request, Response } from "express";
import { BookService } from "../services/book.service";
import { z } from "zod";

const BookSchema = z.object({
    id: z.number().optional(),
    title: z.string(),
    authorId: z.number(),
    published: z.boolean().optional(),
    publishedAt : z.date().optional(),
    createdAt: z.date().optional(),
    updatedAt: z.date().optional(),
});

export const BookController = {
    async getAll (req: Request, res: Response) {
        const books = await BookService.getAll();
        res.json(books);
    },
    async getById (req: Request, res: Response){
        const id = Number(req.params.id);
        const book = await BookService.getById(id);
        if (!book) return res.status(404).json({ message: "Book not found" });
        res.json(book);
    },
    async create (req: Request, res: Response){
        const parsed = BookSchema.safeParse(req.body); // 

        if (!parsed.success) return res.status(400).json(parsed.error);
        const book = await BookService.create(parsed.data);
        res.status(201).json(book);
    },
    async getAuthorById (req: Request, res: Response){
        const id = Number(req.params.id);
        const book = await BookService.getByAuthorId(id);
        if (!book) return res.status(404).json({ message: "Book not found" });
        res.json(book);
    }
};

