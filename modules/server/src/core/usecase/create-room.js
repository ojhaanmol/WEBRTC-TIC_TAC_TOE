const { RoomPolicies }= require("../policies/room");
const { LocalDescription }= require("../entities/local-description");
const { UserId }= require("../entities/user-identifire");

class CreateRoom{

    #room
    constructor({
        roomServices
    }){
        this.#room= roomServices;
    }

    execute=async(ownerId, localDescription)=>{
        
        if( await this.#room.fetchByUser( UserId( ownerId ) ) )
            throw RoomPolicies.userWithMultiplePossessionException;

        return await this.#room.create( UserId( ownerId ), LocalDescription( localDescription ) );
        
    }

}

module.exports= { CreateRoom }