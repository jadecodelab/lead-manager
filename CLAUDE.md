# CLAUDE.md

This project follows .specify/spec.md. Always check it before
implementing anything — data model, API shape, and status enum values
must match exactly. Do not build anything listed under "Out of scope"
unless explicitly asked.

Working structure: backend/ (Express + node:sqlite) and frontend/
(React + Vite) are separate folders. Keep backend and frontend files
in their respective folders — don't scaffold into the repo root.
