import { Request, Response } from "express";

interface Book {
  id: number;
  title: string;
  author: string;
  available: boolean;
}

 let books: Book[] = [];
let idCounter = 1;

 const addBook = (req: Request, res: Response) => {
  const { title, author } = req.body;

  if (!title || !author)
    return res.status(400).json({ message: "Title & Author required" });

  const newBook: Book = {
    id: idCounter++,
    title,
    author,
    available: true
  };

  books.push(newBook);
  res.status(201).json({ message: "Book Added", book: newBook });
};

 const updateBook = (req: Request, res: Response) => {
  const id = Number(req.params.id);                                   //000
  const book = books.find(b => b.id === id);                          //111

  if (!book) return res.status(404).json({ message: "Book Not Found" });

  const { title, author } = req.body;

  if (title) book.title = title;
  if (author) book.author = author;

  res.json({ message: "Book Updated", book });
};

 const deleteBook = (req: Request, res: Response) => {
  const id = Number(req.params.id);                  //000
  const index = books.findIndex(b => b.id === id);    //111

  if (index === -1) return res.status(404).json({ message: "Book Not Found" });

  books.splice(index, 1);                       //222

  res.json({ message: "Book Deleted" });
};

 const getAvailableBooks = (_req: Request, res: Response) => {
  const availableBooks = books.filter(b => b.available);
  res.json(availableBooks);
};

export { books, addBook, updateBook, deleteBook, getAvailableBooks };