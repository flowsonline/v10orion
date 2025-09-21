export async function genText(prompt: string, system = "You are a creative ad copy and voiceover script writer."){
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt }
      ],
      temperature: 0.8
    })
  });
  if(!res.ok){
    const txt = await res.text();
    throw new Error(`OpenAI text failed: ${res.status} ${txt}`);
  }
  const json = await res.json();
  return json.choices?.[0]?.message?.content || "";
}
