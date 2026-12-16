const mySym = Symbol("key1")

const jsUser ={
    name : "sahil",
    "full name" : "Sahil Aggarwal",
    age : 20,
    city : "delhi",
    LoogedIn : false,
    lastLogin : ["Monday" , "saturday"],
    [mySym] : "myKey01"
}

jsUser.greeting = function(){
    console.log("hey good afternoon");
    
}

jsUser.greetingTwo = function(){
    console.log(`hey good afternoon ${this.name}`);
    
}

// console.log(jsUser.name);
// console.log(jsUser["name"]);
// console.log(jsUser[mySym]);
// console.log(typeof jsUser[mySym]);

// console.log(jsUser.greeting());
// jsUser.greeting()

// console.log(jsUser.greetingTwo());

// console.log(jsUser["full name"]);



