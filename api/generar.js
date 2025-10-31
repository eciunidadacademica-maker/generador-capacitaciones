import OpenAI from "openai";

export default async function handler(req, res) {
  const { tema } = req.body;

  if (!tema) {
    return res.status(400).json({ error: "Falta el tema" });
  }

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  const prompt = `Genera un objetivo y 8 contenidos para una capacitación llamada "${tema}". Devuélvelo en texto plano.`;

  const respuesta = await client.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7
  });

  res.json({ texto: respuesta.choices[0].message.content });
}
