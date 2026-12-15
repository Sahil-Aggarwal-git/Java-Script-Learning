// const myArr = [1,2,3,4,5,6,7,8];
// // console.log(myArr[0]);
// // const myArr2 = ["shaktiman" , "naagraj"];

// // array methods 

// myArr.push(9);
// // console.log(myArr);

// myArr.pop();
// // console.log(myArr);

// myArr.unshift(0);
// myArr.unshift(0);
// // console.log(myArr);

// myArr.shift();
// // console.log(myArr);

// // console.log(myArr.includes(9));
// // console.log(myArr.indexOf(9));

// const newArr = myArr.join();
// // console.log(myArr);
// // console.log(newArr);

// // console.log(typeof myArr);
// // console.log(typeof newArr);

// // slice , splice

// console.log("A " , myArr);

// const myArr2 = myArr.slice(1,3); // it will take the copy and get sun array and original array will be same and ending index is not included
// console.log(myArr2);

// console.log("B " , myArr);

// const myArr3 = myArr.splice(1,3); // it will take the from the original array and original array will also be changed and end index will be include 
// console.log(myArr3);

// console.log("C " , myArr);


const myArr = [0,1,2,3,4,5];

const marvel_heros = ["thor" , "Ironman" , "spiderman"];

const dc_heros = ["superman" , "flash" , "batman"];

// marvel_heros.push(dc_heros);
// console.log(marvel_heros);
// console.log(marvel_heros[3]);
// console.log(marvel_heros[3][2]);

// const all_heros = marvel_heros.concat(dc_heros);
// console.log(all_heros);

// const all_heros = [...marvel_heros, ...dc_heros]; // spread operator
// console.log(all_heros);

const another_array = [1, 2, 3, [4, 5, 6], 7,  [6, 7, [4, 5]]];

const real_another_array = another_array.flat(2);
// console.log(real_another_array);

// console.log(Array.isArray("sahil"));
// console.log(Array.from("sahil"));
// console.log(Array.from({name : "sahil"}));


let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1,score2,score3));












