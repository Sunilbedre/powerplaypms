import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { listEnquiries } from "@/lib/db";

function escapeCsv(val: unknown): string {
  let str = String(val ?? "");
  // Prevent CSV formula injection
  if (/^[=+\-@]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "All";
  const search = searchParams.get("search") || "";
  const items = await listEnquiries({ status, search });

  const headers = [
    "Reference No",
    "Date (UTC)",
    "Status",
    "Full Name",
    "Company",
    "Email",
    "Mobile",
    "Property Location",
    "Property Type",
    "Required Service",
    "Message",
    "Source Page",
    "Internal Notes",
  ];

  const rows = items.map((e) =>
    [
      e.reference_no,
      e.created_at,
      e.status,
      e.full_name,
      e.company,
      e.email,
      e.mobile,
      e.property_location,
      e.property_type,
      e.required_service,
      e.message,
      e.source_page,
      e.internal_notes,
    ]
      .map(escapeCsv)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\r\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="powerplay-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
