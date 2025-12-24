import express from "express";
import { rentBook, getRentedBooks } from "../controllers/rent.controller";

const router = express.Router();

router.post("/rent", rentBook);           
router.get("/rented", getRentedBooks); 

export default router;

