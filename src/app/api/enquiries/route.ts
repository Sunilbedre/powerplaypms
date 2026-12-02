import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { checkRateLimit, createEnquiry, getSiteSettings, listEnquiries } from "@/lib/db";
import { sendEnquiryNotification } from "@/lib/mailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^[+\d\s()-]{8,18}$/;

export async function GET(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "All";
  const search = searchParams.get("search") || "";
  const items = await listEnquiries({ status, search });
  return NextResponse.json({ enquiries: items });
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    const allowed = await checkRateLimit(ip, 10, 15 * 60 * 1000);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many enquiries submitted recently. Please wait a few minutes or call +91 88616 23388." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot anti-spam check
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
    }

    const fullName = String(body.fullName || "").trim();
    const company = String(body.company || "").trim();
    const email = String(body.email || "").trim();
    const mobile = String(body.mobile || "").trim();
    const propertyLocation = String(body.propertyLocation || "").trim();
    const propertyType = String(body.propertyType || "").trim();
    const requiredService = String(body.requiredService || "").trim();
    const message = String(body.message || "").trim();
    const consent = Boolean(body.consent);
    const sourcePage = String(body.sourcePage || "/contact-us").slice(0, 200);

    const errors: Record<string, string> = {};
    if (fullName.length < 2) errors.fullName = "Please enter your full name.";
    if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
    if (!MOBILE_RE.test(mobile)) errors.mobile = "Please enter a valid mobile number.";
    if (propertyLocation.length < 2) errors.propertyLocation = "Please enter the property location.";
    if (!propertyType) errors.propertyType = "Please select a property type.";
    if (!requiredService) errors.requiredService = "Please select the required service.";
    if (message.length < 10) errors.message = "Please provide brief details about your requirements (at least 10 characters).";
    if (!consent) errors.consent = "Please accept the privacy consent to proceed.";

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 400 });
    }

    const enquiry = await createEnquiry({
      fullName,
      company,
      email,
      mobile,
      propertyLocation,
      propertyType,
      requiredService,
      message,
      consent,
      sourcePage,
      ipAddress: ip,
    });

    const settings = await getSiteSettings();
    const mailResult = await sendEnquiryNotification(enquiry, settings.email);

    return NextResponse.json(
      {
        success: true,
        referenceNo: enquiry.reference_no,
        message:
          "Thank you for contacting POWERPLAY. Your enquiry has been received. Our team will get in touch to discuss your requirements.",
        mailMode: mailResult.mode,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry POST error:", err);
    return NextResponse.json({ error: "Unable to process your enquiry right now." }, { status: 500 });
  }
}
