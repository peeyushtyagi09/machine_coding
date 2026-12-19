// abhi tho hum phase 1 pe h js v/s typescript

function add(a, b){
     return a + b;
}

console.log(add(10, 20));  // 30
console.log(add("10", 20)); // "1020"

// javascript doesn't warn us that we might be passing an unexpectedd type. 

function add1(a: number, b: number): number {
    return a + b;
}

console.log(add(10, 20));
console.log(add("10", 20));


// why do we need this ? 
// to catch type-realted mistake before running our application

// reasons
// reason1: Catch errors during development
// reason2: knwo what data you are working with 

type user = {
    name: string,
    email: string, 
    age: number,
}

const User: user = {
    name: "Peeyush", 
    email: "peeyush22@gmail.com",
    age: 10
};

console.log(User);


// ok let start Type Annotations vs Type Inference
// ok what is the meaning of type annotation is that ki hum typescript ko clearly batata h ki variable 
// type kya hoga

// for example

let age: number =  21;
let name: string = "Peeyush";

// kab question ye h bina es ke bhi tho kaam chal sakta thaa na tho es ka kya kaam h
// es ka kaam ye h ki jab hum ko function parameters, Api data structure and important varibale create karna ho

// we create an Order managemnt example

type order = {
    orderId: number, // ye hoga annotation 
    customerName: string, 
    amount: number, 
    isPaid: boolean
}

const Order: order = {
    orderId: 1, 
    customerName: "Peeyush", 
    amount: 1000, 
    isPaid: true,
}

// ab tho hum manually datatype assigned kar rahe h but typescript me ye bhi hota h ki typeScript automatically identifies teh data type of a variable 
// based on the value assignment to it. 
// for example 
let discount = 100;
let finalAmount = Order.amount - discount;

// jo rember rakhana h app ko
// type annotation = when you tell TypeScript the type
// type Inference  = TypeScript figures out the type itself.

// ok now we are moving to over the next topic array and tuples 

// how to create an array
let prices: number[] = [100, 200, 300];

prices.push(400);
prices.push( "500"); // that is an Error

// array of object
 
type Product = { 
    id: number;
    name: string;
    price: number;
};

const products: Product[] = [

]

// tuples is an array where each position has a predefined type.

// now we have to create tasks 
// task A: array

type product = {
    id: number, 
    name: string, 
    price: number,
}

const Products: product[] = [
    {
        id: 1,
        name: "Peeyush", 
        price: 1000
    }, 
    
]


// ab tuple vala tasks 

// any means TypeScript to stop checking the type of a variable. 
let value: any = 10;
value = "peeyush";
value = true;

// next hamare pass h unknown
// e me ye hota h jab hum ko nahi pata h ki variable ka type kya h

let value: unknown = 100;
value = "Peeyush";
value = true;

// and next pata h hamre pass void jo ki hum starting use karte he aa rahe h

// imagine users can pay using different payment methods

type PaymentMethod = "UPI" | "CARD" | "CASH";
let payment: paymentMethod = 

// union ka kaam ye bhi ho sakata h ki hum ne admin create kiye or Customer bhi and fir hum ye bol rahe h ki user customer and admin dono ho sakata h 



// Order managemnet system


// type v/s interface

// Optional properties -> es ka matlab hota h ki hum ko agar koi property optional me

// ok now we have create a project

type Product = {
    readonly id: number, 
    name: string, 
    price: number, 
    description?: string, 
    discount: number
}

// nxt that ki hum ko javascript me nested object create karna thaa ok 


// what is literal types casting is that ki hum us ko kais value se restricted kar rahe h

let status: "success" = "success";
status = 'failed';
type Staus = "success" | "failed" | "pending";

// what is the meaing generics -> allow us to create reusable function, classes, and interfaces 

function getValue<T>(value: T): T {
    return value;
}
// their we are creating a generic function

// now we are calling a generic function

let num = getValue<number>(100);
let name = getValue<string>("Vaishvani");
let isActive = getValue<boolean>(true);

// what is the real backend exmaple: API Response

type api<T> = {
    success: boolean;
    message: string;
};

type User = {
    id: number;
    name: string;
};

type Product = {
    id: number;
    name: string;
    price: number;
}

// ek multiple generics bhi hota h 

// Practice Assignment

// Create a generic function

function returnValue<T>(value: T): T{
    return value;
}

let num = returnValue<number>(100);
let names = returnValue<string>("Peeyush");
let check = returnValue<boolean>(true);

// Task 2: create a generic array function 
// i does not know how to do it


// tasks 3: Create a generi API response
type api<T> = {
    success: boolean;
    data: T;
    message: string;
};

type User = {
    id: number;
    name: string;
};

type Product = {
    id: number;
    name: string;
    price: number;
}

const UserReponse: Api<User> = {
    success: true.

}

// what is the difference between type and interface
// -> Dono object ka structure define kar sakte hain. 

// differance one is
// -> if we use interface and we create 


// topic 25: keyof and typeof
// keyof -> extracts all the property names (keys) of an o
// and type of ka tho app tho bata he hoga

type Check<T> = T extends string ? "string" : "Not String";

// mapped Type Syntax

// -> in simple worss, instead of manually writting the same 


// -> samajh nhi aa raha h bad me kar lunga

// next topic Literal Types and ye tho same javascript jaisa he h 

// partial -> ye sab ko optinal kar deta h.
type User = {
    id: number;
    name: string;
    email: string;
};

type UpdateUser = Partial<User>;