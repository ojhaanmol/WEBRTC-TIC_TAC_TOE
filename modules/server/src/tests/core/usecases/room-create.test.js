const { describe, test, expect }= require("@jest/globals");

const { AppError }= require("../../../core/errors/app");
const { LocalDescription }= require("../../../core/entities/local-description");
const { UserId }= require("../../../core/entities/user-identifire");


const { CreateRoom }= require("../../../core/usecase/create-room");
const { RoomServices }= require("../../../core/services/room-services");
const { RoomPolicies }= require("../../../core/policies/room");

const { 
    createNewRoom,
	createNewRoomException,
	createNewRoomExceptionAttributes,
	createNewRoomMissingExpiry,
	createNewRoomMissingExpiryToConnect,
	createNewRoomMissingId,
	createNewRoomRecivedAttributes,
	createRoomException,
	fetchRoomByUser,
	fetchRoomByUserGatewayError,
	fetchRoomByUserGatewayException,
	fetchRoomByUserGatewayExceptionUserId,
	fetchRoomByUserGatewayUserId,
	fetchRoomByUserNoPossession,
	fetchRoomByUserNoPossessionRecived,
	mockRoom,
	newRoom
}= require("../../../core/mocks/create-toom.mock");

describe("CORE USECASE ROOM CREATE", ()=>{

    const ownerId= 'mock-owner-identifire';
    const localDescription= { message: "mock-owner-local-description" };

    const ports= {
        roomServices: new RoomServices({
            fetchRoomByUser: fetchRoomByUserNoPossession,
            createNewRoom
        }),
    }

    test("CreateRoom should be defined as a class", ()=>{
        expect(CreateRoom).toBeDefined();
        expect(new CreateRoom(ports)).toBeInstanceOf(CreateRoom);
    });

    test("CreateRoom should have async property execute", ()=>{
        expect(new CreateRoom(ports).execute).toBeDefined();
        expect(new CreateRoom(ports).execute( ownerId, localDescription )).toBeInstanceOf(Promise);
    });

    test("CreateRoom should throw error when ownerId is falsy or empty", ()=>{

        expect(()=>new CreateRoom(ports).execute(undefined, localDescription )).rejects.toMatchObject({
            message: "BE: invalid userId",
            code: "INVALID_USER_ID",
        });
        
        expect(async()=>await new CreateRoom(ports).execute("", localDescription )).rejects.toMatchObject({
            message: "BE: invalid userId",
            code: "INVALID_USER_ID"
        });

    });

    test("CreateRoom should throw error when ownerId is not string", ()=>{

        expect(async()=>await new CreateRoom(ports).execute(true, localDescription )).rejects.toMatchObject({
            message: "BE: invalid userId",
            code: "INVALID_USER_ID"
        });

    });


    test("CreateRoom should throw error when localDescription is falsy or empty", ()=>{

        expect(()=>new CreateRoom(ports).execute(ownerId, undefined)).rejects.toMatchObject({
            message: "BE: invalid localDescription",
            code: "INVALID_LOCAL_DESCRIPTION",
        });

    });

    test("CreateRoom should throw error when not able to fetch room by userId", async()=>{

        const usecase= new CreateRoom({
            ...ports,
            roomServices: new RoomServices({
                fetchRoomByUser: fetchRoomByUserGatewayException
            }),
        });

        expect( async()=>await usecase.execute(ownerId, localDescription) ).rejects.toMatchObject({
            message: "BE: fetch room by user gateway failed",
            code: "GATEWAY_EXCEPTION",
        });

    });

    test("CreateRoom should throw exception when possession is found for the owner", ()=>{

        const usecase= new CreateRoom({
            roomServices: new RoomServices({fetchRoomByUser})
        });

        expect( async()=>await usecase.execute(ownerId, localDescription) ).rejects.toMatchObject({
            message: "BE: user already has a possession cannot attempt to create new room.",
            code: "USER_WITH_POSSESSION"
        });

    });

    test("CreateRoom should handle exception when romm creation service fails.", ()=>{

        const usecase= new CreateRoom({
            roomServices: new RoomServices({
                fetchRoomByUser: fetchRoomByUserNoPossession,
                createNewRoom: createNewRoomException
            })
        });

        expect( async()=>await usecase.execute(ownerId, localDescription) ).rejects.toMatchObject({
            message: "unable to create new room",
            code: "CREATE_ROOM_GATEWAY_EXCEPTION"
        });


    });

    test("CreateRoom should throw error when attributes are missing.", ()=>{

        const missingRoomIdUsecase= new CreateRoom({
            roomServices: new RoomServices({
                fetchRoomByUser: fetchRoomByUserNoPossession,
                createNewRoom: createNewRoomMissingId
            })
        });

        const missingRoomExpiryUsecase= new CreateRoom({
            roomServices: new RoomServices({
                fetchRoomByUser: fetchRoomByUserNoPossession,
                createNewRoom: createNewRoomMissingExpiry
            })
        });

        const missingRoomExpiryToJoibUsecase= new CreateRoom({
            roomServices: new RoomServices({
                fetchRoomByUser: fetchRoomByUserNoPossession,
                createNewRoom: createNewRoomMissingExpiryToConnect
            })
        });

        expect( async()=>await missingRoomIdUsecase.execute( ownerId, localDescription )  ).rejects
        .toMatchObject({ code: "CREATE_ROOM_GATEWAY_EXCEPTION" });
        
        expect( async()=>await missingRoomExpiryUsecase.execute( ownerId, localDescription )  ).rejects
        .toMatchObject({ code: "CREATE_ROOM_GATEWAY_EXCEPTION" });
         
        expect( async()=>await missingRoomExpiryToJoibUsecase.execute( ownerId, localDescription )  ).rejects
        .toMatchObject({ code: "CREATE_ROOM_GATEWAY_EXCEPTION" });

    });

    test("CreateRoom should return proper room attributes", ()=>{

        const usecase= new CreateRoom({
            roomServices: new RoomServices({
                fetchRoomByUser: fetchRoomByUserNoPossession,
                createNewRoom: createNewRoom
            })
        });

        expect( async()=>(await usecase.execute( ownerId, localDescription )).id ).resolves.toBe( newRoom.id );

        expect( async()=>+new Date( (await usecase.execute( ownerId, localDescription )).expiration) ).resolves.toBe( newRoom.expiration );

        expect( async()=>+new Date( (await usecase.execute( ownerId, localDescription )).expirationToConnect) ).resolves.toBe( newRoom.expirationToConnect );

    });

});