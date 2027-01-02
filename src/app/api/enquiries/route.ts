import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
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

  const parsed = enquirySchema.safeParse(body);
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
          "Supabase database credentials are not configured yet on this server. Your enquiry was NOT saved online. Please send your details directly via phone (+91 9382914589 / +91 9932055203), WhatsApp (+91 9382914589), or email (rajchanda537@gmail.com).",
      },
      { status: 503 }
    );
  }

  try {
    const supabase = await createClient();
    if (!supabase) {
      return NextResponse.json(
        {
          saved: false,
          code: "SUPABASE_NOT_CONFIGURED",
          error: "Database client unavailable. Please send your enquiry via WhatsApp.",
        },
        { status: 503 }
      );
    }

    const d = parsed.data;
    // Generate reference_code server-side so we do NOT call .select() after insert.
    // Anonymous visitors only have INSERT RLS permission on public.enquiries (never SELECT).
    const referenceCode = `GT-${randomBytes(4).toString("hex").toUpperCase()}`;

    const { error } = await supabase.from("enquiries").insert({
      reference_code: referenceCode,
      customer_name: d.customer_name,
      phone: d.phone,
      email: d.email,
      destination: d.destination,
      package_name: d.package_name || null,
      travel_date: d.travel_date || null,
      travellers: d.travellers,
      days: d.days,
      budget: d.budget || null,
      special_requirements: d.special_requirements || null,
      status: "new",
      admin_notes: null,
    });

    if (error) {
      console.error("[api/enquiries] Supabase insert failed:", {
        code: error.code,
        message: error.message,
      });

      const isMissingTable = error.code === "42P01" || error.code === "PGRST205";
      return NextResponse.json(
        {
          saved: false,
          code: error.code || "DB_INSERT_ERROR",
          error: isMissingTable
            ? "The enquiries table does not exist in Supabase yet. Please run supabase/schema.sql in the Supabase SQL Editor, then try again."
            : "Unable to save your enquiry to the database right now. Please try again or reach us on WhatsApp.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        saved: true,
        reference_code: referenceCode,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/enquiries] Unexpected error:", err);
    return NextResponse.json(
      {
        saved: false,
        error: "Unexpected server error while saving enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}
