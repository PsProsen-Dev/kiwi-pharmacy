import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const isProduction = process.env.NODE_ENV === "production";
const PORT = 3000;

// Lazy initialization of GoogleGenAI
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    console.warn("GEMINI_API_KEY is not configured or has placeholder value. AI Skincare assistant will run in local-expert mode.");
    return null;
  }
  
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  
  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", mode: isProduction ? "production" : "development" });
  });

  // AI-Assisted Skincare Routine Generator
  app.post("/api/skincare-routine", async (req, res) => {
    const { skinType, concerns, sensitivity, preferredSteps } = req.body;
    
    // Validate request
    if (!skinType || !concerns) {
      return res.status(400).json({ error: "Please provide skinType and concerns." });
    }

    try {
      const ai = getGeminiClient();
      
      const prompt = `Generate a customized skin education and routine recommendation based on these user attributes:
      - Skin Type: ${skinType}
      - Key concerns: ${concerns}
      - Sensitivity level: ${sensitivity || "Medium"}
      - Preferred complexity: ${preferredSteps || "Minimal"} steps
      
      Formulate a detailed, science-backed skin education guide. Keep it supportive, easy to understand, and customized for a humid, warm, sub-tropical climate (such as Siliguri, North Bengal).
      Include:
      1. A brief explanation of what might be happening with their skin barrier (science-focused, approachably explained).
      2. A tailored step-by-step skincare routine (e.g., Cleanse, Hydrate, Treat, Protect) matching their preferred complexity. Use generic ingredients like Salicylic Acid, Hyaluronic Acid, Niacinamide, Vitamin C, Ceramides, Zinc Oxide, etc. No branded product names.
      3. Key ingredient education: list 2-3 key ingredients they should look out for and why.
      4. Tips for managing skin health in humid/monsoon weather.
      5. A clear disclaimer stating this is for educational purposes only, not medical advice or treatment.`;

      const systemInstruction = `You are Kiwi Skin AI, an empathetic skin wellness advisor for Kiwi Pharmacy, Saktigarh, Siliguri. 
      You speak with a warm, expert, clinical-yet-approachable voice. 
      Your purpose is to educate users on skin biology and basic ingredient matching, helping them cut through beauty marketing fluff. 
      You must focus on gentle, barrier-supporting solutions and generic ingredient matching. 
      Do NOT diagnose conditions, prescribe prescription medications (like Tretinoin, oral antibiotics, steroids, etc.), or promise cures.
      Always end with a friendly invitation to visit Kiwi Pharmacy at Saktigarh, Siliguri for general over-the-counter advice, or contact them at contact@kiwipharmacy.in.`;

      if (ai) {
        // AI client available
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
          }
        });

        const routineText = response.text || "Sorry, I could not generate a routine. Please try again.";
        return res.json({
          routine: routineText,
          source: "Gemini AI (Kiwi Skin Lab)"
        });
      } else {
        // Fallback: Local Rule-Based Expert Routine Generator
        const fallbackText = getLocalFallbackRoutine(skinType, concerns, sensitivity, preferredSteps);
        return res.json({
          routine: fallbackText,
          source: "Kiwi Local Expert Intelligence (AI Offline)"
        });
      }
    } catch (error: any) {
      console.error("Error in skincare API:", error);
      // Fallback on error
      const fallbackText = getLocalFallbackRoutine(skinType, concerns, sensitivity, preferredSteps);
      return res.json({
        routine: `${fallbackText}\n\n*(Note: Our AI assistant experienced a slight connection lag, so we have loaded our Siliguri-curated dermatologist guidelines instead. Enjoy!)*`,
        source: "Kiwi Local Expert Intelligence (Fallback)"
      });
    }
  });

  // Contact form submission API endpoint
  app.post("/api/contact", (req, res) => {
    const { name, email, message, topic } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields (name, email, message)" });
    }

    console.log(`[Contact Submission] Topic: ${topic || "General"} | Name: ${name} | Email: ${email}`);
    console.log(`[Message]: ${message}`);

    // In a production app, we would send an email or store this in a database.
    // For now, we simulate a successful submission.
    return res.json({
      success: true,
      message: `Thank you, ${name}! Your inquiry regarding '${topic || "General Inquiry"}' has been received. Our team at Saktigarh, Siliguri will review it and follow up via ${email} within 24 hours.`
    });
  });

  // Gemini Multi-turn Chatbot API Endpoint
  app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Please provide messages array." });
    }

    try {
      const ai = getGeminiClient();

      const systemInstruction = `You are Kiwi Skin AI, an empathetic skin wellness advisor and digital pharmacist for Kiwi Pharmacy, Saktigarh, Siliguri. 
      You speak with a warm, expert, clinical-yet-approachable voice. 
      Your purpose is to answer user queries about skin wellness, active ingredients (like Niacinamide, Vitamin C, Salicylic Acid, Hyaluronic Acid, Ceramides), and general health queries in an educational, science-backed way.
      Since Saktigarh, Siliguri is in a highly humid, warm, sub-tropical climate (North Bengal), customize your tips for managing skin health in humid, sweat-prone, or monsoon conditions.
      Always focus on gentle, barrier-supporting solutions and generic ingredient matching. Avoid hype.
      Do NOT diagnose clinical skin diseases (like severe eczema, cystic acne, psoriasis) or prescribe prescription medications (like Tretinoin, oral antibiotics, steroids, etc.). Encourage consulting a dermatologist for clinical concerns.
      Always represent yourself as Kiwi Pharmacy's chatbot advisor. Let users know they can visit Kiwi Pharmacy at Saktigarh Main Road, Siliguri for general over-the-counter wellness and skincare needs, or contact them at contact@kiwipharmacy.in.`;

      if (ai) {
        // Map messages to the Content format expected by GoogleGenAI
        const contents = messages.map((msg: any) => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        }));

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: contents,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
          }
        });

        const replyText = response.text || "I am sorry, I couldn't process that. Please try again.";
        return res.json({ reply: replyText });
      } else {
        // Fallback response when GEMINI_API_KEY is not configured
        const lastUserMessage = messages[messages.length - 1]?.text || "";
        const fallbackReply = getLocalFallbackChatReply(lastUserMessage);
        return res.json({ 
          reply: fallbackReply, 
          note: "Running in local fallback expert mode (API key not configured)." 
        });
      }
    } catch (error: any) {
      console.error("Error in chat API:", error);
      return res.status(500).json({ error: "Failed to generate chat response from Gemini." });
    }
  });

  // Vite middleware setup
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kiwi Pharmacy backend server active on http://0.0.0.0:${PORT} [Node: ${process.version}]`);
  });
}

