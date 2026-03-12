const { analyzeClothingImage } = require("../../services/ai/visionAnalyzer");
const { addClosetItem } = require("../../repositories/closetRepository");
const { generateGetUrl } = require("../../services/aws/s3Service");

module.exports.analyzeClothing = async (event) => {
  try {
    const body = JSON.parse(event.body);
  const { userId, imageUrl, fileName } = body;

  let urlForAI = imageUrl;

  if (fileName) {
    urlForAI = await generateGetUrl(fileName);
  } else if (imageUrl) {
    try {
      const parsed = new URL(imageUrl);
      if (parsed.search && (/x-id=PutObject/i.test(parsed.search) || /x-amz-.*=/i.test(parsed.search))) {
        const key = parsed.pathname.replace(/^\//, "");
        urlForAI = await generateGetUrl(key);
      }
    } catch (e) {
    }
  }

  console.log("analyzeClothing: starting AI call", { urlForAI });

  const aiTimeoutMs = 20000; // 20s
  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("AI request timed out")), aiTimeoutMs)
  );

  let metadataRaw;
  try {
    metadataRaw = await Promise.race([analyzeClothingImage(urlForAI), timeoutPromise]);
  } catch (err) {
    try {
      console.error("analyzeClothing: AI call failed", {
        message: err.message,
        name: err.name,
        stack: err.stack,
        responseStatus: err.response?.status || err.statusCode || null,
        responseBody: err.response?.body || err.response?.data || null,
      });
    } catch (logErr) {
      console.error("analyzeClothing: failed to log error", logErr);
      console.error(err);
    }

    return {
      statusCode: 504,
      body: JSON.stringify({ error: "AI request timed out or failed", name: err.name, message: err.message }),
    };
  }

  let metadata;
  try {
    let jsonStr = metadataRaw.trim();
    if (jsonStr.startsWith("```")) {
      const match = jsonStr.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
      if (match && match[1]) {
        jsonStr = match[1].trim();
      }
    }
    metadata = JSON.parse(jsonStr);
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to parse AI response", details: err.message, metadataRaw }),
    };
  }

  const itemId = await addClosetItem(userId, {
    ...metadata,
    imageUrl: fileName || imageUrl || urlForAI,
  });

  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "Clothing analyzed and saved",
      itemId,
      metadata,
    }),
  };
  } catch (error) {
    console.error("analyzeClothing: unexpected error", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: error.message }),
    };
  }
};

