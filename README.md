# PADMINI — Smart Inventory Management Dashboard — TECHLURA Task 04

A full-stack inventory dashboard with Admin/Staff role-based access, product CRUD, pagination, sorting, search, live database summary cards and two charts.

## Technology
- React + Vite frontend
- Node.js + Express REST API
- PostgreSQL database (Supabase PostgreSQL compatible)
- JWT authentication and bcrypt password hashing
- Recharts, Jest, Supertest, GitHub Actions

## Features mapped to the internship brief
1. **Two roles:** Admin can create, update and delete inventory. Staff can view inventory and dashboard only. Role checks are enforced by Express middleware on the API, not just hidden in the UI.
2. **CRUD business entity:** Inventory products with name, SKU, category, quantity and price.
3. **Data management:** Search by name/SKU/category, pagination (8 per page), and sorting.
4. **Dashboard:** Total products, total units, low-stock count, inventory value; category bar chart and stock-level doughnut chart use PostgreSQL query results.
5. **Tests and CI:** Jest unit tests, Supertest health endpoint integration test, GitHub Actions on pushes and pull requests.
6. **Security:** bcrypt hashes, JWT expiry, Zod validation, Helmet, CORS allow-list, API rate limiting, parameterized SQL, environment-based secrets.

## Run locally
Requirements: Node.js 20+, PostgreSQL 14+ and npm.

### 1. Database
Create a PostgreSQL database, then run:

```bash
cd backend
psql "$DATABASE_URL" -f schema.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env
# Set DATABASE_URL, JWT_SECRET (32+ random characters), FRONTEND_URL
npm install
npm run seed
npm run dev
```
API runs at `http://localhost:5000`. Health check: `/api/health`.

### 3. Frontend
In a second terminal:
```bash
cd frontend
cp .env.example .env
# Set VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

### Demo accounts
- Admin: `admin@example.com` / `AdminDemo@123`
- Staff: `staff@example.com` / `StaffDemo@123`

Change or remove demo credentials before any public deployment. The seed script inserts these accounts only if their email addresses do not already exist.

## API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/inventory` | Admin, Staff | Search, sort and paginate products |
| POST | `/api/inventory` | Admin | Create product |
| PUT | `/api/inventory/:id` | Admin | Update product |
| DELETE | `/api/inventory/:id` | Admin | Delete product |
| GET | `/api/dashboard/summary` | Admin, Staff | Summary and chart data |
| GET | `/api/health` | Public | Health check |

## Testing
```bash
cd backend
npm install
npm test
```
The API tests need `JWT_SECRET` set. The GitHub Actions workflow creates a PostgreSQL service, runs the schema, executes backend tests and builds the frontend. For local CI-equivalent testing, set `DATABASE_URL` and `JWT_SECRET` in the environment before running tests.

## Deployment guide
### Database — Supabase
1. Create a Supabase project and copy its PostgreSQL connection string from Project Settings → Database.
2. Run `backend/schema.sql` in the Supabase SQL Editor.
3. Use the connection string as `DATABASE_URL` in the backend host. Enable `DB_SSL=true` if required by the selected connection string.

### Backend — Render
1. Create a Web Service from the GitHub repository; set root directory to `backend`.
2. Build command: `npm install`; start command: `npm start`.
3. Add `DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL` and `DB_SSL=true` as environment variables.
4. Run the seed script once from a secure shell/job if demo data is needed. Do not expose secrets in GitHub or screenshots.

### Frontend — Vercel
1. Import the repository into Vercel and set root directory to `frontend`.
2. Build command: `npm run build`; output directory: `dist`.
3. Set `VITE_API_URL` to the deployed backend URL plus `/api`.
4. Update backend `FRONTEND_URL` to the deployed Vercel origin and redeploy the backend.

## Security considerations
- Never commit `.env` files, database URLs, JWT secrets or real credentials.
- Use a unique long random JWT secret and rotate it if exposed.
- Restrict CORS to the exact frontend origin.
- API requests use parameterized SQL; dynamic sort column is selected from an allow-list.
- Validate request bodies and constrain pagination/search input.
- Helmet adds common HTTP security headers; rate limiting reduces abusive request volume.
- Use HTTPS in production and a managed database with backups.
- Demo accounts are for evaluation only; disable or change them before public use.

## Known limitations / future improvements
- JWT is stored in browser localStorage in this demo; an HttpOnly Secure SameSite cookie would be preferable for a hardened production deployment.
- No password reset, invitation flow, audit log, file uploads or multi-tenant organization support.
- Demo seed credentials must be changed before public use.
- Rate limits are in-memory per server instance; distributed deployments should use a shared store.
- The demo dashboard shows current inventory aggregates, not historical trends.
- Add pagination and broader integration tests for production acceptance.

## Submission checklist
- [ ] Add your own GitHub repository URL to the submission form.
- [ ] Add deployed frontend and backend demo URLs after deployment.
- [ ] Capture screenshots of Admin login, Staff restrictions, CRUD, dashboard charts and passing GitHub Actions.
- [ ] Record a short walkthrough video and explain the implementation.
- [ ] Replace demo credentials and verify all environment variables before sharing.
