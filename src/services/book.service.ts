import { prisma } from "../prisma/client";

interface Book {
    getAll: () => Promise<any[]>;
    getById: (id: number) => Promise<any | null>;
    create: (data: any) => Promise<any>;
    update: (id: number, data: any) => Promise<any>;
    delete: (id: number) => Promise<any>;
    getByAuthorId: (authorId: number) => Promise<any[]>;
}
export const BookService : Book = {
    getAll: async () => {
        return await prisma.book.findMany();
    }
    ,
    getById: async (id: number) => {
        return await prisma.book.findUnique({
            where: {
                id: id
            }
        });
    }
    ,
    create: async (data: any) => {
        return await prisma.book.create({
            data: data
        });
    }
    ,
    update: async (id: number, data: any) => {
        return await prisma.book.update({
            where: {
                id: id
            },
            data: data
        });
    }
    ,
    delete: async (id: number) => {
        return await prisma.book.delete({
            where: {
                id: id
            }
        });
    },
    getByAuthorId: async (authorId: number) => {
        return await prisma.book.findMany({
            where: {
                authorId: authorId
            }
        });
    }
}