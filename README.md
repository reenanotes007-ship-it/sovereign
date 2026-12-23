# SOVRÉIGNE

A luxury jewellery experience built with Next.js (App Router), TypeScript, Tailwind CSS and Supabase.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

Without Supabase keys the site runs on the built-in content in `lib/content/defaults.json`.
The admin panel needs Supabase. See **MANUAL.md** for setup, content editing and deployment.

| Folder | Contents |
| --- | --- |
| `app/(frontend)` | Public pages |
| `app/admin`, `app/auth`, `app/api` | Admin panel, sign-in, publish endpoint |
| `components`, `hooks`, `types` | Interface code |
| `lib` | Supabase clients, auth, Markdown, content, utilities |
| `supabase` | `01_master_schema.sql`, `02_admin_schema.sql`, `03_orders_inventory.sql` |
| `public` | Images, icons, fonts (font licences included) |

Scripts: `npm run typecheck`, `npm run seed:sql` (regenerates the starting content in the first SQL file from `defaults.json`).
