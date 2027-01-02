"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowLeft, Loader2, Lock, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface AdminLoginClientProps {
  supabaseConfigured: boolean;
}

export function AdminLoginClient({ supabaseConfigured }: AdminLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabaseConfigured) return;
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError || !data.user) {
        setError(signInError?.message || "Invalid email or password.");
        setLoading(false);
        return;
      }

      const { data: adminRow } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (!adminRow) {
        await supabase.auth.signOut();
        setError("This account is not authorized as an admin in public.admin_users.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Could not complete sign-in. Please verify your Supabase connection.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 flex items-center justify-center p-5">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 sm:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="h-16 w-16 rounded-2xl bg-navy-50 border border-border-soft p-2 flex items-center justify-center">
            <Image
              src="/images/guruji-logo.png"
              alt="GURUJI TRAVELS"
              width={56}
              height={56}
              className="object-contain w-full h-full"
            />
          </div>
          <div>
            <p className="font-extrabold text-xl text-navy-900 tracking-tight">
              GURUJI <span className="text-orange-500">TRAVELS</span>
            </p>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted mt-0.5 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
              Secure Admin Portal
            </p>
          </div>
        </div>

        {!supabaseConfigured && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950 space-y-1.5 leading-relaxed">
            <p className="font-bold flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              Supabase not configured yet
            </p>
            <p>
              Set <code className="font-mono bg-white px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code className="font-mono bg-white px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in{" "}
              <code className="font-mono bg-white px-1 rounded">.env.local</code>, then run{" "}
              <code className="font-mono bg-white px-1 rounded">supabase/schema.sql</code> to enable real admin authentication.
            </p>
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 text-xs font-medium text-red-900 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              disabled={!supabaseConfigured || loading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@yourdomain.com"
              className="w-full h-12 rounded-xl border border-border-soft bg-navy-50/40 px-4 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-60"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              disabled={!supabaseConfigured || loading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-12 rounded-xl border border-border-soft bg-navy-50/40 px-4 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={!supabaseConfigured || loading}
            className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:bg-slate-300 text-white font-bold text-sm transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Sign In to Dashboard
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-border-soft">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-navy-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
