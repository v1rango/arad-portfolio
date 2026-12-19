import { NextRequest, NextResponse } from "next/server";
import { CHATBOT_SYSTEM_PROMPT } from "@/lib/chatbot-prompt";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, lang } = body as { messages?: ChatMessage[]; lang?: "fa" | "en" };
    const isFa = lang === "fa";
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: isFa ? "کلید ارتباط با هوش مصنوعی تنظیم نشده است." : "AI service key is not configured." },
        { status: 500 }
      );
    }

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: isFa ? "پیامی برای ارسال یافت نشد." : "No messages provided." },
        { status: 400 }
      );
    }

    const sanitizedMessages: ChatMessage[] = messages
      .slice(-10)
      .map((msg) => ({
        role: (msg.role === "assistant" ? "assistant" : "user") as "user" | "assistant",
        content: String(msg.content || "").slice(0, 1000),
      }))
      .filter((msg) => msg.content.trim().length > 0);

    if (sanitizedMessages.length === 0) {
      return NextResponse.json(
        { error: isFa ? "متن پیام خالی است." : "Message content is empty." },
        { status: 400 }
      );
    }

    const model = process.env.GROQ_MODEL || "qwen/qwen3.8-27b";
    const langHint = isFa
      ? "\n\n[Active UI language: Persian (fa). Unless the user explicitly writes in English, respond in warm, natural Persian.]"
      : "\n\n[Active UI language: English (en). Unless the user explicitly writes in Persian, respond in concise, friendly, professional English.]";

    const payload = {
      model,
      messages: [
        { role: "system", content: CHATBOT_SYSTEM_PROMPT + langHint },
        ...sanitizedMessages,
      ],
      temperature: 0.7,
      max_tokens: 800,
      stream: true,
    };

    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!groqResponse.ok) {
      const errText = await groqResponse.text();
      return NextResponse.json(
        {
          error: isFa
            ? "خطا در برقراری ارتباط با سرویس هوش مصنوعی"
            : "Failed to communicate with AI service",
          details: errText,
        },
        { status: groqResponse.status }
      );
    }

    if (!groqResponse.body) {
      return NextResponse.json(
        { error: isFa ? "پاسخی از سرور دریافت نشد." : "No response received from AI service." },
        { status: 500 }
      );
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();
    let buffer = "";

    const transformStream = new TransformStream({
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true });
        const lines = buffer.split("\n");
        // Keep the last potentially incomplete line in buffer
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith("data:")) continue;

          const dataStr = trimmed.replace(/^data:\s*/, "");
          if (dataStr === "[DONE]") continue;

          try {
            const parsed = JSON.parse(dataStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              controller.enqueue(encoder.encode(content));
            }
          } catch {
            // Partial JSON line, ignore
          }
        }
      },
      flush(controller) {
        if (buffer.trim().startsWith("data:")) {
          const dataStr = buffer.trim().replace(/^data:\s*/, "");
          if (dataStr && dataStr !== "[DONE]") {
            try {
              const parsed = JSON.parse(dataStr);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                controller.enqueue(encoder.encode(content));
              }
            } catch {
              // Ignore invalid trailing JSON
            }
          }
        }
      },
    });

    return new Response(groqResponse.body.pipeThrough(transformStream), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "Connection": "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    console.error("[Chat API Error]:", error);
    return NextResponse.json(
      { error: "خطای ناشناخته در سرور چت" },
      { status: 500 }
    );
  }
}
