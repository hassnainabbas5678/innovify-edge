import Project from "../models/Project.js";

// Public list (Portfolio page)
export async function listProjectsPublic(req, res) {
  try {
    const { category } = req.query;
    const filter = {};

    if (category && category !== "All") filter.category = category;

    const projects = await Project.find(filter).sort({ createdAt: -1 });
    return res.json({ success: true, data: projects });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
}

// Public: single project
export async function getProjectById(req, res) {
  try {
    const p = await Project.findById(req.params.id);
    if (!p) return res.status(404).json({ success: false, error: "Not found" });
    return res.json({ success: true, data: p });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
}

// Admin: create
export async function createProject(req, res) {
  try {
    const { title, category, description, tags, imageUrl, liveUrl, featured } = req.body || {};

    if (!title || !category || !description) {
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    const project = await Project.create({
      title: String(title).trim(),
      category: String(category).trim(),
      description: String(description).trim(),
      tags: Array.isArray(tags) ? tags : [],
      imageUrl: imageUrl ? String(imageUrl).trim() : "",
      liveUrl: liveUrl ? String(liveUrl).trim() : "",
      featured: Boolean(featured)
    });

    return res.json({ success: true, data: project });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
}

// Admin: update
export async function updateProject(req, res) {
  try {
    const { title, category, description, tags, imageUrl, liveUrl, featured } = req.body || {};

    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      {
        ...(title !== undefined ? { title: String(title).trim() } : {}),
        ...(category !== undefined ? { category: String(category).trim() } : {}),
        ...(description !== undefined ? { description: String(description).trim() } : {}),
        ...(tags !== undefined ? { tags: Array.isArray(tags) ? tags : [] } : {}),
        ...(imageUrl !== undefined ? { imageUrl: String(imageUrl || "").trim() } : {}),
        ...(liveUrl !== undefined ? { liveUrl: String(liveUrl || "").trim() } : {}),
        ...(featured !== undefined ? { featured: Boolean(featured) } : {})
      },
      { new: true }
    );

    if (!updated) return res.status(404).json({ success: false, error: "Not found" });
    return res.json({ success: true, data: updated });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
}

// Admin: delete
export async function deleteProject(req, res) {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, error: "Not found" });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
}
