import { NextResponse } from "next/server";

type LeadPayload = {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  country?: string;
  budget?: string;
  projectType?: string;
  message?: string;
};

/**
 * Lightweight lead endpoint.
 * Later: wire Resend / Nodemailer / CRM / Google Sheet here.
 * For now: validates + returns success so the UI feels complete.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;

    if (!body.fullName?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    // Future: await sendEmail(body) / await saveToSheet(body)
    console.info("[lead]", {
      fullName: body.fullName,
      email: body.email,
      phone: body.phone,
      country: body.country,
      budget: body.budget,
      projectType: body.projectType,
      company: body.company,
    });

    return NextResponse.json({
      ok: true,
      message: "Thanks — your inquiry was received. We’ll reply shortly.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process the request." },
      { status: 500 },
    );
  }
}
