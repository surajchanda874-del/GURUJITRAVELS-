function readSupabaseUrl(): string | undefined {
  const raw =
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL;
  return raw?.trim().replace(/\/+$/, "") || undefined;
}

function readSupabaseAnonKey(): string | undefined {
  const raw =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY;
  return raw?.trim() || undefined;
}

export function isSupabaseConfigured(): boolean {
  const url = readSupabaseUrl();
  const anonKey = readSupabaseAnonKey();
  if (!url || !anonKey) return false;
  if (
    url.includes("your-project-ref") ||
    anonKey.includes("your-supabase-anon-key") ||
    anonKey.includes("PASTE_YOUR_ANON_KEY_HERE")
  ) {
    return false;
  }
  return url.startsWith("https://") || url.startsWith("http://");
}

export function getSupabaseConfig() {
  const url = readSupabaseUrl();
  const anonKey = readSupabaseAnonKey();
  if (!url || !anonKey || !isSupabaseConfigured()) {
    throw new Error(
      "Supabase environment variables are not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) in your environment."
    );
  }
  return { url, anonKey };
}
