# Switching on accounts (login + cloud sync)

The site works without this: everyone is a **guest** and progress stays in that browser.
To let people create accounts and sync revisions across devices, connect a free Supabase project.

1. Go to https://supabase.com, sign in, and **New project** (free tier is fine). Pick any name and a database password (keep it to yourself).
2. In the project, open **SQL Editor → New query**, paste this and press **Run**:

```sql
create table public.progress (
  user_id uuid primary key references auth.users on delete cascade,
  display_name text,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);
alter table public.progress enable row level security;
create policy "read own"   on public.progress for select using (auth.uid() = user_id);
create policy "insert own" on public.progress for insert with check (auth.uid() = user_id);
create policy "update own" on public.progress for update using (auth.uid() = user_id);
```

3. **Authentication → URL Configuration**: set Site URL to `https://gopitherobot.github.io/podcast/` and add the same as a Redirect URL.
4. Optional: **Authentication → Providers → Email**, turn off *Confirm email* so friends can sign in straight away.
5. **Project Settings → API**: copy the **Project URL** and the **publishable** key (`sb_publishable_…`, or the legacy **anon public** key) into `assets/config.js`:

```js
window.PODCAST_CONFIG = { supabaseUrl: 'https://xxxx.supabase.co', supabaseAnonKey: 'eyJ...' };
```

The anon key is meant to be public; row-level security above means each user can only read and write their own row.
Never put the *service_role* key in this file.
