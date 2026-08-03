const { AppError }= require("../errors/app");
const { RoomPolicies }= require("../policies/room");
const { Room }= require("../entities/room");

class RoomServices{
    
    #fetchRoomByUser;
    #createNewRoom;
    constructor({
        fetchRoomByUser,
        createNewRoom
    }){
        this.#fetchRoomByUser= fetchRoomByUser;
        this.#createNewRoom= createNewRoom;
    }

    fetchByUser= async(id)=>{
        try{
            return await this.#fetchRoomByUser( id );
        }
        catch(error){
            throw RoomPolicies.GatewayExceptionFetchRoomByUser( error );
        }        
    }

    create=async(ownerId, localDescription)=>{
        try {
            return {
                ownerId,
                ownerDescription: localDescription,
                ...Room( await this.#createNewRoom(ownerId, localDescription) )
            }
        } catch (error) {
            throw new AppError("unable to create new room", { code: "CREATE_ROOM_GATEWAY_EXCEPTION", cause: error })
        }
    }

}


module.exports= { RoomServices }