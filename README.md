# Shopping Wishlist Web App

Save products from any online store by pasting a URL. The app scrapes product metadata (title, image, price) and displays saved items in an organised, responsive grid with category management.

## Prerequisites

- Node.js 18+
- npm

## Installation

```bash
# Install all dependencies (backend + frontend)
npm run install:all
```

## Running

```bash
# Start both backend and frontend in development mode
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Building

```bash
npm run build
```

## API Endpoints

| Method   | Path               | Description                                     |
| -------- | ------------------ | ----------------------------------------------- |
| `POST`   | `/api/items`       | Add item by URL. Body: `{ url: string }`        |
| `GET`    | `/api/items`       | List items. Optional query: `?category=X`       |
| `DELETE` | `/api/items/:id`   | Delete an item                                  |
| `PATCH`  | `/api/items/:id`   | Update item fields. Body: `{ category: string }`|
| `GET`    | `/api/categories`  | List unique categories                          |

## Project Structure

```
├── backend/          # Express API server
│   ├── src/
│   │   ├── index.ts      # Server entry point & routes
│   │   ├── scraper.ts    # URL scraping with cheerio
│   │   ├── store.ts      # JSON file storage
│   │   └── types.ts      # TypeScript interfaces
│   └── data/items.json   # Item storage
├── frontend/         # Vite + React app
│   ├── src/
│   │   ├── App.tsx
│   │   ├── api.ts        # API client functions
│   │   ├── components/   # React components
│   │   └── index.css     # Styles
│   └── index.html
└── docs/PRD.md       # Product requirements
```
