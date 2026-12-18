import express from "express";
import { getAllnotes,getNoteById, createnotes, updatenotes, deletenotes } from "../controllers/notesController.js";

const router = express.Router();

router.get("/",getAllnotes);

router.get("/:id",getNoteById); 

router.post("/",createnotes);

router.put("/:id",updatenotes);

router.delete("/:id",deletenotes);

export default router;