import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { OpenAI } from 'openai'
import dotenv from 'dotenv'

dotenv.config()

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

function apiRoutePlugin() {
  return {
    name: 'api-route-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/generate-style' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk.toString();
          });
          req.on('end', async () => {
            let parsedBody = {};
            try {
              parsedBody = JSON.parse(body);
            } catch (e) {
              // Ignore parse error
            }
            const prompt = parsedBody.prompt || '';
            
            try {
              const enhancedPrompt = `Enhance the following user prompt to create a modern, premium, highly aesthetic QR code style: "${prompt}". 
Return ONLY a valid JSON object matching the exact schema below (no markdown wrappers like \`\`\`json, just the raw JSON object):
{
  "theme": "string (short description of theme)",
  "primaryColor": "string (hex code, vibrant)",
  "secondaryColor": "string (hex code, matching gradient)",
  "backgroundColor": "string (hex code, contrasting)",
  "dotsStyle": "string (choose one: rounded, dots, classy, classy-rounded, square, extra-rounded)",
  "cornerStyle": "string (choose one: dot, square, extra-rounded)",
  "gradient": "boolean",
  "glow": "boolean",
  "frameStyle": "string (neon, minimal, none)",
  "logoStyle": "string (minimal-tech, none)"
}`;

              const completion = await openai.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [
                  { role: "system", content: "You are a professional QR code aesthetic designer AI. You strictly return unformatted JSON." },
                  { role: "user", content: enhancedPrompt }
                ],
                temperature: 0.7,
              });

              let jsonStr = completion.choices[0].message.content.trim();
              if (jsonStr.startsWith('\`\`\`json')) {
                jsonStr = jsonStr.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '');
              } else if (jsonStr.startsWith('\`\`\`')) {
                jsonStr = jsonStr.replace(/\`\`\`/g, '');
              }
              const result = JSON.parse(jsonStr);

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(result));
            } catch (error) {
              console.error("OpenAI Error:", error.message || error);
              // Fallback for insufficient quota or other errors to ensure UI works
              const mockResult = {
                theme: prompt.substring(0, 20) || "AI Custom",
                primaryColor: "#9333ea", // purple-600
                secondaryColor: "#ec4899", // pink-500
                backgroundColor: "#000000",
                dotsStyle: "extra-rounded",
                cornerStyle: "extra-rounded",
                gradient: true,
                glow: true,
                frameStyle: "neon",
                logoStyle: "none"
              };
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(mockResult));
            }
          });
        } else {
          next();
        }
      });
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apiRoutePlugin()],
})
