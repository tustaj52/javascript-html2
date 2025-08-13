// const student={
//      fullname: "tusta saha",
//      age:20,
//      cgpa:8.0,
//      ispass: true,
// };

// student["age"]=student["age"]+1;
// student["fullname"]= "samar kundu";
// console.log(student.age);
// const product ={
//     title: "ball pen",
//     rating : 4,
//     offer: 5,
//     price: 270,

// };

// console.log(product.title);
//   let a= 2;
// let b = 4;
// let c = a+b;

//  console.log("a++",a++);
// console.log("++a",++a);
// let a = 5;//number 
// let b = "5";// string

// console.log("a === b", a===b);
// let mode = "dark";
// let color ;

// if (mode == "dark"){
//     color = black;
// }
// let age = 25;
// if  ( age >=18 ){
//     console.log("vote");
// }else{
//     console.log("not vote");
// }
// let mode = silver;
// let color ;
// if (mode === dark){
//     color = "black";
// }else if (mode === blue ){
//     color = "blue";
// }else if (mode === pink ){
//     color = "pink";
// }else{
//     color = "white";
// }

// console.log(color);
// age = 25;
//  age >=18? console.log("adult") : console.log("not adult");
// alert("hell0");
// prompt("hello!");
// let score = 75;
// let grade;

// if (score >= 90 && score <= 100) {
// grade = "A";}
// else if (score >= 70 && score<=
// 89) {
// grade="B";
// }
// else if (score >= 60 && score <= 69) {
// grade = "C";
// }
// else if (score >= 50 && score <= 59){
// grade = "D";
// }
// else if (score >= 0 && score <= 49) {
// grade= "F";
// }
// console.log("according to your scores, your grade was : ", grade);
// for (let i=1;i<=5;i++){
//     console.log("tusta saha");
// }
// ;let sum=0;
// for (let i =1;i<=5;i++){
//     sum=sum+i;
// }
// console.log("sum= ",sum)
// print 1 to 5
// for (let i = 1; i<=5 ; i++){
//     console.log("i = ", i);
// }

// console.log(i);
//print 1 to 5
//  for (let i =1; i>=0; i++){
//      console.log("i= ", i);
//  }
// let i = 1;
// while(i<=10){
//     console.log("tusta saha");
// }
//   let marks=[20 ,30,40];
//   console.log(marks);
// // console.log(marks.length);
//  let marks=[20,30,33,66,300];
// for(let idx = 0 ; idx<marks.length ;idx++) {
//    console.log(marks[idx]);
// }
//  let cities=["delhi","kolkata","pune","chennai","mumbai"];
//  for(let city of cities){
//      console.log(city.toUppercase());
//  }
//calculating avg value of marks
// let marks=[285,97,44,37,76,68];
// let sum =0;
// for (let val of marks ){
//     sum+=val;
// }
// let avg= sum / marks.length;
// console.log(`avg marks of class = ${avg}`);
//   let items=[250,645,300,900,50]

//   let i=0;
//   for (let val of items){
//      console.log(`value at index ${i}=${val}`);
//       let offer= val/10;
//       val=val-offer;
//       console.log(`value after offer=${val}`);
//      i++;
//   }
// for (let i=0 ;i<=items.length;i++) {
//     let offers= items[i]/10;
//     items -=offers;
// }
// console.log(items);
// let arr= [1,2,3,4,5,6];
// // arr.splice(2,2,101,102);
// arr.splice(2,0,101);
// without input
// function myFunction(){
//     console.log("we love malda!");
//     console.log("tusta saha ");
//     console.log("malda");
// }

// myFunction();
// using input
//  function myFunction(msg,n){
//      //parameter--> input
//      console.log(msg,n);
//  }
// myFunction("i love u",100);
// //argument
//function --> sum of num
//  function sum(x,y){
//      console.log(x+y);
//  }
// for returning
// function sum(x,y){
    //local variable
//     s = x+y;
//     return s;
// }
 
// let val=sum(3,4);
// console.log(val);
//  const arrowsum = (a,b) => {
//      return a+b;
//  }

//  function mul(x,y){
//      return x*y;
//  }


//  const arrowmul = (a,b)=>{
//     console.log(a*b);
// }
// count of vowels
// function countvowels(str){
//     let count = 0;
//     for(const char of str){
//     if (
//         char === "a"||
//         char === "e"||
//         char === "i"||
//         char === "o"||
//         char === "u"
//     ){
//         count++;
//     }
// }
//     return count;
// }
// const countvowels = (str) =>{
//      let count = 0;
//          for(const char of str){
//           if (
//               char === "a"||
//               char === "e"||
//               char === "i"||
//               char === "o"||
//               char === "u"
//           ){
//               count++;
//           }
        
//  }
//   return count;
// } 
let arr=["malda","siliguri","raiganj","kolkata","delhi"];
// //  arr.forEach(function printval(val){
// //     console.log(val);
// //  })
   arr.forEach((val,idx,arr)=>{
     console.log(val.toUpperCase(),idx,arr);
  });
// // let nums=[10,33,77]
// nums.forEach((val) =>{  
//     console.log(val*val);
// });
//  let nums=[33,35,77];
// nums.forEach((num)=>{
//     val=num*num;
//     console.log(val);
// })
// let newarr=nums.map((val)=>{
//     return val*val;
// })
// let nums=[1,2,3,4,5,6];
// let evenarr=nums.filter((num)=>{
//     return num%2 ===0;
// })
//  let arr=[4,88,66,97,101]
//  const output=arr.reduce((prev,curr)=>{
//      return prev > curr? prev : curr
//  })
// let marks=[96,42,45,55];
// const toppers=marks.filter((val)=>{
//     return val>90;
// })
// console.log(toppers);
// let n=prompt("enteranumbr: ");

// let arr=[];
// for(let i=1;i<=n;i++){
//     arr[i-1]=i;//1(0),2(1),3(2)
// }
// console.log(arr);
//DOM
