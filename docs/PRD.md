# Shopping Wishlist Web App — Product Requirements Document

## Project Overview

A web application that lets users save products from any online store by pasting a URL. The app scrapes product metadata (title, image, price) and displays saved items in an organised, responsive grid. Users can categorise items and filter by category.

**Stack:** React + TypeScript + Vite (frontend), Node.js + Express (backend), JSON file storage.

## User Stories

1. **As a user**, I can paste a product URL and have it added to my wishlist with its title, image, and price automatically extracted.
2. **As a user**, I can view all my saved items in a responsive card grid.
3. **As a user**, I can assign a category to any item (e.g. "Electronics", "Clothing").
4. **As a user**, I can filter my wishlist by category.
5. **As a user**, I can delete items I no longer want.
6. **As a user**, I can see which store each item comes from (source domain).

## Technical Architecture

### Frontend (Vite + React + TypeScript)
- **AddItemForm** — URL text input with submit button and loading indicator
- **ItemGrid** — CSS Grid layout, responsive (1→2→3→4 columns)
- **ItemCard** — Product image, title, price, domain badge, category badge, delete button, category edit
- **CategoryFilter** — Dropdown to filter items by category
- Plain CSS styling, no external UI framework

### Backend (Node.js + Express + TypeScript)
- REST API with JSON request/response
- URL scraping via axios + cheerio
- JSON file storage (`backend/data/items.json`)
- CORS enabled for local development

### Data Model

```typescript
interface WishlistItem {
  id: string;           // UUID
  url: string;          // Original product URL
  title: string;        // Scraped og:title or <title>
  image: string;        // Scraped og:image
  price: string;        // Scraped price or empty string
  description: string;  // Scraped og:description
  domain: string;       // Extracted source domain
  category: string;     // User-assigned category (default: "Uncategorised")
  createdAt: string;    // ISO 8601 timestamp
}
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/items` | Add item by URL. Body: `{ url: string }`. Scrapes metadata and saves. |
| `GET` | `/api/items` | List all items. Optional query: `?category=X`. |
| `DELETE` | `/api/items/:id` | Delete an item by ID. |
| `PATCH` | `/api/items/:id` | Update item fields. Body: `{ category?: string }`. |
| `GET` | `/api/categories` | List all unique categories. |

## MVP Acceptance Criteria

1. User can paste a URL and see the scraped product appear in the grid.
2. Items display image (with fallback), title, price (if available), source domain, and category.
3. User can assign/change a category on any item.
4. User can filter the grid by category.
5. User can delete items.
6. Layout is responsive across mobile, tablet, and desktop.
7. Errors (network failures, scrape failures) are shown to the user.
8. Backend builds and starts without errors.
9. Frontend builds without TypeScript errors.

## Out of Scope

- Chrome browser extension
- Automatic price tracking / price history
- User authentication / multi-user support
- Database (using JSON file for MVP)
- Deployment / hosting configuration
- Notifications or alerts