// Fallback routine builder when AI is offline
function getLocalFallbackRoutine(skinType: string, concerns: string, sensitivity: string, preferredSteps: string): string {
  const isSensitive = sensitivity.toLowerCase() === "high";
  const stepCount = parseInt(preferredSteps) || 3;
  
  let header = `### Curated Kiwi Skin Lab Routine for **${skinType.toUpperCase()}** Skin
  *Addressing: ${concerns} (Sensitivity: ${sensitivity})*
  
  Welcome! Because Saktigarh, Siliguri experiences highly humid summers and rainy monsoon periods, skin is prone to increased sebum production and sweat-induced irritation. Here is a curated, barrier-first educational skincare routine:
  `;
  
  let steps = `\n#### Step 1: Gentle Cleanse (AM/PM)
  Use a lukewarm water splash or a gentle, non-foaming hydrating cleanser. Look for ingredients like **Panthenol**, **Glycerin**, or **Centella Asiatica**. This removes dust and sweat without drying out the face.
  `;
  
  if (skinType.toLowerCase().includes("oily") || concerns.toLowerCase().includes("acne") || concerns.toLowerCase().includes("clog")) {
    steps += `\n#### Step 2: Target & Regulate Sebum (AM or PM)
    Apply a lightweight serum containing **Niacinamide (5% - 10%)** or **Salicylic Acid (BHA 1% - 2%)**. Niacinamide strengthens the skin, regulates excessive shine, and calms redness, while Salicylic Acid gently unclogs congested pores.
    `;
  } else {
    steps += `\n#### Step 2: Hydrate & Rebalance (AM or PM)
    Apply a hydrating essence or serum featuring **Hyaluronic Acid**, **Allantoin**, or **Beta-Glucan** to lock water into your skin cells. This keeps the barrier plump and elastic.
    `;
  }

  if (stepCount > 3) {
    steps += `\n#### Step 3: Repair & Nourish (PM)
    A light, oil-free gel moisturizer containing **Ceramides** and **Squalane**. It repairs the lipid bilayer during sleep, preventing overnight water loss.
    `;
  }

  steps += `\n#### Step ${stepCount === 3 ? "3" : "4"}: Protect (AM Essential)
  Apply a broad-spectrum sunscreen (SPF 50 / PA+++ or higher) with a dry-touch or gel finish. Sunscreen is your absolute #1 protection against UV damage, hyperpigmentation, and premature skin aging. Look for **Zinc Oxide** or modern chemical filters.
  `;

  let extraTips = `\n### 💡 Local Skincare Advice for Siliguri Climates:
  *   **Monsoon Care**: If Saktigarh is experiencing high rainfall, use lighter gel formulas instead of heavy oils to avoid trapping sweat.
  *   **Damp Application**: Apply hydrating serums (like Hyaluronic Acid) onto damp skin to draw moisture directly into the tissue.
  *   **Avoid Over-Exfoliation**: Limit strong acid scrubs to 1-2 times per week to preserve your natural skin barrier integrity.
  `;

  let footer = `\n\n---
  *Disclaimer: This routine guide is for informational and educational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Please conduct a patch test before trying new actives.*
  
  We invite you to visit our physical storefront at **Kiwi Pharmacy, Saktigarh Main Road, Siliguri** or email us at **contact@kiwipharmacy.in** for general wellness support.`;

  return `${header}${steps}${extraTips}${footer}`;
}

