import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import penulisRoutes from "./routes/penulisRoutes.js";
import bukuRoutes from "./routes/bukuRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
app.use(cors());           // izinkan PWA (domain lain) memanggil API ini
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    nama: "BukuKu API",
    versi: "1.0.0",
    endpoints: ["/api/penulis", "/api/buku"],
  });
});

app.use("/api/penulis", penulisRoutes);
app.use("/api/buku", bukuRoutes);

app.use(notFound);
app.use(errorHandler);

// Di Vercel aplikasi dijalankan sebagai serverless function (tanpa listen)
const port = process.env.PORT || 3000;
if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

export default app;
