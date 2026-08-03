const { describe, test, expect }= require("@jest/globals");

const { AppError }= require("../../../core/errors/app")

const { RoomServices }= require("../../../core/services/room-services")

class UseFetchRoom{
    execute=async( roomId )=>{

        if(!roomId)
            throw new AppError("BE: invalid room identifire", { code: "INVALID_ROOM_ID" })

    }
}

const mockFetchRoomByIdException= new Error('MOCK FETCH ROOM BY ID ERROR');
const calledFetchRoomByIdExceptionInputAttributes= { id: undefined };
async function mockFetchRoomByIdException(id){
    calledFetchRoomByIdExceptionInputAttributes.id= id;
    throw mockFetchRoomByIdException;
}

const mockFetchRoomByIdData= {
    id: 'mock-room-id',
    expiration: +new Date(),
    expirationToConnect: +new Date(),
    owner: {
        id: 'mock-owner-id',
        description: 'mock-owner-description'
    },
    participants: []
};

const calledFetchRoomByIdInputAttributes= { id: undefined };
async function mockFetchRoomById(id){
    calledFetchRoomByIdInputAttributes.id= id;
    return mockFetchRoomByIdData;
}

const calledFetchRoomByIdMissinrRoomIdInputAttributes= { id: undefined };
async function mockFetchRoomByIdMissingRoomId(id){
    calledFetchRoomByIdMissinrRoomIdInputAttributes.id= id;
    return { ...mockFetchRoomByIdData, id: undefined};
}

const calledFetchRoomByIdMissinrExpiryInputAttributes= { id: undefined };
async function mockFetchRoomByIdMissingExpiration(id){
    calledFetchRoomByIdMissinrExpiryInputAttributes.id= id;
    return { ...mockFetchRoomByIdData, expiration: undefined};
}

const calledFetchRoomByIdMissinrExpiryToConnectInputAttributes= { id: undefined };
async function mockFetchRoomByIdMissingExpirationToConnect(id){
    calledFetchRoomByIdMissinrExpiryToConnectInputAttributes.id= id;
    return { ...mockFetchRoomByIdData, expirationToConnect: undefined};
}

const calledFetchRoomByIdMissinrOwnerSegmentInputAttributes= { id: undefined };
async function mockFetchRoomByIdMissingOwnerSegment(id){
    calledFetchRoomByIdMissinrOwnerSegmentInputAttributes.id= id;
    return { ...mockFetchRoomByIdData, owner: undefined};
}

const calledFetchRoomByIdMissinrOwnerIdInputAttributes= { id: undefined };
async function mockFetchRoomByIdMissingOwnerId(id){
    calledFetchRoomByIdMissinrOwnerIdInputAttributes.id= id;
    return { ...mockFetchRoomByIdData, owner: { ...mockFetchRoomByIdData.owner, id: undefined }};
}

const calledFetchRoomByIdMissinrOwnerDescriptionInputAttributes= { id: undefined };
async function mockFetchRoomByIdMissingOwnerDescription(id){
    calledFetchRoomByIdMissinrOwnerDescriptionInputAttributes.id= id;
    return { ...mockFetchRoomByIdData, owner: { ...mockFetchRoomByIdData.owner, description: undefined }};
}

describe("USECASE FETCH ROOM", ()=>{

    const mockRoomId= 'mock-room-id'

    test("class UseFetchRoom should be defined as a class", ()=>{
        expect(UseFetchRoom).toBeDefined();
        expect(new UseFetchRoom()).toBeInstanceOf(UseFetchRoom);
    });

    test("class UseFetchRoom should have async method execute", ()=>{
        expect(new UseFetchRoom()).toHaveProperty("execute");
        expect(typeof new UseFetchRoom().execute).toBe("function");
        expect(new UseFetchRoom().execute( mockRoomId )).toBeInstanceOf(Promise)
    });

    test("class UseFetchRoom should throw error when invalid roomId is passed", ()=>{

        const usecase= new UseFetchRoom();

        expect( async()=>await usecase.execute( "" ) ).rejects
        .toMatchObject({
            message: "BE: invalid room identifire",
            code: "INVALID_ROOM_ID"
        });

        expect( async()=>await usecase.execute( null ) ).rejects
        .toMatchObject({
            message: "BE: invalid room identifire",
            code: "INVALID_ROOM_ID"
        });

        expect( async()=>await usecase.execute( undefined ) ).rejects
        .toMatchObject({
            message: "BE: invalid room identifire",
            code: "INVALID_ROOM_ID"
        });

    });

    test("class UseFetchRoom should throw error ports are giving exception", ()=>{

        const usecase= new UseFetchRoom({
            roomServices: new RoomServices({
                // fetchRoomByUser: 
            })
        })

    });

});