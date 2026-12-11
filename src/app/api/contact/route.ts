import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed. Please review the highlighted fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const endpoint =
    process.env.CONTACT_FORM_ENDPOINT ||
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

  if (!endpoint) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Contact form submission service is not yet connected. Please configure CONTACT_FORM_ENDPOINT or use the direct contact details provided on this page.",
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...parsed.data,
        submittedAt: new Date().toISOString(),
        source: "aceworks-corporate-website",
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: `Submission service returned an error (HTTP ${upstream.status}). Please try again or reach out using our direct contact channels.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        message: "Your enquiry has been transmitted to our team.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error:
          "Unable to reach the configured submission service. Please try again later or contact us directly.",
      },
      { status: 502 }
    );
  }
}
