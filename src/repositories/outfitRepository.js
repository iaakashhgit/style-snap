const { PutCommand, QueryCommand } = require("@aws-sdk/lib-dynamodb");

const dynamoDb = require("../services/aws/dynamoService");

const { randomUUID } = require("crypto");

const TABLE_NAME = "StyleSnapTable";

const saveOutfit = async (userId, eventType, outfit) => {
  try {
    console.log("Saving outfit for user:", userId);

    const outfitId = randomUUID();

    const params = {
      TableName: TABLE_NAME,
      Item: {
        PK: `USER#${userId}`,
        SK: `OUTFIT#${outfitId}`,
        entityType: "OUTFIT",
        eventType,
        outfit,
        createdAt: Date.now(),
      },
    };

    await dynamoDb.send(new PutCommand(params));

    console.log("Saved outfit:", outfitId);

    return outfitId;
  } catch (error) {
    console.error("saveOutfit: error", error);
    throw error;
  }
};

const getOutfitHistory = async (userId) => {
  try {
    const params = {
    TableName: TABLE_NAME,
    KeyConditionExpression: "PK = :pk AND begins_with(SK, :sk)",
    ExpressionAttributeValues: {
      ":pk": `USER#${userId}`,

      ":sk": "OUTFIT#",
    },
  };
  const result = await dynamoDb.send(new QueryCommand(params));
  return result.Items;
  } catch (error) {
    console.error("Error fetching outfit history for user:", userId, error);
    throw error;
  }
};

module.exports = {
  saveOutfit,

  getOutfitHistory,
};
