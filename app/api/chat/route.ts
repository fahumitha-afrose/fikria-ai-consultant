import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { streamConsultantReply, extractMemoryFact } from "@/lib/gemini";
import { getMemory, saveMemoryFact } from "@/lib/memory";
import type { ChatMessage } from "@/types";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { conversationId, message } = await req.json();
  if (!message || typeof message !== "string") {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  let convId = conversationId as string | undefined;
  if (!convId) {
    const { data: conv, error } = await supabase
      .from("conversations")
      .insert({ user_id: user.id, title: message.slice(0, 60) })
      .select()
      .single();

    if (error || !conv) {
      return NextResponse.json({ error: "Could not start conversation" }, { status: 500 });
    }
    convId = conv.id;
  }

  await supabase.from("messages").insert({
    conversation_id: convId,
    role: "user",
    content: message,
  });

  const { data: history } = await supabase
    .from("messages")
    .select("*")
    .eq("conversation_id", convId)
    .order("created_at", { ascending: true })
    .limit(20);

  const memory = await getMemory(supabase, user.id);

  try {
    const stream = await streamConsultantReply(
      (history ?? []) as ChatMessage[],
      memory,
      message
    );

    const encoder = new TextEncoder();
    let fullReply = "";

    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          const text = chunk.text ?? "";
          fullReply += text;
          controller.enqueue(encoder.encode(text));
        }
        controller.close();

        await supabase.from("messages").insert({
          conversation_id: convId,
          role: "assistant",
          content: fullReply,
        });

        extractMemoryFact(message, fullReply)
          .then((fact) => {
            if (fact) {
              saveMemoryFact(supabase, user.id, fact.key, fact.value, fact.confidence);
            }
          })
          .catch((err) => console.error("Memory extraction failed:", err));
      },
    });

    return new NextResponse(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Conversation-Id": convId!,
      },
    });
  } catch (err) {
    console.error("Gemini stream error:", err);
    const detail = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: `The AI Consultant is temporarily unavailable: ${detail}` },
      { status: 502 }
    );
  }
}