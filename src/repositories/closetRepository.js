const {
  PutCommand,
  QueryCommand,
  DeleteCommand,
} = require("@aws-sdk/lib-dynamodb");
const dynamoDb = require("../services/aws/dynamoService");
const { randomUUID } = require("crypto");

const TABLE_NAME = "StyleSnapTable";

const addClosetItem = async (userId, itemData) => {
  try {
    const itemId = randomUUID();;

    const params = {
      TableName: TABLE_NAME,
      Item: {
        PK: `USER#${userId}`,
        SK: `ITEM#${itemId}`,
        entityType: "CLOSET_ITEM",
        ...itemData,
        createdAt: Date.now(),
      },
    };

    await dynamoDb.send(new PutCommand(params));
    return itemId;
  } catch (error) {
    throw error;
  }
};

const listClosetItems = async (userId) => {
  try {
    const params = {
      TableName: TABLE_NAME,
      KeyConditionExpression: "PK = :pk AND begins_with(SK, :sk)",
      ExpressionAttributeValues: {
        ":pk": `USER#${userId}`,
        ":sk": "ITEM#",
      },
    };

    const result = await dynamoDb.send(new QueryCommand(params));
    return result.Items;
  } catch (error) {
    console.error("listClosetItems: error", error);
    throw error;
  }
};

const deleteClosetItem = async (userId, itemId) => {
  try {
    const params = {
      TableName: TABLE_NAME,
      Key: {
        PK: `USER#${userId}`,
        SK: `ITEM#${itemId}`,
      },
    };

    await dynamoDb.send(new DeleteCommand(params));
  } catch (error) {
    console.error("deleteClosetItem: error", error);
    throw error;
  }
};

module.exports = {
  addClosetItem,
  listClosetItems,
  deleteClosetItem,
};