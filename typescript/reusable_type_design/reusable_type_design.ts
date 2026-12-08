export{};

function fun<T>(a: T): T{
    return a;
}

function fun2<T>(a: T[]): T{
    return a[1];
}

function len<T extends {length: number}>(a: T, b: T): T{
    return a.length >= b.length ? a : b;
}

console.log(len("movie", "cinema"));
console.log(fun2([2,4,5]));

type emp = keyof user;
const is_rohan_active: emp = "isActive";
type name_type = user["name"];
let name: name_type = "Rohan R";
console.log(name, is_rohan_active);

function getProp<T, K extends keyof T>(a: T, b: K): T[K]{
    return a[b];
}

const u: user = {id: "U001", name: "eva", age:87};
console.log(getProp(u, "age"));

type changeToBoolean<T> = { [K in keyof T]: boolean};
type flags = changeToBoolean<user>;
const fg: flags = {id: true, name: false, age: false};
console.log(fg.age === fg.name);

type Optional<T> = { [K in keyof T]?: T[K] };

type makeItPartial = Partial<user>;
const partialUser: makeItPartial = {name: "lana"};
console.log(partialUser.age);
console.log(partialUser.name);

type picky = Pick<user, "name" | "id">;
let pk: picky = {name: "ID1", id: "ID1"};
type omit = Omit<user, "id">;
let om: omit = {age: 29, name: "hehehe"};
type T1 = Exclude<"a" | "b" | "c", "a">;      // "b" | "c"
type T2 = NonNullable<string | null>;         // string

// ---------------------

interface Payable { pay(amount: number): void }

abstract class Account implements Payable {
 protected balance = 0;
 #pin: string; // runtime-private

 constructor(public readonly owner: string, pin: string) {
    this.#pin = pin;
 }
 
 abstract pay(amount: number): void;
 public getBalance() {
    return this.balance;
 }

}

class Savingss extends Account{
    pay(amount: number): void{
        this.balance -= amount;
    }
}


//decorators
function log(original: Function, context: ClassMethodDecoratorContext){
    const fnName = String(context.name);
    
    return function(this: unknown, ...args: unknown[]){
        console.log(`The function name is ${fnName} with the parameters:`, args);
        return original.apply(this, args);
    };
}

class Calc{
    @log
    add(a: number, b: number){
        return a + b;
    }
}

console.log(new Calc().add(2,3));

interface Product { id: number; name: string; price: number }
// Unsafe: compiles, but nothing is actually checked
const p = JSON.parse("body") as Product;
//Here as indicates just a Promise, and not a check.
