import fs from "fs";
import path from "path";
import { WishlistItem } from "./types";

const DATA_FILE = path.join(__dirname, "..", "data", "items.json");

export function readItems(): WishlistItem[] {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function writeItems(items: WishlistItem[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
}
