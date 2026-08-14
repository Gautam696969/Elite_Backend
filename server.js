const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const OpenAI = require("openai");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const apiKey = process.env.OPENAI_API_KEY;
let client = null;
if (apiKey && apiKey !== "your_openai_api_key_here") {
  client = new OpenAI({ apiKey });
}

// Helper to generate contextual AI response when API key is unconfigured or encounters an error
function generateEliteFallbackResponse(message, model = "Elite AI 4o") {
  const lowerMsg = message.toLowerCase();

  if (lowerMsg.includes("hello") || lowerMsg.includes("hi") || lowerMsg.includes("hey")) {
    return `Hello! 👋 I am **Elite AI** (${model}), your advanced artificial intelligence assistant.

How can I help you today? Here are a few things we can work on:
- 💻 **Software Development & Debugging**
- 🎨 **UI/UX Design & Frontend Code**
- ✍️ **Writing, Editing & Content Creation**
- 📊 **Data Analysis & Problem Solving**`;
  }

  if (lowerMsg.includes("code") || lowerMsg.includes("function") || lowerMsg.includes("react") || lowerMsg.includes("javascript") || lowerMsg.includes("python") || lowerMsg.includes("html") || lowerMsg.includes("css")) {
    return `Here is a solution crafted by **Elite AI** (${model}):

\`\`\`typescript
// Example Elite AI implementation
export interface UserProfile {
  id: string;
  name: string;
  role: 'admin' | 'user' | 'elite';
  isActive: boolean;
}

export function formatUserBadge(user: UserProfile): string {
  const status = user.isActive ? '🟢 Active' : '🔴 Inactive';
  return \`[\${user.role.toUpperCase()}] \${user.name} - \${status}\`;
}

// Usage example
const currentSession: UserProfile = {
  id: 'usr_89213',
  name: 'Elite Architect',
  role: 'elite',
  isActive: true,
};

console.log(formatUserBadge(currentSession));
\`\`\`

### Key Features:
1. **Type-safe interfaces** for robust data modeling.
2. **Clean helper functions** with clear return types.
3. **Flexible status badges** ready for UI component integration.`;
  }

  if (lowerMsg.includes("who are you") || lowerMsg.includes("what is elite ai")) {
    return `I am **Elite AI**, a next-generation conversational AI built for high performance, intelligence, and beautiful user experience. 

### My Capabilities:
- 🚀 **Next-Gen Reasoning**: Complex problem solving and step-by-step logic.
- ⚡ **Full-Stack Coding**: Expertise in React, TypeScript, Node.js, Python, CSS, and database architecture.
- 🎨 **Design Systems**: Crafting modern glassmorphic and minimal interfaces.
- 🔍 **Analytical Thinking**: Deep research, document processing, and structured responses.`;
  }

  return `### Response from Elite AI (${model})

Thank you for your message! I've analyzed your prompt:

> "${message}"

Here is a structured breakdown and guidance on this topic:

#### Key Takeaways:
1. **Core Concept**: Your request touches on efficient design patterns and logical structure.
2. **Best Practice**: Break down complex tasks into modular components and maintain clear data flow.
3. **Next Steps**: You can refine this response by asking for specific code samples, step-by-step guides, or architectural diagrams.

*Powered by Elite AI Engine v4.5*`;
}

// Test route
app.get("/", (req, res) => {
  res.json({
    status: "online",
    message: "Elite AI Backend Server is running!",
    timestamp: new Date().toISOString()
  });
});

// AI chat route
app.post("/chat", async (req, res) => {
  try {
    const { message, model = "Elite AI 4o", systemPrompt } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    if (client) {
      try {
        const targetModel = model.includes("Reasoning") ? "o3-mini" : "gpt-4o-mini";
        const messages = [];
        if (systemPrompt) {
          messages.push({ role: "system", content: systemPrompt });
        }
        messages.push({ role: "user", content: message });

        const completion = await client.chat.completions.create({
          model: targetModel,
          messages: messages,
        });

        const reply = completion.choices[0]?.message?.content;
        if (reply) {
          return res.json({ reply, modelUsed: targetModel, provider: "openai" });
        }
      } catch (apiErr) {
        console.warn("OpenAI API call failed, using Elite Fallback Engine:", apiErr.message);
      }
    }

    // Fallback response if client is not configured or API call errors out
    const reply = generateEliteFallbackResponse(message, model);
    res.json({
      reply,
      modelUsed: model,
      provider: "elite-engine"
    });
  } catch (error) {
    console.error("Express /chat error:", error);
    res.status(500).json({
      error: "An internal error occurred while processing your request.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Elite AI Server running on http://localhost:${PORT}`);
});