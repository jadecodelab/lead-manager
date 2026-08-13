# Lead Manager — Spec

## Entity: Lead

- id (auto)
- name (required, string)
- company (required, string)
- email (required, valid email format)
- status (required, enum: New | Contacted | Qualified | Not Interested, default "New")

## Features (in priority order)

1. Add a lead (form: name, company, email)
2. View all leads (table)
3. Edit status (dropdown, inline)
4. Delete a lead (with confirm)
5. Filter by status

## API

- GET /api/leads?status=
- POST /api/leads
- PATCH /api/leads/:id
- DELETE /api/leads/:id

## Out of scope (for time)

- Editing name/company/email
- Auth
- Tests
