const { S3Client, PutObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const s3 = new S3Client({
  region: "ap-south-1"
});

const BUCKET_NAME = process.env.BUCKET_NAME || "stylesnap-closet-dev-525279758632";

async function generateUploadUrl(fileName) {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: fileName,
    ContentType: "image/jpeg"
  });

  return await getSignedUrl(s3, command, { expiresIn: 300 });
}

async function generateGetUrl(fileName) {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: fileName,
  });

  return await getSignedUrl(s3, command, { expiresIn: 300 });
}

module.exports = { generateUploadUrl, generateGetUrl };