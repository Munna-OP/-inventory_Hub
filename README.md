# InventoryHub

![Logo](public/quickcart.jpg)

This repository (InventoryHub) contains the frontend (React + Vite) and a simple Express/MongoDB backend for an inventory management group project.

![Preview](public/preview.png)

## Requirements

- Node.js 18+ (or a recent LTS)
- pnpm (recommended) or npm/yarn
- MongoDB running locally or a connection URI

## Quick start (development)

1. Clone the repo and install dependencies:

```bash
git clone https://github.com/DebaA17/inventory_Hub.git
cd inventory_Hub
pnpm install
```

2. Start the frontend (Vite dev server):

Open a terminal and run:

```bash
pnpm dev
```

3. Start the backend (Express/Mongo server) in a separate terminal:

```bash
pnpm -C server dev
```

Before starting the backend, create or update the server environment file `server/.env` with your configuration (MongoDB URI, JWT secret, port, etc.). Example:

```env
# server/.env
MONGODB_URI=mongodb://127.0.0.1:27017/shopping
PORT=5174
JWT_SECRET=change_this_secret
COOKIE_SECURE=false
SEED_DEMO=true
```

4. Create an admin user (once the server is running):

```bash
pnpm -C server make-admin --email admin@test.in --name "Admin" --password "123456"
```

5. (Optional) Import demo data into MongoDB:

```bash
pnpm -C server import-fakestore
```

The frontend runs on `http://localhost:5173` and the server on `http://localhost:5174` by default.

## Starting for production / preview

- Build frontend and preview:

```bash
pnpm build
pnpm preview
```

- Start server in production mode (ensure `server/.env` points to a production database and `SEED_DEMO=false`):

```bash
pnpm -C server start
```

## Scripts (useful commands)

- `pnpm dev` — run Vite dev server
- `pnpm -C server dev` — run backend in watch mode
- `pnpm -C server start` — run backend (production)
- `pnpm -C server import-fakestore` — import demo products/users into MongoDB

## Notes

## Create an admin user

If you need to create an administrator account manually, run the following command from the repo root. It uses the server's helper script to create an admin user:

```bash
pnpm -C server make-admin --email admin@test.in --name "Admin" --password "123456"
```

Adjust the `--email`, `--name`, and `--password` values as needed for your admin user.


- The server expects a MongoDB URI in `MONGODB_URI`. If you use a hosted MongoDB (Atlas), set that connection string in `server/.env`.
- Change `JWT_SECRET` to a strong secret for production.
- If you prefer `npm` or `yarn`, replace `pnpm` commands accordingly (e.g., `npm install`, `npm run dev`).

## Security / Vulnerability reporting

If you discover a security issue, please report it privately (GitHub Security Advisory is preferred). You can import the project's PGP public key with this command:

```bash
# import the public key
curl -s "https://keys.openpgp.org/vks/v1/by-fingerprint/B521D1095C63E077EAE854E96805708F78A19272" | gpg --import
```

Attach any encrypted report (if you prepare one) to the private advisory or include it in a private message to the maintainers(me).

