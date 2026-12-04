# Tinotenda Mutenda | Portfolio

**Live site:** https://www.tinotenda.me
**Also available at:** https://portfolio-tino-eight.vercel.app
**Video walkthrough:** https://youtu.be/uOuGggmuPk4
**Repo:** https://github.com/tin0-0/portfolio

A personal portfolio site for an IT Programming student and aspiring software developer in Johannesburg, South Africa. It shows my projects (each with a full case study), my skills, a CV download and a contact form, and it has a login for the admin side. It also includes work I have built for real clients.

## Built with

- Next.js (App Router), React and TypeScript
- Tailwind CSS
- Supabase (Postgres database and authentication)
- Vercel (hosting), with a custom domain (`tinotenda.me`) connected through DNS
- A custom canvas starfield background (`components/Galaxy.tsx`)

## Pages

| Route | What it does |
| --- | --- |
| `/` | Home page with intro |
| `/about` | About me |
| `/projects` | Project list, loaded from Supabase, with a case study per project |
| `/skills` | Skills |
| `/contact` | Contact form, saved to the database, plus CV download |
| `/login` | Login for the admin area |
| `/admin` | Admin area (login required) |

## Run it locally

1. Clone the repo and open the project folder (the one that contains `package.json`).

   ```bash
   git clone https://github.com/tin0-0/portfolio.git
   cd portfolio
   ```

2. Install dependencies.

   ```bash
   npm install
   ```

3. Create a file named `.env.local` in the project root (see the next section).

4. Start the dev server.

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000.

## Environment variables

Create `.env.local` with these names. Get the values from your own Supabase project (Project Settings, then API). Never commit this file; it is listed in `.gitignore`.

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

The anon key is designed to be public and is protected by Row Level Security. No service role key is used anywhere in this project.

## Supabase setup

1. Create a new project at https://supabase.com.
2. In the SQL editor, create the tables the site uses.

   ```sql
   create table public.contact_messages (
     id uuid not null default gen_random_uuid(),
     name text not null,
     email text not null,
     message text not null,
     created_at timestamp with time zone null default now(),
     constraint contact_messages_pkey primary key (id),
     constraint contact_messages_email_check check (char_length(email) >= 3 and char_length(email) <= 200),
     constraint contact_messages_message_check check (char_length(message) >= 1 and char_length(message) <= 2000),
     constraint contact_messages_name_check check (char_length(name) >= 1 and char_length(name) <= 100)
   );

   create table public.projects (
     id uuid not null default gen_random_uuid(),
     title text not null,
     slug text not null,
     summary text not null,
     problem text null,
     role text null,
     stack text[] null default '{}'::text[],
     screenshots text[] null default '{}'::text[],
     live_url text null,
     repo_url text null,
     next_steps text null,
     featured boolean null default false,
     created_at timestamp with time zone null default now(),
     sort_order integer null default 0,
     constraint projects_pkey primary key (id),
     constraint projects_slug_key unique (slug)
   );
   ```

3. Create an admin user under Authentication, then Users, and copy that user's UUID.

4. Turn on Row Level Security and add the policies. Replace `YOUR-ADMIN-USER-UUID` with the UUID from step 3.

   ```sql
   alter table public.projects enable row level security;
   alter table public.contact_messages enable row level security;

   -- projects: anyone can read, only the owner can write
   create policy "Public can read projects"
   on public.projects for select
   to public
   using (true);

   create policy "Owner can write projects"
   on public.projects for all
   to authenticated
   using ((select auth.uid()) = 'YOUR-ADMIN-USER-UUID'::uuid)
   with check ((select auth.uid()) = 'YOUR-ADMIN-USER-UUID'::uuid);

   -- contact_messages: anyone can send, only the owner can read
   create policy "Anyone can send a message"
   on public.contact_messages for insert
   to anon, authenticated
   with check (true);

   create policy "Owner can read messages"
   on public.contact_messages for select
   to authenticated
   using ((select auth.uid()) = 'YOUR-ADMIN-USER-UUID'::uuid);
   ```

5. In Authentication, then URL Configuration, set the Site URL and add your own domain (for example `http://localhost:3000` while developing) to the Redirect URLs.

6. Log in on the `/login` page with the admin user's email and password.

## How Supabase is used

- **Auth:** Supabase Auth handles login. A logged-in user gets a session and a unique user ID. The `/admin` page is only available to a logged-in user.
- **Database:** project data and contact messages are stored in Postgres.
- **Row Level Security:** the database itself enforces who can read or write each row, so access control does not depend only on the front-end code.
- **Contact form protection:** a hidden honeypot field catches simple bots, and the table has length limits on every column.

## Deployment and domain

The site is deployed on Vercel from the `main` branch of this repo. The custom domain `tinotenda.me` was registered through the GitHub Student Developer Pack (Namecheap) and connected to Vercel with an A record for the root domain and a CNAME record for `www`. The original Vercel address (`portfolio-tino-eight.vercel.app`) still works.

## Secrets check

I checked that no keys, tokens or `.env` files are in the repo or its git history (searched for tracked env files, `service_role`, and key patterns). `.env.local` is ignored by git.

## How I used AI tools

I used Claude (Anthropic) as a coding coach during this project. It helped me with:

- Planning my weekly milestones and checking my work against the brief
- Debugging errors (for example, an import path issue and the `next/image` error for screenshots)
- Starting versions of the animated star background and the mobile menu components, which I tested and integrated
- Walking me through connecting my custom domain to Vercel
- Drafting wording for case study sections, my video talking points and the first version of this README, which I edited and checked

I reviewed the code I used and I am responsible for everything in this repo.

## Known gaps

- No automated tests yet.
- The contact form has a honeypot and database length limits, but no server-side rate limiting.
- Lighthouse Performance on mobile is about 69 (Accessibility, Best Practices and SEO are 100), mostly because of the animated background and large screenshots.
- Admin features are basic.

## With more time

- Add tests and server-side rate limiting
- Optimise and resize the screenshots to improve performance
- Add more case study detail and real results for each project
- Improve the admin area

## Author

Tinotenda Mutenda, IT Programming student at Unicollege, Johannesburg.
[GitHub](https://github.com/tin0-0) · [LinkedIn](https://www.linkedin.com/in/tinotenda-mutenda)