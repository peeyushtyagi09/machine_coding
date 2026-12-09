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