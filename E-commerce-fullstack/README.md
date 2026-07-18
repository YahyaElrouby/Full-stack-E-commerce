# E-commerce — Full Stack

This project now has a complete backend wired up to the existing React frontend, both talking
to a MongoDB database via Mongoose.

```
E-commerce/
  App backend/    Express + TypeScript + MongoDB API
  App fontend/    React + Vite storefront (folder name kept as-is from the original upload)
```

## 1. Backend

```bash
cd "E-commerce/App backend"
npm install
```

`.env` is already set up to use the database you mentioned:

```
DATABASE_URL=mongodb://localhost:27017/store_project
```

Make sure MongoDB is running locally, then seed some sample products:

```bash
npm run seed
```

Start the API:

```bash
npm run dev
```

It runs on **http://localhost:8080**. See `App backend/README.md` for the full route list.

## 2. Frontend

```bash
cd "E-commerce/App fontend"
npm install
npm run dev
```

It runs on **http://localhost:5173** (Vite default) and talks to the backend via
`App fontend/.env`:

```
VITE_API_URL=http://localhost:8080/api
```

## What's wired up now

- **Auth**: Register/Login pages now call your backend (`/api/auth/register`, `/api/auth/login`)
  instead of dummyjson.com. JWT + user profile are stored in Redux and `localStorage`, and every
  API call automatically attaches the token.
- **Products**: The products list and product-detail pages fetch from your backend
  (`/api/products`) instead of dummyjson.com. A seed script populates a small starter catalog with
  the same field shape the UI already expected (title, price, images, rating, stock, reviews...),
  so almost nothing had to change on the frontend besides the URL.
- **Cart**: Kept as a client-side (Redux + localStorage) cart, like the original — so people can
  browse and add to cart without logging in. "Proceed to Checkout" now calls the new
  `/api/orders` endpoint, which validates stock, creates a real `Order` document, decrements
  product stock, and clears the cart. There's also a full server-side cart API
  (`/api/cart`) available if you'd rather persist carts per-user going forward.
- **Database**: Added Mongoose models for `Product`, `Cart`, and `Order` (there was already a
  `User` model, which I extended with optional `firstName`/`lastName`/`email` to match the
  registration form).

## Bugs fixed along the way
- The backend's `.env` lived in `src/.env`, but `dotenv.config()` reads from the project root —
  so none of those variables were actually being loaded. Moved it to the backend root.
- `GET /auth/me` was registered as `"me"` instead of `"/me"` (Express would never have matched it).
- JWTs were signed with no expiry — now honor `EXPIRED_IN` from `.env`.
- `cors` was a listed dependency but never actually used in `index.ts` — now it's wired in with
  `CLIENT_URL` from `.env`, so the frontend can actually call the API from the browser.
- `userRoutes.ts` was an empty stub — filled in with (admin-only) list/get-by-id endpoints.
- The frontend imported `Cart`, `Contact`, and `Products` pages using the wrong case
  (`./pages/cart/cart` etc.) — this happened to work on Windows/Mac (case-insensitive
  filesystems) but would break the build on Linux/CI. Fixed to match the actual filenames.

## Making yourself an admin

Register a normal account, then in the Mongo shell:

```js
use store_project
db.users.updateOne({ username: "yourname" }, { $set: { role: "admin" } })
```

Admins can create/update/delete products (`POST/PUT/DELETE /api/products`) and view/manage all
orders (`GET /api/orders`, `PUT /api/orders/:id/status`).
