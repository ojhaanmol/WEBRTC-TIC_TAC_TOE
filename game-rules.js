const fs= require('fs');
class FsTransport{

    #path
    constructor(
        {initiator, path= './transport.txt'}
    ){
        this.#path= initiator?
            this.#createTransportFile( path )
        :
            this.#registerTransportFile( path );
    }

    #createTransportFile( path ){
        fs.writeFileSync( path, '' );
        return path;
    }

    #registerTransportFile( path ){
        return path;
    }

    append( data ){
        fs.appendFileSync( this.#path, data+'\n' );
    }

}

class FsApp{

    #path;
    routers={};
    constructor({
        initiator,
        path= './transport.txt',
    }){

        this.#path= initiator?
            this.#createTransportFile( path ):
            this.#registerTransportFile( path );

    }

    #createTransportFile( path ){
        fs.writeFileSync( path, '' );
        return path;
    }

    #registerTransportFile( path ){
        return path;
    }

    #watch(){
        return fs.watchFile( this.#path, (curr, prev) => {

            const lines= this.#read().split('\n');
            const { query, payload }= JSON.parse( lines.slice(-1) );
        
        });
    }

    #read(){
        return fs.readFileSync( this.#path, { encoding: 'utf-8' } );
    }

    register( route, controller ){
        this.routers[ route ]= controller
    }

    log( rows= Array ){
        for( let row of rows )
            console.log(row);
    }

    listen(){
        this.#watch();
    }

}


class AppError extends Error{
    code
    constructor(message, options={ cause=null, code: 'APP_ERROR' }){
        super(message, options)
        this.code= options.code;
    }
}

class Cell{
    
    #symbol
    
    constructor(){
        this.#symbol= '';
    }

    activate( symbol ){

        if( !symbol )
            throw new AppError('CELL: cannot activate cell')
        
        this.#symbol= String(symbol);
    }

    getData(){
        return this.#symbol;
    }

}

class Board{

    #state;

    constructor(){
        this.#state= [
            [new Cell(), new Cell(), new Cell()],
            [new Cell(), new Cell(), new Cell()],
            [new Cell(), new Cell(), new Cell()]
        ]
    }

    activateCell( symbol, x, y ){
        
        if(!symbol)
            throw new AppError('BOARD: invalid cell symbol', { code: 'INVALID_CELL_CODE' });
        
        if(!this.#state[ x ][ y ])
            throw new AppError('BOARD: cannot set cell', { code: 'INVALID_CELL_LOCATION' });
        
        this.#state[x][y].activate( symbol );
    }

    getBoard(){
        return this.#state.map(
            row => row.map(
                cell => cell.getData()
            )
        );
    }

}

class BoardRepo{

    #board;
    constructor({board= new Board(),}){
        this.#board= board;
    }

    markSymbolAt( symbol, x, y ){
        this.#board.activateCell( symbol, x, y );
    }

}

class Player{

    #active
    constructor({isInitiator}){
        this.#active= isInitiator ? true : false;
    }

    activate(){
        if(this.#active)
            throw new AppError("PLAYER: illegal operation, already active");
        this.#active= true;
    }

    deactivate(){
        if(!this.#active)
            throw new AppError("PLAYER: illegal operation, already deactive");
        this.#active= false;
    }

    getState(){
        return this.#active;
    }

}

class PlayerRepo{

    #player;
    constructor({ player= new Player() }){
        this.#player= player;
    }

    freeze(){
        this.#player.activate();
    }

    unfreeze(){
        this.#player.deactivate();
    }

    allowedToMakeMove(){
        return this.#player.getState();
    }

}

class UsePutPlayerMark{
    
    #player;
    #board;
    #mark;
    constructor({
        playerRepo= new PlayerRepo(),
        boardRepo= new BoardRepo(),
        mark= 'X'
    }){
        this.#player= playerRepo;
        this.#board= boardRepo;
        this.#mark= mark;
    }

    execute(position){
        if(this.#player.allowedToMakeMove())
            this.#board.markSymbolAt( this.#mark, position.x, position.y );
    }

}

class UseAcceptsOpponentMark{
    
    #opponent;
    #board;
    #mark;
    constructor({
        playerRepo= new PlayerRepo(),
        boardRepo= new BoardRepo(),
        mark= 'O'
    }){
        this.#opponent= playerRepo;
        this.#board= boardRepo;
        this.#mark= mark;
    }

    execute(position){
        if(!this.#player.allowedToMakeMove())
            this.#board.markSymbolAt( this.#mark, position.x, position.y );
    }

}


class GameControllers{
    
    constructor({
        app= new FsApp(),
        acceptOpponentMark= new UseAcceptsOpponentMark(),
        putPlayerMArk= new UsePutPlayerMark()
    }){
        app.registerRoute( acceptOpponentMark.execute )
    }

    opponentMove(){

    }

}

class OpponentMarkPresenter{

    static fullfiled(){

    }

}



//

const boardRepo= new BoardRepo({
    board: new Board()
});

const playerRepo= new PlayerRepo({
    player: new Player({
        isInitiator: true
    })
});

const putPlayerMark= new UsePutPlayerMark({
  boardRepo,
  playerRepo,
  mark: 'X',  
});

const acceptOpponentMark= new UseAcceptsOpponentMark({
    boardRepo,
    playerRepo,
    mark: 'O'
});

const app= new FsApp({
    initiator:true,
});

const controller= new GameControllers({
    acceptOpponentMark,
    putPlayerMark,
    app
})