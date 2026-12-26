# khesir.com

My portfolio: games, art and software. Built with React, TypeScript, Vite and
Tailwind, and hosted on Vercel.

## Run it

```sh
npm install
npm run dev
```

Copy `.env.sample` to `.env.local` first if you want the résumé link and the
contact form. The site also works without it.

| Command             | What it does                      |
| ------------------- | --------------------------------- |
| `npm run build`     | Type check and build into `dist/` |
| `npm run typecheck` | Type check only                   |
| `npm run lint`      | Lint and formatting               |
| `npm test`          | Tests                             |

## Where things are

- `src/data/` has the works, experience, tags and links.
- `public/works/` has the pictures, named `name-width.webp`.
- `public/og/` has one share picture per page.
- `supabase/portfolio.sql` has the tables and access rules in the Khesir Studio
  project on Supabase.

Works and experience are read from Supabase. The copy in `src/data/` shows
first, and stays when Supabase cannot be reached, so update both. After adding a
work, also add its address to `public/sitemap.txt`; a test checks this.

Every `VITE_` setting is public. Never put a password or secret key in one.
