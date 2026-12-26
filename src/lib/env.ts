// Everything named VITE_ ends up in the public JavaScript. Never put a password
// or a private key here. The Supabase publishable key is made to be public: the
// row level security rules in supabase/portfolio.sql decide what it can do.
const read = (value: string | undefined) => value?.trim() ?? '';

export const RESUME_URL = read(import.meta.env.VITE_RESUME_URL);
export const SUPABASE_URL = read(import.meta.env.VITE_SUPABASE_URL).replace(
	/\/+$/,
	'',
);
export const SUPABASE_KEY = read(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_KEY);
