const { PutCommand, GetCommand } = require("@aws-sdk/lib-dynamodb");
const dynamoDb = require("../services/aws/dynamoService");

const TABLE_NAME = "StyleSnapTable";

const createUser = async (userId) => {
  try {
    const params = {
      TableName: TABLE_NAME,
      Item: {
        PK: `USER#${userId}`,
        SK: "PROFILE",
        entityType: "USER_PROFILE",
        subscription: "FREE",
        createdAt: Date.now(),
      },
    };
    await dynamoDb.send(new PutCommand(params));
  } catch (error) {
    throw error;
  }
};

const getUser = async (userId) => {
  try {
    const params = {
      TableName: TABLE_NAME,
      Key: {
        PK: `USER#${userId}`,
        SK: "PROFILE",
      },
    };
    const result = await dynamoDb.send(new GetCommand(params));
    return result.Item;
  } catch (error) {
    throw error;
  }
};

module.exports = { createUser, getUser };
