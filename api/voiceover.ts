import type { NextApiRequest, NextApiResponse } from "next";
import { setCors } from "@/lib/cors";
import { genText } from "@/lib/openai";

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method === "OPTIONS"){ setCors(res); return res.status(200).end(); }
  try{
    setCors(res);
    const { idea, tone, goal, industry } = req.body || {};
    const prompt = `Write a short voiceover script (15-30s) and 2 ad copy variants with hashtags.
Goal: ${goal||"General"} | Industry: ${industry||"General"} | Tone: ${tone||"Neutral"}
Idea: ${idea||"N/A"}
Return JSON with keys: script, copyVariants (array of 2), hashtags (array).`;
    const txt = await genText(prompt);
    let data: any = {};
    try{ data = JSON.parse(txt); } catch{ data = { script: txt, copyVariants: [], hashtags: [] }; }
    res.status(200).json({ ok:true, data });
  }catch(err:any){
    res.status(500).json({ ok:false, error: err.message });
  }
}
