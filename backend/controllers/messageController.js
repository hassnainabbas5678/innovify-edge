import Message from "../models/Message.js";

// Public: contact form submit
export async function createMessage(req, res) {
  try {
    const { name, email, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: "Missing fields" });
    }

    const saved = await Message.create({
      name: String(name).trim(),
      email: String(email).trim(),
      message: String(message).trim()
    });

    return res.json({ success: true, data: saved });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
}

// Admin: inbox
export async function getMessages(req, res) {
  try {
    const list = await Message.find().sort({ createdAt: -1 });
    return res.json({ success: true, data: list });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
}

// Admin: mark read
export async function markMessageRead(req, res) {
  try {
    const { id } = req.params;
    const updated = await Message.findByIdAndUpdate(
      id,
      { status: "read" },
      { new: true }
    );
    if (!updated) return res.status(404).json({ success: false, error: "Not found" });
    return res.json({ success: true, data: updated });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
}

// Admin: delete
export async function deleteMessage(req, res) {
  try {
    const { id } = req.params;
    const deleted = await Message.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ success: false, error: "Not found" });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
}
