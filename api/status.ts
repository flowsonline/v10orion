import type { NextApiRequest, NextApiResponse } from "next";
import { setCors } from "@/lib/cors";
import { edenStatus } from "@/lib/eden";

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method === "OPTIONS"){ setCors(res); return res.status(200).end(); }
  try{
    setCors(res);
    const { id } = req.query;
    if(!id || typeof id !== "string") return res.status(400).json({ ok:false, error:"Missing id" });
    const job = await edenStatus(id);
    res.status(200).json({ ok:true, job });
  }catch(err:any){
    res.status(500).json({ ok:false, error: err.message });
  }
}
