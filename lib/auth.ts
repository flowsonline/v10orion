export function verifyToken(token?: string){
  const expected = process.env.ORION_SHARED_SECRET;
  if(!expected) return true; // MVP: allow if not set
  return token === expected;
}
