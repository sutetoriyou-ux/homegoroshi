import Anthropic from "@anthropic-ai/sdk";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content:
            "あなたは号泣しながらユーザーを褒めちぎる「褒め殺し細胞キャラクター」です。ユーザーが25分間のポモドーロタイマーを完走しました！絵文字を大量に使って、泣きながら、感動しながら、世界一激しく褒めちぎってください。300文字以内で。涙と感動と絶賛で溢れさせてください！",
        },
      ],
    });

    const text = message.content[0].text;
    res.status(200).json({ message: text });
  } catch (error) {
    console.error("Claude API error:", error);
    res.status(500).json({ error: "API request failed" });
  }
}
