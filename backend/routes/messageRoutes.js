import express from "express";
import {
  createMessage,
  getMessages,
  markMessageRead,
  deleteMessage
} from "../controllers/messageController.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Public
router.post("/", createMessage);

// Admin
router.get("/", requireAuth, requireAdmin, getMessages);
router.patch("/:id/read", requireAuth, requireAdmin, markMessageRead);
router.delete("/:id", requireAuth, requireAdmin, deleteMessage);

export default router;
