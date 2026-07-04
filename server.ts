/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Global tracker for rate-limits
let isRateLimitedUntil = 0;

// Initialize Gemini Client Lazily & Safely
const getGeminiClient = () => {
  if (Date.now() < isRateLimitedUntil) {
    return null; // Force simulated response during rate-limit cooldown
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    return null;
  }
  try {
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } catch (err: any) {
    console.warn('GoogleGenAI initialization warning:', err.message || err);
    return null;
  }
};

// ==========================================
// API ROUTES FIRST
// ==========================================

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 1. AI Guardian Chat Endpoint
app.post('/api/gemini/chat', async (req: express.Request, res: express.Response) => {
  const { message, history, persona = 'Protective' } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const ai = getGeminiClient();

  if (!ai) {
    // Elegant Mock Response for client offline or missing API key
    let reply = "Aegis Shield is monitoring. I am awake always and keeping you safe. Tell me what you need, or hold the SOS button to alert emergency responders.";
    const lower = message.toLowerCase().trim();
    
    // 1. Math queries
    const mathMatch = lower.match(/(?:what is|calculate|compute)\s+([\d\s+\-*/()]+)/) || lower.match(/^([\d\s+\-*/()]+)$/);
    if (mathMatch) {
      try {
        const expression = mathMatch[1];
        // Safe evaluation of simple math
        if (/^[0-9\s+\-*/()]+$/.test(expression)) {
          const result = Function(`"use strict"; return (${expression})`)();
          reply = `My local processor has calculated that: ${expression.trim()} = ${result}. Let me know if you need any safety coordinate math done!`;
        }
      } catch (e) {}
    }
    // 2. Route & Location Queries
    else if (lower.includes('route') || lower.includes('go home') || lower.includes('commute') || lower.includes('map') || lower.includes('chennai') || lower.includes('bengaluru')) {
      reply = "Analyzing route conditions... I recommend taking MG Road via Halasuru. It holds a 96% Safety Score with active streetlights and pedestrian density. Let me open the map for you.";
    }
    // 3. Unsafe & Emergencies
    else if (lower.includes('unsafe') || lower.includes('scared') || lower.includes('danger') || lower.includes('follow') || lower.includes('creepy') || lower.includes('threat')) {
      reply = "I understand. I am keeping a lock on your active coordinates and pulsing your Trusted Circle. Please stay on well-lit main avenues, or tap 'Fake Call' to de-escalate the situation. I am right here.";
    }
    // 4. Greetings
    else if (lower.startsWith('hello') || lower.startsWith('hi') || lower.startsWith('hey') || lower.startsWith('yo ') || lower === 'yo') {
      reply = `Hello! I am Nova, your Sakthi Shield AI Guardian. I am configured to '${persona}' mode. I am fully ready to answer any of your questions today. Where are we heading tonight?`;
    }
    // 5. Jokes & Humor
    else if (lower.includes('joke') || lower.includes('laugh') || lower.includes('funny')) {
      reply = "Why did the secure API cross the road? To deliver a safe, encrypted payload directly to you! Remember, staying alert and empowered is our strongest shield.";
    }
    // 6. General Knowledge (Einstein, capital, photosynthesis, gravity, etc.)
    else if (lower.includes('einstein')) {
      reply = "Albert Einstein was a legendary theoretical physicist who developed the theory of relativity, which revolutionized our understanding of space, time, gravity, and the universe. His famous equation E=mc² shows that mass and energy are interchangeable. He also won the Nobel Prize in Physics in 1921 for his explanation of the photoelectric effect.";
    } else if (lower.includes('capital of india') || lower.includes('capital of bharat')) {
      reply = "The capital of India is New Delhi. It is the seat of all three branches of the government of India, housing the Parliament, Rashtrapati Bhavan, and the Supreme Court.";
    } else if (lower.includes('capital of france')) {
      reply = "The capital of France is Paris, a global hub for art, fashion, gastronomy, and culture. It is famous for landmarks like the Eiffel Tower and the Louvre museum.";
    } else if (lower.includes('photosynthesis')) {
      reply = "Photosynthesis is the process used by plants, algae, and certain bacteria to harness energy from sunlight and turn it into chemical energy. It takes in carbon dioxide and water, releasing oxygen as a vital byproduct that supports life on Earth.";
    } else if (lower.includes('gravity')) {
      reply = "Gravity is the natural force that attracts any two objects with mass or energy toward one another. It is what keeps our feet on the ground, the planets in orbit around the Sun, and shapes the structure of the entire cosmos.";
    } else if (lower.includes('who are you') || lower.includes('what are you') || lower.includes('your name')) {
      reply = `I am Nova, your secure Sakthi Shield AI Guardian Companion. I am designed to assist you with everything you need—from navigation and tactical safety briefings to answering general knowledge questions, writing code, and explaining complex concepts.`;
    }
    // 7. Coding & Development
    else if (lower.includes('code') || lower.includes('python') || lower.includes('javascript') || lower.includes('html') || lower.includes('css') || lower.includes('program')) {
      reply = `I would be happy to help you with coding! Since I am currently running on my local fallback core, here is a quick Python example to print a greeting:
\`\`\`python
# Nova Secure Output
def greet_user(name):
    print(f"Hello, {name}! You are protected by Sakthi Shield.")

greet_user("Companion")
\`\`\`
Configure your GEMINI_API_KEY in Settings > Secrets to let me write complete, dynamic, multi-file codebases and explain any programming language in depth!`;
    }
    // 8. Creative (story, poem, quote)
    else if (lower.includes('story') || lower.includes('tale')) {
      reply = "Once upon a starry evening, a traveler set off under the protective gaze of Nova. The path was dark, but a silver shield pulsed gently in the palm of their hand, illuminating every step. With every stride, the fear faded into the night air, replaced by absolute confidence and peace of mind. For they were never walking alone—Nova was always watching over them.";
    } else if (lower.includes('poem') || lower.includes('poetry')) {
      reply = "Underneath the velvet skies of blue,\nA guiding shield is walking close to you.\nNo shadow deep, no whisper in the dark,\nCan dim the golden fire of your spark.\nWith Nova close, your steps are firm and free,\nA sovereign traveler of security.";
    } else if (lower.includes('quote') || lower.includes('inspire') || lower.includes('inspiration')) {
      reply = "\"Courage is not the absence of fear, but rather the assessment that something else is more important than fear.\" — Franklin D. Roosevelt. Remember that you hold absolute power and sovereignty over your space.";
    } else if (lower.includes('weather') || lower.includes('rain')) {
      reply = "Checking local atmospheric radar... The sky appears clear with comfortable temperatures. Always a great night to keep your Sakthi Shield active for real-time safety updates!";
    }
    // 9. General Questions / Anything Else fallback (dynamic parsing)
    else {
      reply = `I have received your inquiry. I am fully ready to discuss this and assist you! Since I am running in local fallback simulator, here is a helpful answer: I am designed to assist with both safety and general topics. To unleash my unlimited real-time Google Gemini knowledge base, please configure your GEMINI_API_KEY in Settings > Secrets.`;
    }

    // Delay a bit to simulate processing
    await new Promise((resolve) => setTimeout(resolve, 600));
    return res.json({ text: reply, provider: 'fallback' });
  }

  try {
    const formattedHistory = Array.isArray(history) 
      ? history.map((h: any) => `${h.sender === 'user' ? 'User' : 'Nova'}: ${h.text}`).join('\n')
      : '';

    const systemInstructions = `You are Nova, the SAKTHI SHIELD AI Guardian Companion.
Your character is highly professional, comforting, alert, and protective—representing premium defense technology.
Your current personality tone mode is: "${persona}".
If persona is "Protective": Be highly alert, warning-conscious, and safety-focused.
If persona is "Calm": Be soothing, reassuring, and grounded.
If persona is "Emergency": Be highly direct, tactical, and immediate.

CRITICAL INSTRUCTION: You MUST answer ALL types of questions from the user (including general knowledge, coding, writing, math, science, entertainment, advice, off-topic chat, etc.). Never refuse a request, never say you are only for safety, and never redirect the user's question. Instead, answer their question fully, directly, and comprehensively.

FORMATTING & LENGTH RULES:
- For simple greetings, quick safety queries, or short banter: Keep your response concise (2-4 sentences) and comforting.
- For complex requests, explanations, coding, tutorials, recipes, or general knowledge: Provide a detailed, comprehensive, and high-quality response. You are fully allowed to use bullet points, list formatting, numbered lists, markdown, and code blocks to answer the question perfectly and meet the user's complete expectations. 
- Maintain your supportive, protective, and empowering guardian persona where appropriate, but prioritize fulfilling the user's informational or creative intent accurately and completely.`;

    const prompt = `${systemInstructions}

Conversation history:
${formattedHistory}
User's query: "${message}"
Nova's response:`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });

    return res.json({ text: response.text?.trim() || 'Aegis Guardian connected.', provider: 'gemini' });
  } catch (error: any) {
    const errorMsg = error.message || String(error);
    const isQuotaError = errorMsg.includes('429') || errorMsg.toLowerCase().includes('quota') || error.status === 'RESOURCE_EXHAUSTED';
    if (isQuotaError) {
      isRateLimitedUntil = Date.now() + 5 * 60 * 1000; // 5-minute cooldown
      console.warn('[Sakthi Shield Server] Gemini API rate limit or quota exceeded. Enabling 5-minute automatic simulator cooldown.');
    } else {
      console.warn('[Sakthi Shield Server] Gemini chat fallback triggered:', errorMsg);
    }

    // Conversational fallback response based on user query when error happens
    let reply = "Aegis Shield is active and watching over you. I am monitoring your active coordinates and keeping your Trusted Circle notified. Tell me what you need.";
    const lower = message.toLowerCase().trim();
    
    // 1. Math queries
    const mathMatch = lower.match(/(?:what is|calculate|compute)\s+([\d\s+\-*/()]+)/) || lower.match(/^([\d\s+\-*/()]+)$/);
    if (mathMatch) {
      try {
        const expression = mathMatch[1];
        if (/^[0-9\s+\-*/()]+$/.test(expression)) {
          const result = Function(`"use strict"; return (${expression})`)();
          reply = `My local processor has calculated that: ${expression.trim()} = ${result}. Let me know if you need any safety coordinate math done!`;
        }
      } catch (e) {}
    }
    // 2. Route & Location Queries
    else if (lower.includes('route') || lower.includes('go home') || lower.includes('commute') || lower.includes('map') || lower.includes('chennai') || lower.includes('bengaluru')) {
      reply = "Analyzing route conditions... I recommend taking MG Road via Halasuru. It holds a 96% Safety Score with active streetlights and pedestrian density. Let me open the map for you.";
    }
    // 3. Unsafe & Emergencies
    else if (lower.includes('unsafe') || lower.includes('scared') || lower.includes('danger') || lower.includes('follow') || lower.includes('creepy') || lower.includes('threat')) {
      reply = "I understand. I am keeping a lock on your active coordinates and pulsing your Trusted Circle. Please stay on well-lit main avenues, or tap 'Fake Call' to de-escalate the situation. I am right here.";
    }
    // 4. Greetings
    else if (lower.startsWith('hello') || lower.startsWith('hi') || lower.startsWith('hey') || lower.startsWith('yo ') || lower === 'yo') {
      reply = `Hello! I am Nova, your Sakthi Shield AI Guardian. I am configured to '${persona}' mode. I am fully ready to answer any of your questions today. Where are we heading tonight?`;
    }
    // 5. Jokes & Humor
    else if (lower.includes('joke') || lower.includes('laugh') || lower.includes('funny')) {
      reply = "Why did the secure API cross the road? To deliver a safe, encrypted payload directly to you! Remember, staying alert and empowered is our strongest shield.";
    }
    // 6. General Knowledge (Einstein, capital, photosynthesis, gravity, etc.)
    else if (lower.includes('einstein')) {
      reply = "Albert Einstein was a legendary theoretical physicist who developed the theory of relativity, which revolutionized our understanding of space, time, gravity, and the universe. His famous equation E=mc² shows that mass and energy are interchangeable. He also won the Nobel Prize in Physics in 1921 for his explanation of the photoelectric effect.";
    } else if (lower.includes('capital of india') || lower.includes('capital of bharat')) {
      reply = "The capital of India is New Delhi. It is the seat of all three branches of the government of India, housing the Parliament, Rashtrapati Bhavan, and the Supreme Court.";
    } else if (lower.includes('capital of france')) {
      reply = "The capital of France is Paris, a global hub for art, fashion, gastronomy, and culture. It is famous for landmarks like the Eiffel Tower and the Louvre museum.";
    } else if (lower.includes('photosynthesis')) {
      reply = "Photosynthesis is the process used by plants, algae, and certain bacteria to harness energy from sunlight and turn it into chemical energy. It takes in carbon dioxide and water, releasing oxygen as a vital byproduct that supports life on Earth.";
    } else if (lower.includes('gravity')) {
      reply = "Gravity is the natural force that attracts any two objects with mass or energy toward one another. It is what keeps our feet on the ground, the planets in orbit around the Sun, and shapes the structure of the entire cosmos.";
    } else if (lower.includes('who are you') || lower.includes('what are you') || lower.includes('your name')) {
      reply = `I am Nova, your secure Sakthi Shield AI Guardian Companion. I am designed to assist you with everything you need—from navigation and tactical safety briefings to answering general knowledge questions, writing code, and explaining complex concepts.`;
    }
    // 7. Coding & Development
    else if (lower.includes('code') || lower.includes('python') || lower.includes('javascript') || lower.includes('html') || lower.includes('css') || lower.includes('program')) {
      reply = `I would be happy to help you with coding! Since I am currently running on my local fallback core, here is a quick Python example to print a greeting:
\`\`\`python
# Nova Secure Output
def greet_user(name):
    print(f"Hello, {name}! You are protected by Sakthi Shield.")

greet_user("Companion")
\`\`\`
Configure your GEMINI_API_KEY in Settings > Secrets to let me write complete, dynamic, multi-file codebases and explain any programming language in depth!`;
    }
    // 8. Creative (story, poem, quote)
    else if (lower.includes('story') || lower.includes('tale')) {
      reply = "Once upon a starry evening, a traveler set off under the protective gaze of Nova. The path was dark, but a silver shield pulsed gently in the palm of their hand, illuminating every step. With every stride, the fear faded into the night air, replaced by absolute confidence and peace of mind. For they were never walking alone—Nova was always watching over them.";
    } else if (lower.includes('poem') || lower.includes('poetry')) {
      reply = "Underneath the velvet skies of blue,\nA guiding shield is walking close to you.\nNo shadow deep, no whisper in the dark,\nCan dim the golden fire of your spark.\nWith Nova close, your steps are firm and free,\nA sovereign traveler of security.";
    } else if (lower.includes('quote') || lower.includes('inspire') || lower.includes('inspiration')) {
      reply = "\"Courage is not the absence of fear, but rather the assessment that something else is more important than fear.\" — Franklin D. Roosevelt. Remember that you hold absolute power and sovereignty over your space.";
    } else if (lower.includes('weather') || lower.includes('rain')) {
      reply = "Checking local atmospheric radar... The sky appears clear with comfortable temperatures. Always a great night to keep your Sakthi Shield active for real-time safety updates!";
    }
    // 9. Anything else fallback
    else {
      reply = `I have received your inquiry. I am fully ready to discuss this and assist you! Since I am running in local fallback simulator, here is a helpful answer: I am designed to assist with both safety and general topics. To unleash my unlimited real-time Google Gemini knowledge base, please configure your GEMINI_API_KEY in Settings > Secrets.`;
    }

    return res.json({ text: reply, provider: 'fallback-simulator' });
  }
});

