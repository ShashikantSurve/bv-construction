import { NextResponse } from "next/server";

interface EnquiryPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  location?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;
    const fullName = body.fullName?.trim() ?? "";
    const phone = (body.phone ?? "").replace(/[\s\-+()]/g, "");
    const email = body.email?.trim() ?? "";
    const service = body.service?.trim() ?? "";
    const location = body.location?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid full name." },
        { status: 400 }
      );
    }

    if (!/^\d{10,13}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!service || !location || message.length < 10) {
      return NextResponse.json(
        { error: "Please complete all required enquiry fields." },
        { status: 400 }
      );
    }

    // Production note: connect an email provider (e.g. Resend, Nodemailer, Formspree)
    // or CRM webhook here using environment variables.
    console.info("[BV Construction Enquiry - Demo Mode]", {
      fullName,
      phone,
      email: email || "Not provided",
      service,
      location,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        mode: "demo",
        message: "Enquiry validated and logged successfully.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
