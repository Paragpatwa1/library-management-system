import express from "express";
import cors from "cors";
import bookRoutes from "./routes/book.routes";
import rentRoutes from "./routes/rent.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/books", bookRoutes);
app.use("/api/rent", rentRoutes);

export default app;





