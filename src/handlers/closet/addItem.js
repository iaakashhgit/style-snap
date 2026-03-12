const { addClosetItem } = require("../../repositories/closetRepository");

module.exports.addItem = async (event) => {
  try {
    const body = JSON.parse(event.body);
    const { userId, ...itemData } = body;

    const itemId = await addClosetItem(userId, itemData);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Item added",
        itemId,
      }),
    };
  } catch (error) {
    console.error("addItem: error", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: error.message }),
    };
  }
};