export type EdenJob = { job_id: string; status: string; output_url?: string; error?: string };
const EDEN_URL = "https://api.edenai.run/v2";

export async function edenStartVideo(body: Record<string, any>): Promise<EdenJob> {
  const res = await fetch(`${EDEN_URL}/video/generation`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.EDEN_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
  if(!res.ok){
    const txt = await res.text();
    throw new Error(`Eden start failed: ${res.status} ${txt}`);
  }
  return res.json();
}

export async function edenStatus(jobId: string): Promise<EdenJob> {
  const res = await fetch(`${EDEN_URL}/video/generation/${jobId}`, {
    headers: { "Authorization": `Bearer ${process.env.EDEN_API_KEY}` }
  });
  if(!res.ok){
    const txt = await res.text();
    throw new Error(`Eden status failed: ${res.status} ${txt}`);
  }
  return res.json();
}
