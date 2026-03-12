const { generateUploadUrl } = require("../../services/aws/s3Service");
const { randomUUID } = require("crypto");

module.exports.generateUploadUrl = async () => {
  try {
    const fileName = `closet/${randomUUID()}.jpg`;

    const uploadUrl = await generateUploadUrl(fileName);

    return {
      statusCode: 200,
      body: JSON.stringify({
        uploadUrl,
        fileName,
      }),
    };
  } catch (error) {
    console.error("generateUploadUrl: error", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: error.message }),
    };
  }
};