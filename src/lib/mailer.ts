import nodemailer from "nodemailer";
import type { EnquiryRecord } from "./types";

export async function sendEnquiryNotification(
  enquiry: EnquiryRecord,
  recipientEmail: string
): Promise<{ sent: boolean; mode: "smtp" | "log"; error?: string }> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || user || "no-reply@powerplaypfs.in";

  if (!host || !user || !pass) {
    console.info(
      `[POWERPLAY Mailer - Local Log Mode] New enquiry ${enquiry.reference_no} for ${recipientEmail} from ${enquiry.full_name} (${enquiry.email}, ${enquiry.mobile}) — Service: ${enquiry.required_service}`
    );
    return { sent: false, mode: "log" };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"POWERPLAY Website Enquiries" <${from}>`,
      to: recipientEmail,
      replyTo: enquiry.email,
      subject: `[${enquiry.reference_no}] New Property Enquiry — ${enquiry.required_service}`,
      text: [
        `New Enquiry Received — POWERPLAY Property and Facility Solutions`,
        `Reference No: ${enquiry.reference_no}`,
        `Submitted At: ${enquiry.created_at}`,
        `Source Page: ${enquiry.source_page}`,
        ``,
        `Full Name: ${enquiry.full_name}`,
        `Company / Organisation: ${enquiry.company || "N/A"}`,
        `Email Address: ${enquiry.email}`,
        `Mobile Number: ${enquiry.mobile}`,
        `Property Location: ${enquiry.property_location}`,
        `Property Type: ${enquiry.property_type}`,
        `Required Service: ${enquiry.required_service}`,
        ``,
        `Requirements:`,
        enquiry.message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #172B3D; max-width: 640px;">
          <div style="background: #052747; color: #FFFFFF; padding: 20px 24px; border-radius: 6px 6px 0 0;">
            <h2 style="margin: 0; font-size: 20px;">New Website Enquiry — ${enquiry.reference_no}</h2>
            <p style="margin: 6px 0 0; color: #EAF5F6; font-size: 13px;">POWERPLAY Property and Facility Solutions</p>
          </div>
          <div style="border: 1px solid #DFE6EB; border-top: none; padding: 24px; border-radius: 0 0 6px 6px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 6px 0; color: #5C6977; width: 170px;">Reference No:</td><td style="font-weight: 700;">${enquiry.reference_no}</td></tr>
              <tr><td style="padding: 6px 0; color: #5C6977;">Full Name:</td><td>${enquiry.full_name}</td></tr>
              <tr><td style="padding: 6px 0; color: #5C6977;">Company:</td><td>${enquiry.company || "N/A"}</td></tr>
              <tr><td style="padding: 6px 0; color: #5C6977;">Email:</td><td>${enquiry.email}</td></tr>
              <tr><td style="padding: 6px 0; color: #5C6977;">Mobile:</td><td>${enquiry.mobile}</td></tr>
              <tr><td style="padding: 6px 0; color: #5C6977;">Property Location:</td><td>${enquiry.property_location}</td></tr>
              <tr><td style="padding: 6px 0; color: #5C6977;">Property Type:</td><td>${enquiry.property_type}</td></tr>
              <tr><td style="padding: 6px 0; color: #5C6977;">Required Service:</td><td style="font-weight: 700; color: #008B98;">${enquiry.required_service}</td></tr>
              <tr><td style="padding: 6px 0; color: #5C6977;">Source Page:</td><td>${enquiry.source_page}</td></tr>
              <tr><td style="padding: 6px 0; color: #5C6977;">Timestamp:</td><td>${enquiry.created_at}</td></tr>
            </table>
            <hr style="border: none; border-top: 1px solid #DFE6EB; margin: 16px 0;" />
            <p style="margin: 0 0 6px; color: #5C6977; font-size: 13px; font-weight: 700;">Requirements / Message:</p>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${enquiry.message}</p>
          </div>
        </div>
      `,
    });

    return { sent: true, mode: "smtp" };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown SMTP error";
    console.error("[POWERPLAY Mailer Error]", message);
    return { sent: false, mode: "smtp", error: message };
  }
}
