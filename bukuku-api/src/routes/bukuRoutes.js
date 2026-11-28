import express from "express";
import { BukuController } from "../controllers/bukuController.js";

const router = express.Router();

router.get("/", BukuController.getAll);
router.get("/:id", BukuController.getById);
router.post("/", BukuController.create);
router.put("/:id", BukuController.update);
router.delete("/:id", BukuController.remove);

export default router;
