// const student ={
//     fullname: "tusta saha",
//     marks: 90,
//     printmarks:  ()=> {
//          console.log("marks= ",this.marks)
//     }//this = student
// }
// console.log(student.printmarks());
const employee = {
    calctax1 : function () {
        console.log("tax rate is 10%");
    },
};
const karan={
    salary : 900000,
}



karan.__proto__ = employee;