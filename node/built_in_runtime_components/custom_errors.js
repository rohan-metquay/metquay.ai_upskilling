class NotFoundError extends Error{
    constructor(obj){
        super(`${obj} not found`);
        this.name = "NotFoundError";
        this.statusCode = 404;
    }
}

class ValidationError extends Error{
    constructor(message, field){
        super(message);
        this.name = "Validation Error";
        this.statusCode = 400;
        this.field = field;
    }
}

function checkId(id){
    if(!Number.isInteger(id)) throw new ValidationError("ID must be an Integer!", "id");
    if (id !== 1) throw new NotFoundError(`User ${id}`);
    return { id, name: "Rohan" };
}

function demo(){
    try{
        checkId(7);
        checkId("9");
    }
    catch(err){
        if(err instanceof NotFoundError || err instanceof ValidationError){
            console.log(err.statusCode, err.message);
        }
    }
}

demo();
