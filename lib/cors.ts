export function setCors(res: any){
  const allowed = (process.env.ALLOWED_ORIGINS || "").split(",").map(s=>s.trim()).filter(Boolean);
  const origin = res.req?.headers?.origin || "";
  const ok = allowed.length===0 || allowed.some(a => origin.endsWith(a.replace(/^https?:\/\//,'')));
  if(ok){
    res.setHeader("Access-Control-Allow-Origin", origin || "*");
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}
