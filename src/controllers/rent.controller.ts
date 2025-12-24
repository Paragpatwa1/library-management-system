import { Request, Response } from "express";
import { books } from "./book.controller";

interface Rent {
  userName: string;
  bookId: number;
}

let rents: Rent[] = [];

 const rentBook = (req: Request, res: Response) => {
  const { userName, bookId } = req.body;

  const book = books.find(b => b.id === bookId);

  if (!book) return res.status(404).json({ message: "Book Not Found" });

  if (!book.available)                                                   //000
    return res.status(400).json({ message: "Book Already Rented" });

  book.available = false;                                           //111

  rents.push({ userName, bookId });                              //222

  res.json({ message: "Book Rented Successfully" });
};

 const getRentedBooks = (_req: Request, res: Response) => {
  res.json(rents);
};

export { rentBook, getRentedBooks };
