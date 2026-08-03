const { AppError }=require("../errors/app");

function LocalDescription(lc){

    if(!lc)
        throw new AppError("BE: invalid localDescription", {code: "INVALID_LOCAL_DESCRIPTION"})

    return lc;
}

module.exports= { LocalDescription }