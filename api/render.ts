import type { NextApiRequest, NextApiResponse } from "next";
import { setCors } from "@/lib/cors";
import { edenStartVideo } from "@/lib/eden";

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method === "OPTIONS"){ setCors(res); return res.status(200).end(); }
  try{
    setCors(res);
    const { prompt, format, preference } = req.body || {};
    const body = {
      providers: ["novareel"], // choose provider in Eden dashboard later if needed
      text: prompt || "Create a 15-second social ad with dynamic text and transitions.",
      resolution: format === "wide" ? "1920x1080" : (format === "square" ? "1080x1080" : "1080x1920")
    };
    const job = await edenStartVideo(body);
    res.status(200).json({ ok:true, jobId: job.job_id, status: job.status });
  }catch(err:any){
    res.status(500).json({ ok:false, error: err.message });
  }
}
