import express from "express";
import {
  addBook,
  updateBook,
  deleteBook,
  getAvailableBooks
} from "../controllers/book.controller";

const router = express.Router();    

router.post("/add", addBook);     
router.put("/update/:id", updateBook);    
router.delete("/delete/:id", deleteBook);
router.get("/available", getAvailableBooks);

export default router;
