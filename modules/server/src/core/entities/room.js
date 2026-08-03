const { AppError }=require("../errors/app");

function Room(attributes){

    if(!attributes)
        throw new AppError("BE: missing room attributes", {code: "INVALID_ROOM_ATTRIBUTES"})

    if(!attributes.id)
        throw new AppError("BE: missing attributes id", {code: "INVALID_ROOM_ATTRIBUTES"});

    if(!attributes.expiration)
        throw new AppError('BE: missing attributes expiration', {code: "INVALID_ROOM_EXPIRATION"});

    if(!attributes.expirationToConnect)
        throw new AppError('BE: missing owner timeout', {code: "INVALID_EXP_TO_CONNECT"});

    return {
        id: String(attributes.id),
        expiration: +new Date(attributes.expiration),
        expirationToConnect: +new Date(attributes.expirationToConnect)
    }

}

module.exports= { Room }