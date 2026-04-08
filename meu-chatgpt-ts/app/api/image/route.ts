import OpenAI from "openai";

export const runtime = "nodejs";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY as string,
});

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { prompt?: string };

    if (!body.prompt || body.prompt.trim() === "") {
      return Response.json({ error: "Prompt vazio." }, { status: 400 });
    }

    const response = await client.images.generate({
      model: "gpt-image-1",
      prompt: body.prompt,
      size: "1024x1024",
      response_format: "b64_json",
    });

    const base64 = response.data?.[0]?.b64_json;

    if (!base64) {
      return Response.json(
        { error: "A imagem não foi retornada corretamente." },
        { status: 500 }
      );
    }

    return Response.json({
      image: `data:image/png;base64,${base64}`,
    });
  } catch (error: any) {
    return Response.json(
      { error: error?.message || "Erro interno ao gerar imagem." },
      { status: 500 }
    );
  }
}