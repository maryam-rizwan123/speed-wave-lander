// let score = prompt("Enter a score");
// if (score >= 80) {
//   console.log("Grade is A");
// } else if (score >= 70 && score <= 89) {
//   console.log("Grade is B");
// } else if (score >= 60 && score <= 69) {
//   console.log("Grade is C");
// } else if (score >= 50 && score <= 59) {
//   console.log("Grade is D");
// } else if (score >= 0 && score <= 49) {
//   console.log("Grade is F");
// } else {
//   console.log("plz enter number 0 - 100 only");
// }



//print even number from 0 to 100
// let i=0;
// for(let i=0; i<=100; i++)
// {
//     if(i%2==0)
//     console.log("value of i is", i);
// }



//guess number form user
// let number = 66;
// let guess = prompt("gues any number");
// while (guess != number) {
//   guess = prompt("wrong guess plz enter the number again");
// }
// console.log("Congratulation u enter the right number");


//template literals
// let str={
//     fname: 'maryam',
//     age: 23,
//     cgpa:3.6
// };
// console.log(`My name is ${str.fname} and age is ${str.age} and cgpa is ${str.cgpa}`);




//escape characer length
// let m="maryam\nchaudhary";
// console.log(m.length);



//concatenation of string
// let str = 'maryam';
// let str2 = 'Rizwan';
// let newstr = str.concat(str2);
// console.log(newstr);




//replace the string
// let str = 'maryam Rizwan';
// console.log(str);
// console.log(str.replace("Rizwan", "Chaudhary"));


//slice the string
// let str = 'MaryamRizwan';
// console.log(str.slice(6, 11));


//generate email from name
// let name = prompt("Enter your name");
// console.log("Generated email is:");
// console.log(`@${name}${name.length}`);



//array
// let arr = [1 , 23 , 44, 124, 45];
// console.log(arr);
// console.log(arr.length);


//array with loop
// let arr = [1 , 23 , 44, 124, 45];
// for(let i=0; i<arr.length; i++)
// {
//     console.log("value of array at", i, "index is", arr[i]);
// }



//chnage array value at some indx
// let arr = [1 , 23 , 44, 124, 45];
// arr[0]=20000;
// console.log(arr);  



//sum and average of array
// let arr = [85 , 97 , 44, 37, 76, 60];
// let sum=0;
// for(let i=0; i<arr.length; i++)
// {
    
//     sum+=arr[i];
// }
// let average = sum / arr.length;
// console.log("Sum:", sum);
// console.log("Average:", average);



// let items =[250,645,300,900,50];
// for(let val of items){
//     offer = val/10;
//     val = val-offer;
//     console.log("final price is:", val);
// }



//push in array
// let arr=["pizza", "burger", "pasta", "fries"];
// console.log(arr);
// let newarr=arr.push("soda", "garlic bread");
// console.log("original:",arr);
// console.log(newarr);


//pop in array
// let arr=["pizza", "burger", "pasta", "fries", "soda", "garlic bread", "plates"];
// console.log("original arrray is;", arr);
// let poparr=arr.pop();
// console.log(arr);
// console.log("popped item is:", poparr);


//array to string
// let arr=["pizza", "burger", "pasta", "fries"];
// console.log(arr);
// console.log(arr.toString());



// let arr=[1, 3, 3, 2, 6, 4];
// console.log(arr);
// console.log(arr.toString());



//splice in array
// let arr=[1, 2, 3, 4, 5, 6, 7]
// arr.splice(2, 2, 99 ,0, 66);
// console.log(arr);



// let arr=[1, 2, 3, 4, 5, 6, 7]
// arr.splice(2, 0, 101);
// console.log(arr);




//remove first comany name from array
// let arr=["Bloomerg", "Microsoft","Uber", "Google", "IBM", "Netflix"];
// arr.shift();
// console.log(arr);


//remove uber and add ola in its place
// let arr=["Bloomerg", "Microsoft","Uber", "Google", "IBM", "Netflix"];
// arr.splice(2, 1, "ola")
// console.log(arr);



//add amazon in array
let arr=["Bloomerg", "Microsoft","Uber", "Google", "IBM", "Netflix"];
arr.push("Amazon");
console.log(arr);