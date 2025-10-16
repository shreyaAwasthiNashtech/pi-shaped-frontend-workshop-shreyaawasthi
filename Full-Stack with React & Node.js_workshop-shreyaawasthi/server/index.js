// server/index.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory array to store notes
let notes = [];

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
}

// GET /api/notes → return all notes
app.get("/api/notes", (req, res) => {
  res.status(200).json(notes);
});

// POST /api/notes → add a new note
app.post("/api/notes", (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== "string" || !text.trim()) {
    return res.status(400).json({ error: "Text is required" });
  }
  const newNote = { id: generateId(), text: text.trim() };
  notes.unshift(newNote);
  res.status(201).json(newNote);
});

// DELETE /api/notes/:id → delete a note by ID
app.delete("/api/notes/:id", (req, res) => {
  const { id } = req.params;
  const initialLength = notes.length;
  notes = notes.filter((n) => n.id !== id);
  if (notes.length === initialLength) {
    return res.status(404).json({ error: "Note not found" });
  }
  res.json({ success: true });
});

// Root endpoint
app.get("/", (req, res) => {
  res.send("✅ QuickNotes API is running...");
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
