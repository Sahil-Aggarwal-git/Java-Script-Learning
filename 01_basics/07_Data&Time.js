const myDate = new Date();
console.log(myDate); //  it returns the time in the format of iso (YYYY-MM-DDTHH:mm:ssZ)
console.log(myDate.toDateString()); // it also return the date with day also but not time like "Wed Dec 09 2026"

console.log(myDate.toISOString()); // it returns the time in the format of iso (YYYY-MM-DDTHH:mm:ssZ)

console.log(myDate.toJSON()); //  it returns the time in the format of iso (YYYY-MM-DDTHH:mm:ssZ)

console.log(myDate.toLocaleDateString()); // it return date in the format of this like (mm/dd/yyyy) "12/9/2026" and no time ,not day 

console.log(myDate.toLocaleString()); // it return date in the format of this like (mm/dd/yyyy) "12/9/2026, 3:38:59 PM" with time ,not day 

console.log(myDate.toTimeString()); // it only return the time like this " 15:43:46 GMT+0000 (Coordinated Universal Time) "

console.log(myDate.toLocaleTimeString()); // it only return the time like this "3:46:59 PM" with no date and no day only just time with PM/AM

const date =  Date.now(); // it will give you exact time in mili seconds

// date.toLocaleString('default' ,{
//     weekday: "long",
// })

// console.log(date);


// console.log(Math.floor(myDate.getTime()/1000));
// console.log(date);
// console.log(myDate.getTime());



