import express from "express";
import {
  listProjectsPublic,
  createProject,
  updateProject,
  deleteProject,
  getProjectById
} from "../controllers/projectController.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Public
router.get("/", listProjectsPublic);
router.get("/:id", getProjectById);

// Admin (protected)
router.post("/", requireAuth, requireAdmin, createProject);
router.put("/:id", requireAuth, requireAdmin, updateProject);
router.delete("/:id", requireAuth, requireAdmin, deleteProject);

export default router;
