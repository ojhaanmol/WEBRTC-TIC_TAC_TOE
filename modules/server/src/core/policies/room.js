const { AppError }= require("../errors/app")

class RoomPolicies{

    static userWithMultiplePossessionException= new AppError(
        "BE: user already has a possession cannot attempt to create new room.",
        { code: "USER_WITH_POSSESSION" }
    );

    static GatewayExceptionFetchRoomByUser= (cause) => new AppError(
        "BE: fetch room by user gateway failed",
        { cause, code: "GATEWAY_EXCEPTION" }
    )

}

module.exports= { RoomPolicies }