import express from "express";
import { PenulisController } from "../controllers/penulisController.js";

const router = express.Router();

router.get("/", PenulisController.getAll);
router.get("/:id", PenulisController.getById);
router.post("/", PenulisController.create);
router.put("/:id", PenulisController.update);
router.delete("/:id", PenulisController.remove);

export default router;