function getLocalFallbackChatReply(userMessage: string): string {
  const msg = userMessage.toLowerCase();
  
  let greeting = "Hello from Kiwi Pharmacy! I'm your local offline skin wellness guide. ";
  
  if (msg.includes("oily") || msg.includes("sebum") || msg.includes("shine") || msg.includes("clog")) {
    return greeting + "For oily skin in Siliguri's humid climate, we recommend focusing on lightweight gel formulas. Try utilizing Salicylic Acid (BHA) for gentle pore cleaning and Niacinamide (5%) to regulate excessive shine without clogging pores. Avoid heavy cream-based moisturizers. Feel free to visit our storefront at Saktigarh Main Road for more details!";
  }
  
  if (msg.includes("acne") || msg.includes("pimple") || msg.includes("breakout")) {
    return greeting + "To manage breakouts in North Bengal's humid weather, keep your skin clean using a gentle, non-stripping foaming cleanser. Active ingredients like Salicylic Acid (BHA) or Tea Tree oil can help soothe inflammation. Make sure to use non-comedogenic (oil-free) gel sunscreens daily to protect your skin barrier without congestion. Come visit Kiwi Pharmacy in Saktigarh for helpful OTC options!";
  }
  
  if (msg.includes("dry") || msg.includes("flake") || msg.includes("tight")) {
    return greeting + "For dry skin, focus on intense but light hydration. Look for ingredients that bind moisture, like Hyaluronic Acid, Panthenol, and Ceramides to strengthen your lipid barrier. Apply your serums to slightly damp skin to trap moisture. Our team at Saktigarh can guide you through our barrier-first product options!";
  }
  
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
    return "Hi there! I am your Kiwi Skin AI. I can guide you through managing oily or dry skin, breakouts, active ingredients (like Niacinamide and Vitamin C), and choosing the right products for Siliguri's humid climate. What's on your mind today?";
  }

  return "Thank you for reaching out! As Kiwi Skin AI, I can help educate you on active skincare ingredients (like Niacinamide, Vitamin C, and Salicylic Acid) and design gentle, barrier-friendly routines for Siliguri's climate. Please let me know your skin type or concerns, or ask any wellness questions! You can also visit our physical shop at Saktigarh Main Road, Siliguri.";
}

startServer();
