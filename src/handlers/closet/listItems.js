const { listClosetItems } = require("../../repositories/closetRepository");

module.exports.listItems = async (event) => {
  try {
    const userId = event.queryStringParameters.userId;

    const items = await listClosetItems(userId);

    return {
      statusCode: 200,
      body: JSON.stringify(items),
    };
  } catch (error) {
    console.error("listItems: error", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: error.message }),
    };
  }
};