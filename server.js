const express = require("express");
const path = require("path");
const roadmap = require("./data/roadmap.json");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// API: check whether the backend is running
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "AI Roadmap API is running" });
});

// API: send all roadmap data, with optional search and level filters
app.get("/api/roadmap", (req, res) => {
  const search = (req.query.search || "").toLowerCase().trim();
  const level = (req.query.level || "all").toLowerCase();

  let results = roadmap;
  if (level !== "all") results = results.filter(item => item.level.toLowerCase() === level);
  if (search) {
    results = results.filter(item =>
      `${item.title} ${item.description} ${item.topics.join(" ")}`.toLowerCase().includes(search)
    );
  }
  res.json({ count: results.length, roadmap: results });
});

// Any other route loads the website
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`AI Roadmap website is running at http://localhost:${PORT}`);
});