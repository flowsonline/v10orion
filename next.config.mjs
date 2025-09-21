/** @type {import('next').NextConfig} */
const WIX = (process.env.ALLOWED_ORIGINS || "").split(',').map(s=>s.trim()).filter(Boolean);
export default {
  reactStrictMode: true,
  async headers(){
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: `frame-ancestors ${WIX.length? WIX.join(' ') : "*"};` },
          { key: "X-Content-Type-Options", value: "nosniff" }
        ]
      }
    ]
  }
}
