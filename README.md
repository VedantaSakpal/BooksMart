# BooksMart

Student marketplace for new and used books. This first phase provides user registration, login, JWT-based protected routes, and a persistent login experience.

## Run locally

1. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` and `JWT_SECRET`.
2. Install dependencies: `npm run install:all`
3. Start client and server: `npm run dev` (do not run only `npm run client` if you need to sign up or log in)
4. Open the client URL shown in the terminal (normally `http://localhost:5173`).

The Express API runs on `http://localhost:5000` by default.
