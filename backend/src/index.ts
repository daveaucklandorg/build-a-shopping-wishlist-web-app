import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";
import { readItems, writeItems } from "./store";
import { scrapeUrl, extractDomain } from "./scraper";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// POST /api/items — add item by URL
app.post("/api/items", async (req, res) => {
  const { url } = req.body;

  if (!url || typeof url !== "string") {
    res.status(400).json({ error: "url is required" });
    return;
  }

  try {
    const scraped = await scrapeUrl(url);
    const item = {
      id: uuidv4(),
      url,
      title: scraped.title || url,
      image: scraped.image,
      price: scraped.price,
      description: scraped.description,
      domain: extractDomain(url),
      category: "Uncategorised",
      createdAt: new Date().toISOString(),
    };

    const items = readItems();
    items.unshift(item);
    writeItems(items);

    res.status(201).json(item);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to scrape URL";
    res.status(422).json({ error: message });
  }
});

// GET /api/items — list all items, optionally filter by category
app.get("/api/items", (_req, res) => {
  let items = readItems();
  const category = _req.query.category as string | undefined;
  if (category) {
    items = items.filter((i) => i.category === category);
  }
  res.json(items);
});

// DELETE /api/items/:id
app.delete("/api/items/:id", (req, res) => {
  const items = readItems();
  const index = items.findIndex((i) => i.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: "Item not found" });
    return;
  }
  items.splice(index, 1);
  writeItems(items);
  res.status(204).end();
});

// PATCH /api/items/:id — update item fields
app.patch("/api/items/:id", (req, res) => {
  const items = readItems();
  const item = items.find((i) => i.id === req.params.id);
  if (!item) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  const { category } = req.body;
  if (category !== undefined) {
    item.category = category;
  }

  writeItems(items);
  res.json(item);
});

// GET /api/categories — list unique categories
app.get("/api/categories", (_req, res) => {
  const items = readItems();
  const categories = [...new Set(items.map((i) => i.category))].sort();
  res.json(categories);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