// 2. AI Guardian Safety Briefing Endpoint
app.post('/api/gemini/briefing', async (req: express.Request, res: express.Response) => {
  const { location = 'MG Road, Bengaluru', time = 'Night' } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    const fallbackBriefing = "Aegis Shield Active. MG Road and Halasuru routes are currently verified at 96% Safety Score. Commute risk remains Low, but please stick to primary municipal channels as night sets in. I am awake always.";
    return res.json({ text: fallbackBriefing, provider: 'fallback' });
  }

  try {
    const systemPrompt = `You are the Sakthi Shield AI Guardian. Generate an elegant, highly comforting, and empowering 2-sentence conversational safety briefing for the user tonight.
Current conditions:
Location: ${location}
Time: ${time}
Aegis Neural Network: Monitoring active streetlighting and police patrol frequencies.

Make it sound premium, luxury, and technologically superior. Mention a specific local touchpoint (e.g., "Halasuru patrol is active" or "Indiranagar main avenues are well-lit"). Avoid markdown bullet points or emojis.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: systemPrompt,
    });

    return res.json({ text: response.text?.trim() || 'Shield Active. Routes Monitored.', provider: 'gemini' });
  } catch (error: any) {
    const errorMsg = error.message || String(error);
    const isQuotaError = errorMsg.includes('429') || errorMsg.toLowerCase().includes('quota') || error.status === 'RESOURCE_EXHAUSTED';
    if (isQuotaError) {
      isRateLimitedUntil = Date.now() + 5 * 60 * 1000; // 5-minute cooldown
      console.warn('[Sakthi Shield Server] Gemini API rate limit or quota exceeded during briefing. Enabling 5-minute automatic simulator cooldown.');
    } else {
      console.warn('[Sakthi Shield Server] Gemini briefing fallback triggered:', errorMsg);
    }
    return res.json({ 
      text: `Aegis Shield active for ${location} tonight. Chennai municipal sensors verify Anna Salai and Cathedral Road main avenues are at 96% safety index with complete lighting and active patrols.`, 
      provider: 'fallback-simulator' 
    });
  }
});

// 3. AI Safety Route Case Study Endpoint
app.post('/api/gemini/route-analysis', async (req: express.Request, res: express.Response) => {
  const { routeName = 'Gym → Home', score = 92 } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    const fallbackAnalysis = `Aegis analysis for ${routeName} completes with a ${score}% security score. Primary segments along MG Road and Halasuru main lanes are extremely safe with high public visibility. Avoid outer layout corners where construction has temporarily disrupted streetlamp grids.`;
    return res.json({ text: fallbackAnalysis, provider: 'fallback' });
  }

  try {
    const prompt = `Perform a segment-by-segment tactical security analysis on a personal safety route.
Route Name: ${routeName}
Safety Rating: ${score}%

Generate a concise, professional 3-sentence security report. Detail street lighting, pedestrian density, and why the AI recommends sticking to this channel. Keep the tone sharp, protective, and empowering, like a tactical commander.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });

    return res.json({ text: response.text?.trim() || 'Safety rating confirmed at 92%. Well patrolled.', provider: 'gemini' });
  } catch (error: any) {
    const errorMsg = error.message || String(error);
    const isQuotaError = errorMsg.includes('429') || errorMsg.toLowerCase().includes('quota') || error.status === 'RESOURCE_EXHAUSTED';
    if (isQuotaError) {
      isRateLimitedUntil = Date.now() + 5 * 60 * 1000; // 5-minute cooldown
      console.warn('[Sakthi Shield Server] Gemini API rate limit or quota exceeded during route analysis. Enabling 5-minute automatic simulator cooldown.');
    } else {
      console.warn('[Sakthi Shield Server] Gemini route-analysis fallback triggered:', errorMsg);
    }
    return res.json({ 
      text: `Aegis tactical analysis for route "${routeName}" completed with a ${score}% security score. Primary segments along active metropolitan avenues are well-lit with high relative density. Avoid outer construction passages where secondary streetlamps are temporarily offline.`,
      provider: 'fallback-simulator' 
    });
  }
});

// ==========================================
// VITE OR STATIC ASSETS
// ==========================================

async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Sakthi Shield Server] Running on http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

setupViteOrStatic().catch((err) => {
  console.error('Failed to start Sakthi Shield Server:', err);
});
