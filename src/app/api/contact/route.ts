import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { saved: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        saved: false,
        error: "Please check the highlighted form fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        saved: false,
        code: "SUPABASE_NOT_CONFIGURED",
        error:
          "Supabase database credentials are not configured yet. Your message was NOT saved online. Please reach GURUJI TRAVELS via phone (+91 9382914589 / +91 9932055203), WhatsApp (+91 9382914589), or email (rajchanda537@gmail.com).",
      },
      { status: 503 }
    );
  }

  try {
    const supabase = await createClient();
    if (!supabase) {
      return NextResponse.json(
        { saved: false, code: "SUPABASE_NOT_CONFIGURED", error: "Database unavailable." },
        { status: 503 }
      );
    }

    const d = parsed.data;
    const { error } = await supabase.from("contact_messages").insert({
      name: d.name,
      phone: d.phone || null,
      email: d.email,
      subject: d.subject || null,
      message: d.message,
      is_resolved: false,
    });

    if (error) {
      console.error("[api/contact] Supabase insert failed:", {
        code: error.code,
        message: error.message,
      });
      const isMissingTable = error.code === "42P01" || error.code === "PGRST205";
      return NextResponse.json(
        {
          saved: false,
          code: error.code || "DB_INSERT_ERROR",
          error: isMissingTable
            ? "The contact_messages table does not exist in Supabase yet. Please run supabase/schema.sql in the Supabase SQL Editor."
            : "Could not save your message right now. Please try again.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ saved: true }, { status: 201 });
  } catch (err) {
    console.error("[api/contact] Unexpected error:", err);
    return NextResponse.json(
      { saved: false, error: "Unexpected server error while saving message." },
      { status: 500 }
    );
  }
}
