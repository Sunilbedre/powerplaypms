import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteEnquiry, updateEnquiry } from "@/lib/db";
import type { EnquiryStatus } from "@/lib/types";

const VALID_STATUSES: EnquiryStatus[] = ["New", "Contacted", "In Progress", "Qualified", "Closed"];

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId)) {
    return NextResponse.json({ error: "Invalid enquiry ID" }, { status: 400 });
  }

  const body = await request.json();
  if (body.status && !VALID_STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = await updateEnquiry(numId, {
    status: body.status,
    internal_notes: typeof body.internal_notes === "string" ? body.internal_notes : undefined,
  });

  if (!updated) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }
  return NextResponse.json({ enquiry: updated });
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId)) {
    return NextResponse.json({ error: "Invalid enquiry ID" }, { status: 400 });
  }

  const deleted = await deleteEnquiry(numId);
  if (!deleted) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
