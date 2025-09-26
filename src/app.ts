const h = document.querySelector("header") as HTMLDivElement;
h.style.color = "rgb(200,30,60)"

export class NumberHandler{
    private _x: number;
    protected _y: number;
    
    constructor(a: number, b:number){
        this._x = a;
        this._y= b;
    }

    get x(){
        return this._x;
    };

    set x(v: number){
        if (v > 0) this._x = v;
    }

    get y(){
        return this._y;
    };

    static help(){
        console.log("Összeadás: +, Kivonás: -, szorzás:");
    }

    sum(): number {
        return this._x + this._y;
    }

    subtraction(): number {
        return this._x - this._y;
    }
    
    multiplication(): number{
        return this._x * this._y;
    }
    division(): number {
        return this._x / (this._y !== 0 ? this._y : 1);
    }
}

// Példányosítás - létrejön az objektum a class (típus) alapján
const numberObj = new NumberHandler(5, 9);
numberObj.x = 100;
console.log(numberObj.x);
console.log(numberObj.division(), numberObj.multiplication(), numberObj.subtraction(), numberObj.sum());
NumberHandler.help();
