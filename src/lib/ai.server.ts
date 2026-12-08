import { streamResponse } from "@lovable.dev/ai-gateway";

export async function streamText(instructions: string, input: string): Promise<Response> {
  const stream = await streamResponse({
    model: "openai/gpt-6-astra",
    instructions,
    input: [{ role: "user", content: input }],
  });
  const enc = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(ctrl) {
      try {
        for await (const ev of stream) {
          if (ev.type === "response.output_text.delta") ctrl.enqueue(enc.encode(ev.delta));
        }
      } catch (e) {
        console.error("ai stream failed", e);
        ctrl.enqueue(enc.encode("\n\n[The AI service could not finish this response. Please try again.]"));
      }
      ctrl.close();
    },
  });
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}
