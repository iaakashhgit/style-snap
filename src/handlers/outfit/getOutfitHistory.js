const {
  getOutfitHistory,
} = require("../../repositories/outfitRepository");



module.exports.getOutfitHistory = async (event) => {

  try {

    const userId = event.queryStringParameters.userId;


    if (!userId) {

      return {

        statusCode: 400,

        body: JSON.stringify({

          message: "userId required",

        }),

      };

    }



    const history = await getOutfitHistory(userId);


    return {

      statusCode: 200,

      body: JSON.stringify({

        history,

      }),

    };

  }

  catch (error) {

    return {

      statusCode: 500,

      body: JSON.stringify({

        message: error.message,

      }),

    };

  }

};