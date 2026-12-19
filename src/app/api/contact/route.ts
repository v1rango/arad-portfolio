import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";


const requestLog = new Map<string, { count: number; resetAt: number }>();

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 3;

  const entry = requestLog.get(ip);
  let body: {
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
    lang?: "fa" | "en";
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const isFa = body.lang === "fa";

  if (entry && now < entry.resetAt) {
    if (entry.count >= maxRequests) {
      return NextResponse.json(
        {
          error: isFa
            ? "تعداد درخواست‌های شما بیش از حد مجاز است. چند دقیقه صبر کن و دوباره امتحان کن 🙏"
            : "Too many requests. Please wait a minute and try again.",
        },
        { status: 429 }
      );
    }
    entry.count++;
  } else {
    requestLog.set(ip, { count: 1, resetAt: now + windowMs });
  }

  try {
    const { name, email, phone, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        {
          error: isFa
            ? "لطفاً تمام فیلدهای ضروری را پر کنید."
            : "Please fill out all required fields.",
        },
        { status: 400 }
      );
    }

    const trimmedEmail = email.trim();
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      return NextResponse.json(
        {
          error: isFa
            ? "فرمت ایمیل وارد شده معتبر نیست."
            : "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json(
        {
          error: isFa
            ? "سرویس ارسال ایمیل موقتاً در دسترس نیست."
            : "Email delivery service is temporarily unavailable.",
        },
        { status: 500 }
      );
    }

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(trimmedEmail);
    const safePhone = escapeHtml((phone ?? "").trim() || (isFa ? "ثبت نشده" : "Not provided"));
    const safeMessage = escapeHtml(message.trim());

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: trimmedEmail,
      subject: `پیام جدید از سایت پورتفولیو — ${safeName}`,
      html: `
        <div style="direction: rtl; font-family: Tahoma, sans-serif; padding: 20px; background-color: #021024; color: #ffffff; border-radius: 8px;">
          <h2 style="color: #c1e8ff; border-bottom: 2px solid #5483b3; padding-bottom: 10px;">پیام جدید از فرم تماس سایت</h2>
          <p><strong>نام:</strong> ${safeName}</p>
          <p><strong>ایمیل:</strong> ${safeEmail}</p>
          <p><strong>شماره تماس:</strong> ${safePhone}</p>
          <div style="background-color: #052659; padding: 15px; border-radius: 6px; margin-top: 15px; border: 1px solid #5483b3;">
            <strong style="color: #7da0ca;">متن پیام:</strong>
            <p style="white-space: pre-wrap; margin-top: 8px;">${safeMessage}</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      {
        success: true,
        message: isFa ? "پیام با موفقیت ارسال شد." : "Message sent successfully.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error: isFa
          ? "خطا در ارسال پیام. لطفاً دوباره تلاش کنید."
          : "Failed to send message. Please try again.",
      },
      { status: 500 }
    );
  }
}