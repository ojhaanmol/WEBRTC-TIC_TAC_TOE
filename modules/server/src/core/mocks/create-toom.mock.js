const fetchRoomByUserGatewayExceptionUserId={id: undefined};

const fetchRoomByUserGatewayError= new Error("mock-gateway-exception");
async function fetchRoomByUserGatewayException( id ){
    fetchRoomByUserGatewayExcaptionUserId.id= id;
    throw fetchRoomByUserGatewayError;
}

const fetchRoomByUserGatewayUserId= {id:undefined};
const mockRoom= { roomId: "mock-room-id-0" };

async function fetchRoomByUser( id ){
    fetchRoomByUserGatewayExcaptionUserId= id;
    return mockRoom;
}

let fetchRoomByUserNoPossessionRecived= { id: undefined }
async function fetchRoomByUserNoPossession( id ){
    fetchRoomByUserNoPossessionRecived.id= id;
    return null;
}

const createRoomException= new Error("GATEWAY FAILED");
const createNewRoomRecivedAttributes={
    ownerId: undefined,
    ownerDescription: undefined
}
const newRoom= {
    id: "mock-room-id-1",
    participants: [],
    expiration: +new Date(),
    expirationToConnect: +new Date()
}

async function createNewRoomMissingId( ownerId, ownerDescription ){
    createNewRoomRecivedAttributes.ownerId= ownerId;
    createNewRoomRecivedAttributes.ownerDescription= ownerDescription;
    return {
        ownerId,
        ownerDescription,
        ...newRoom,
        id: undefined 
    }
}

async function createNewRoomMissingExpiry( ownerId, ownerDescription ){
    createNewRoomRecivedAttributes.ownerId= ownerId;
    createNewRoomRecivedAttributes.ownerDescription= ownerDescription;
    return {
        ownerId,
        ownerDescription,
        ...newRoom,
        expiration: undefined 
    }
}

async function createNewRoomMissingExpiryToConnect( ownerId, ownerDescription ){
    createNewRoomRecivedAttributes.ownerId= ownerId;
    createNewRoomRecivedAttributes.ownerDescription= ownerDescription;
    return {
        ownerId,
        ownerDescription,
        ...newRoom,
        expirationToConnect: undefined 
    }
}


async function createNewRoom( ownerId, ownerDescription ){
    createNewRoomRecivedAttributes.ownerId= ownerId;
    createNewRoomRecivedAttributes.ownerDescription= ownerDescription;
    return {
        ownerId,
        ownerDescription,
        ...newRoom,
    }
}

const createNewRoomExceptionAttributes= {
    ownerId: undefined,
    ownerDescription: undefined
}
async function createNewRoomException(ownerId, ownerDescription){
    createNewRoomExceptionAttributes.ownerId= ownerId;
    createNewRoomExceptionAttributes.ownerDescription= ownerDescription;
    throw createNewRoomException;    
}

module.exports={
    fetchRoomByUserGatewayExceptionUserId,
	fetchRoomByUserGatewayError,
	fetchRoomByUserGatewayException,
	fetchRoomByUserGatewayUserId,
	mockRoom,
	fetchRoomByUser,
    fetchRoomByUserNoPossessionRecived,
	fetchRoomByUserNoPossession,
	createRoomException,
	createNewRoomRecivedAttributes,
	newRoom,
	createNewRoomMissingId,
	createNewRoomMissingExpiry,
	createNewRoomMissingExpiryToConnect,
	createNewRoom,
	createNewRoomExceptionAttributes,
	createNewRoomException
}