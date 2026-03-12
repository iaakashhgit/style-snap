const { deleteClosetItem } = require("../../repositories/closetRepository");

module.exports.deleteItem = async (event) => {
  try {
    const body = JSON.parse(event.body);
    const { userId, itemId } = body;

    await deleteClosetItem(userId, itemId);

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Item deleted" }),
    };
  } catch (error) {
    console.error("deleteItem: error", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: error.message }),
    };
  }
};
