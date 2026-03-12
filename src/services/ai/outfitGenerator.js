const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateOutfitRecommendation(eventType, closetItems) {

  const simplifiedCloset = closetItems.map(item => ({
    type: item.type,
    color: item.primaryColor,
    formality: item.formality,
    season: item.season,
  }));


  const prompt = `
You are a fashion stylist AI.

Event: ${eventType}

Closet Items:

${JSON.stringify(simplifiedCloset)}

IMPORTANT:
Return ONLY valid JSON.
Do NOT include markdown.
Do NOT include backticks.

Example:

{
 "shirt": "Black shirt",
 "pants": "Blue jeans",
 "reason": "Good for party"
}
`;


  const response = await client.chat.completions.create({

    model: "gpt-4o-mini",

    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],

    temperature: 0.7,
  });


  let result = response.choices[0].message.content;


  // ✅ CLEAN RESPONSE
  result = result.replace(/```json/g, "")
  result = result.replace(/```/g, "")
  result = result.trim()


  console.log("AI RESULT:", result)


  return JSON.parse(result)

}

module.exports = {
  generateOutfitRecommendation,
};