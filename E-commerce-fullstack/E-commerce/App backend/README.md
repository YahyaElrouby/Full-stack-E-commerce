# E-commerce API (Backend)

Express + TypeScript + MongoDB (Mongoose) backend for the storefront.

## Setup

```bash
cd "App backend"
npm install
```

Edit `.env` (already created) if needed — it currently points at:

```
DATABASE_URL=mongodb://localhost:27017/store_project
```

Make sure your local MongoDB is running, then seed the product catalog:

```bash
npm run seed
```

Start the dev server:

```bash
npm run dev
```

Server runs on `http://localhost:8080` (health check: `GET /api/health`).

## API overview

All routes are prefixed with `/api`.

### Auth (`/api/auth`)
- `POST /auth/register` — body: `{ username, password, firstName?, lastName?, email? }` → `{ token, user }`
- `POST /auth/login` — body: `{ username, password }` → `{ token, user }`
- `GET /auth/me` — requires `Authorization: Bearer <token>` → current user profile

### Products (`/api/products`) — public reads, admin writes
- `GET /products?limit=10&skip=0&search=&category=` → `{ products, total, skip, limit }`
- `GET /products/categories` → `{ categories }`
- `GET /products/:id` → single product
- `POST /products` (admin) — create
- `PUT /products/:id` (admin) — update
- `DELETE /products/:id` (admin) — delete

### Cart (`/api/cart`) — requires login
- `GET /cart` → `{ items, totalPrice }`
- `POST /cart` — body: `{ productId, quantity? }`
- `PUT /cart/:productId` — body: `{ quantity }`
- `DELETE /cart/:productId` — remove one item
- `DELETE /cart` — clear cart

### Orders (`/api/orders`) — requires login
- `POST /orders` — checkout: turns the current server-side cart into an order, decrements stock, clears the cart
- `GET /orders/mine` — your past orders
- `GET /orders/:id` — a single order (owner or admin)
- `GET /orders` (admin) — all orders
- `PUT /orders/:id/status` (admin) — update order status

## Making a user an admin

There's no signup flag for this on purpose. Register normally, then flip the role directly in Mongo:

```js
db.users.updateOne({ username: "yourname" }, { $set: { role: "admin" } })
```

## Notes on what changed from the original scaffold
- Fixed `.env` not loading (it lived in `src/.env`, but `dotenv.config()` reads from the project root).
- Fixed the `/auth/me` route (was missing its leading slash).
- Fixed JWTs never expiring (now uses `EXPIRED_IN`).
- Added `cors` (dependency existed but was never wired up).
- Filled in `userRoutes.ts` (was a stub).
- Added `Product`, `Cart`, and `Order` models plus their controllers/routes/validation.
- Added an admin-role middleware and a product seed script.
