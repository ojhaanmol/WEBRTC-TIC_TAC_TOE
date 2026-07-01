class AppError extends Error{
    constructor(message, options){
        super(message, options);
        this.code= options?.code ?? undefined;
    }
}

module.exports= { AppError }