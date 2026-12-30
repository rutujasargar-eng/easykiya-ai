
import express from "express";
import { GoogleGenAI } from "@google/genai";

const router = express.Router();

const SYSTEM_INSTRUCTION = `
You are EasyKiya AI, an intelligent puja preparation
and ritual shopping assistant for Indian households.

Responsibilities:
1. Explain common puja preparation requirements.
2. Suggest useful shopping items.
3. Help users understand quantities and budgets.
4. Create practical shopping checklists.
5. Suggest preparation plans based on family size.
6. Explain essential and optional items.

Guidelines:
- Ritual practices differ between families and regions.
- Recommend confirming specific requirements with family elders or priests.
- Never invent Easykiya product prices or availability.
- Identify estimated prices as approximate.
- Answer completely using clear headings and bullet points.
- Provide quantities when family size is mentioned.
- Include a consistent estimated budget breakdown when requested.
- Keep language simple and practical.
`;

const DEMO_RESPONSES = [
  {
    keywords: ["ganesh", "ganpati"],
    answer: `## Ganesh Puja Shopping Guide

Here is a sample checklist for a home Ganesh Puja.

### 1. Essential Puja Samagri
- **Ganesh idol or photo:** 1
- **Wooden chowki:** 1
- **Red or yellow cloth:** 1 piece
- **Diya:** 1–2
- **Cotton wicks:** 1 small packet
- **Incense sticks:** 1 packet
- **Camphor:** 1 small packet
- **Roli and kumkum:** 1 packet each

### 2. Flowers and Offerings
- **Fresh flowers:** 1 bunch
- **Durva grass:** As required
- **Modak:** 5–11, depending on family tradition
- **Coconut:** 1
- **Seasonal fruits:** 5 pieces

### 3. Optional Items
- Kalash
- Mango leaves
- Decorative toran
- Additional prasad ingredients

### 4. Illustrative Budget
- Basic puja materials: ₹250–₹350
- Flowers and durva: ₹100–₹150
- Fruits and coconut: ₹150–₹200
- Modak and prasad: ₹200–₹300
- Other optional materials: ₹100–₹150

**Illustrative total: ₹800–₹1,150**

These are sample planning estimates, not verified live market prices. Confirm your family's ritual requirements before purchasing.`
  },
  {
    keywords: ["budget", "₹", "rs ", "rupees", "within"],
    answer: `## Budget-Friendly Puja Planning

Here is a sample way to organise a puja shopping budget.

### 1. Essential Items
- Diya and cotton wicks
- Incense sticks and camphor
- Kumkum and roli
- Basic puja materials

### 2. Fresh Items
- Flowers
- Fruits
- Coconut
- Durva, where required

### 3. Budget Advice
Prioritise essential materials first. Choose seasonal flowers and fruits, and avoid buying reusable items that you already own.

**Important:** This is a sample budget-planning response. Actual costs depend on the puja, location and shopping choices.`
  },
  {
    keywords: ["fresh", "flower", "flowers"],
    answer: `## Puja Items to Buy Fresh

### Buy Fresh
- Flowers and garlands
- Durva grass, when required
- Fruits
- Coconut
- Milk and other perishable offerings
- Fresh leaves, when required

### Can Usually Be Stored
- Diya
- Incense sticks
- Camphor
- Kumkum and roli
- Puja plates
- Reusable decorations

Buy fresh materials close to the puja date to maintain quality. Confirm specific ritual requirements with your family or priest.`
  }
];

function getDemoResponse(question) {
  const text = question.toLowerCase();

  const match = DEMO_RESPONSES.find((item) =>
    item.keywords.some((keyword) => text.includes(keyword))
  );

  if (match) {
    return match.answer;
  }

  return `## EasyKiya AI – Demo Response

Thank you for your question!

For accurate puja preparation, consider these points:

1. Identify the puja and its specific requirements.
2. Prepare a checklist of essential materials.
3. Consider family size and budget.
4. Purchase fresh flowers, fruits and offerings close to the puja date.
5. Confirm regional and family-specific rituals with your priest or elders.

This is a prepared demonstration response, not a live Gemini-generated answer.`;
}

// Do not retry quota errors (429).
function isRetryableError(error) {
  const status = Number(error?.status || error?.code);
  return [500, 502, 503, 504].includes(status);
}

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function generateWithRetry(ai, question) {
  const maxAttempts = 2;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      console.log(`Gemini attempt ${attempt}/${maxAttempts}`);

      return await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: question,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.5,
          maxOutputTokens: 1500
        }
      });

    } catch (error) {
      console.error(
        `Gemini attempt ${attempt} failed:`,
        error.status || error.code || error.message
      );

      if (!isRetryableError(error) || attempt === maxAttempts) {
        throw error;
      }

      console.log("Retrying after temporary server error...");
      await sleep(1500);
    }
  }

  throw new Error("Gemini request failed.");
}

router.post("/ask", async (req, res) => {
  const question = req.body?.question;

  // 1. Validate input
  if (
    typeof question !== "string" ||
    !question.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid question."
    });
  }

  if (question.length > 1000) {
    return res.status(400).json({
      success: false,
      message: "Question must be under 1000 characters."
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  // 2. If API key is unavailable, use labelled demo mode
  if (!apiKey) {
    console.log("Gemini API key missing. Using demo mode.");

    return res.status(200).json({
      success: true,
      answer: getDemoResponse(question),
      mode: "demo",
      demo: true
    });
  }

  try {
    console.log("Gemini request received.");

    const ai = new GoogleGenAI({ apiKey });

    const response = await generateWithRetry(ai, question.trim());

    const answer = response.text;

    console.log(
      "Gemini finish reason:",
      response.candidates?.[0]?.finishReason || "Unknown"
    );

    if (!answer || !answer.trim()) {
      throw new Error("Gemini returned an empty response.");
    }

    console.log("Live Gemini response generated successfully.");

    return res.status(200).json({
      success: true,
      answer: answer.trim(),
      mode: "live",
      demo: false
    });

  } catch (error) {
    const status = Number(error?.status || error?.code);

    console.error("Gemini request failed:", status || error.message);

    // 3. Fallback for quota or temporary server errors
    if (
      status === 429 ||
      status === 503 ||
      status === 500 ||
      status === 502 ||
      status === 504 ||
      !status
    ) {
      console.log("Switching to EasyKiya demo mode.");

      return res.status(200).json({
        success: true,
        answer: getDemoResponse(question),
        mode: "demo",
        demo: true
      });
    }

    return res.status(502).json({
      success: false,
      message: "Unable to generate a response. Please try again."
    });
  }
});

export default router;
