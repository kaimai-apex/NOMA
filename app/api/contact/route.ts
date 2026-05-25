import { NextResponse } from "next/server";
import { z } from "zod";
import { getResend, FROM_EMAIL, ADMIN_EMAIL } from "@/lib/resend";

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  destination: z.string(),
  message: z.string().min(10),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    const resend = getResend();
    if (resend) {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: ADMIN_EMAIL,
        subject: `New contact from ${data.name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
          <p><strong>Destination:</strong> ${data.destination}</p>
          <p><strong>Message:</strong></p>
          <p>${data.message}</p>
        `,
      });

      await resend.emails.send({
        from: FROM_EMAIL,
        to: data.email,
        subject: "Thanks for reaching out — NOMA TRAVEL",
        html: `
          <p>Dear ${data.name},</p>
          <p>Thank you for contacting NOMA TRAVEL. We've received your message and will reply within 24 hours.</p>
          <p>Best regards,<br/>The NOMA TRAVEL Team</p>
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
