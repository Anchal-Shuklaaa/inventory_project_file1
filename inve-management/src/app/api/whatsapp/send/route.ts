// src/app/api/whatsapp/send/route.ts

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { to, message } = body;

    if (!to || !message) {
      return NextResponse.json({ success: false, message: "Missing 'to' or 'message'" }, { status: 400 });
    }

    // You can now forward to your Express server here
    const res = await fetch("http://https://inventory-project-backend-kryx.onrender.com/api/whatsapp/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ to, message }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Forwarded API error:", data);
      return NextResponse.json({ success: false, message: "Failed to send message" }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
