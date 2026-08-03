const { AppError }= require("../errors/app");

function UserId(id){

    if(!id)
        throw new AppError("BE: invalid userId", {code: "INVALID_USER_ID"});
    
    if(typeof id !== 'string')
        throw new AppError("BE: invalid userId", {code: "INVALID_USER_ID"});

    if(id === "")
        throw new AppError("BE: invalid userId", {code: "INVALID_USER_ID"});

    return String( id );

}

module.exports= { UserId }