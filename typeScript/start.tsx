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

// we