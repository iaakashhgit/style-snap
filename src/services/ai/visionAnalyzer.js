const openai = require("../../config/openaiClient");

const analyzeClothingImage = async (imageUrl) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content:
            "You are a fashion assistant. Extract structured clothing metadata.",
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this clothing item and return JSON with: type, primaryColor, secondaryColor, pattern, formality, season",
            },
            { type: "image_url", image_url: { url: imageUrl } },
          ],
        },
      ],
      temperature: 0,
    });

    return response.choices[0].message.content;
  } catch (error) {
    // log useful error details and rethrow so caller can surface them
    try {
      console.error("visionAnalyzer: OpenAI error", {
        message: error.message,
        name: error.name,
        stack: error.stack,
        responseStatus: error.response?.status || error.statusCode || null,
        responseBody: error.response?.body || error.response?.data || null,
      });
    } catch (logErr) {
      console.error("visionAnalyzer: failed to log OpenAI error", logErr);
      console.error(error);
    }
    throw error;
  }
};

module.exports = { analyzeClothingImage };
