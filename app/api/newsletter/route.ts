import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceClient } from "@/lib/supabase/server";
import { getResend, FROM_EMAIL } from "@/lib/resend";

const schema = z.object({
  email: z.string().email(),
  firstName: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, firstName } = schema.parse(body);

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = await createServiceClient();
      await supabase.from("subscribers").upsert({ email }, { onConflict: "email" });
    }

    const resend = getResend();
    if (resend) {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: email,
        subject: "Field Notes from Nepal — welcome",
        html: `
          <p>Hi${firstName ? ` ${firstName}` : ""},</p>
          <p>Thanks for signing up for Field Notes from Nepal. You'll get my honest notebook on operators, mistakes, and real costs — plus one email every two weeks with new photos and a story.</p>
          <p>Explore the uncommon,<br/>Kai Mai · NOMA TRAVEL</p>
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}
