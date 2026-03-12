const { createUser } = require("../../repositories/userRepository");

const createUserHandler = async (event) => {
  try {
    const body = JSON.parse(event.body);
    const { userId } = body;

    await createUser(userId);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "User created successfully",
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: error,
      }),
    };
  }
};

module.exports = { createUser: createUserHandler };
