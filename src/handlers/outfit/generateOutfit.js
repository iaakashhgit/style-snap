const { listClosetItems } = require("../../repositories/closetRepository");

const {
  generateOutfitRecommendation,
} = require("../../services/ai/outfitGenerator");

const { saveOutfit } = require("../../repositories/outfitRepository");


module.exports.generateOutfit = async (event) => {

  try {

    const body = JSON.parse(event.body);

    const { userId, eventType } = body;


    if (!userId || !eventType) {

      return {

        statusCode: 400,

        body: JSON.stringify({

          message: "userId and eventType required",

        }),

      };

    }


    const closetItems = await listClosetItems(userId);


    if (!closetItems || closetItems.length === 0) {

      return {

        statusCode: 400,

        body: JSON.stringify({

          message: "No closet items found",

        }),

      };

    }


    const outfit = await generateOutfitRecommendation(

      eventType,

      closetItems

    );


    const outfitId = await saveOutfit(

      userId,

      eventType,

      outfit

    );


    return {

      statusCode: 200,

      body: JSON.stringify({

        message: "Outfit generated successfully",

        outfitId,

        outfit,

      }),

    };

  }

  catch (error) {

    console.error(error);


    return {

      statusCode: 500,

      body: JSON.stringify({

        message: "Error generating outfit",

        error: error.message,

      }),

    };

  }

};