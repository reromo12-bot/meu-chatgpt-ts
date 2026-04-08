import OpenAI from "openai";

export const runtime = "nodejs";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY as string,
});

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { message?: string };

    if (!body.message || body.message.trim() === "") {
      return Response.json({ error: "Mensagem vazia." }, { status: 400 });
    }

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Você é um assistente útil e inteligente." },
        { role: "user", content: body.message },
      ],
    });

    const reply = response.choices[0]?.message?.content;

    if (!reply) {
      return Response.json(
        { error: "Não foi possível gerar resposta." },
        { status: 500 }
      );
    }

    return Response.json({ reply });
  } catch (error: any) {
    return Response.json(
      { error: error?.message || "Erro interno no chat." },
      { status: 500 }
    );
  }
}