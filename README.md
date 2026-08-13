# Lead Manager

A small full-stack app for tracking sales leads: add a lead, view them in a
table, edit status, delete, and filter by status.

**Stack**

- Frontend: React + Vite (plain JavaScript)
- Backend: Node.js + Express
- Database: SQLite, via Node's built-in `node:sqlite` module
- Communication: REST API, JSON over HTTP

---

## Running it

Requires Node.js 22.5+ (for `node:sqlite`).

**1. Backend**

```bash
cd backend
npm install
npm start
```

Runs on `http://localhost:4000`. Creates `leads.db` automatically on first run.

**2. Frontend**

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:5173`. The dev server proxies `/api/*` requests
to the backend (see `vite.config.js`), so the frontend never hardcodes a
backend URL.

---

## API

| Method | Path             | Description                             |
| ------ | ---------------- | --------------------------------------- |
| GET    | `/api/leads`     | List leads. Optional `?status=` filter. |
| POST   | `/api/leads`     | Create a lead.                          |
| PATCH  | `/api/leads/:id` | Update a lead (any subset of fields).   |
| DELETE | `/api/leads/:id` | Delete a lead.                          |

Valid `status` values: `New`, `Contacted`, `Qualified`, `Not Interested`.

---

## Process

I used a spec-driven workflow to keep everything aligned:

1. **Wrote `.specify/spec.md`** before implementing — the
   Lead entity, the five features, the API contract, and an explicit
   out-of-scope list. This was the source of truth for everything after.

2. **Added `CLAUDE.md`** at the repo root so Claude Code would check
   `spec.md` automatically at the start of each session, instead of me
   re-pasting the spec into every prompt.

3. **Used Claude (chat) to plan the build order and draft prompts**,
   one feature at a time — backend schema → CRUD → validation, then
   frontend scaffold → form → table → status edit → delete → filter.
   Each prompt was scoped to a single feature, given to Claude Code
   one at a time.

4. **Verified every feature manually before moving to the next one** —
   ran the endpoints with `Invoke-RestMethod`, clicked through the
   actual UI in a browser, checked the Network tab for the status
   filter, and confirmed database state directly.

5. **Committed after each verified feature**, conventional-commit
   style (`feat:`, `chore:`, `docs:`), so the git history maps
   one-to-one to the spec's feature list.

---

## Design decisions

- **Status updates are optimistic** — the dropdown reflects the change
  immediately, and rolls back with an alert if the server request fails,
  so the UI feels instant without hiding real failures.
- **Delete uses click-to-confirm** (button becomes "Confirm?" on first
  click) instead of a modal — enough friction to prevent accidental
  deletes without interrupting the flow.
- **Validation lives on the backend**; the frontend only does a
  required-field check for fast feedback. The backend is the actual
  source of truth (email format, valid status enum).

---

## Future improvements

- Edit name/company/email
- Sorting and search on the leads table
- Pagination once lead counts grow
- Automated tests (API + component)
- Basic auth / user-scoped leads
