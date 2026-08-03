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
        this.routers[ route ]= controller;
    }

    render( rows= Array ){
        for( let row of rows )
            console.log(row);
    }

    listen(){
        this.#watch();
    }

}

const query= new URLSearchParams({name: "Anmol", age: 10}).toString();
console.log(query);
console.log(new URLSearchParams(query).toString());