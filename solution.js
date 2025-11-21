import { employees } from "./dataset.js"




// ex1
// function getFirstEmployeeFirstName(obj){

//   console.log(obj[0].firstName) 

// }
// getFirstEmployeeFirstName(employees);


// ex2

// function getLastEmployeeLastName(obj){
//     // let len = obj.length
//     console.log(obj[obj.length - 1].lastName)
// }
// getLastEmployeeLastName(employees);


// ex3

// function getEmployeeDepartmentById(obj,id){

//     obj.forEach(empl => {
//         if (empl.id === id) {
//                 console.log(empl.department)
//         }
//     });
// }
// getEmployeeDepartmentById(employees,5);


// ex4 

// function countEmployees(obj){

//     console.log(obj.length)
// }

// countEmployees(employees)


// ex5

// function hasInactiveEmployees(obj){
//     let check = false;
//     obj.forEach(element => {
//             if (!element.isActive) {
//                 check = true;
//                 return;
//             }
//         });
//         console.log(check);
// }

// hasInactiveEmployees(employees)


// ex6

// function calculateAverageAge(obj){

//     let total = 0;
//     let counter = 0;


//     obj.forEach(element => {
//         counter++;
//         total += element.age
//     });

//     console.log(total/counter)

// }

// calculateAverageAge(employees)



// ex7 

// function getHighestPaidEmployee(obj){

//     let max_sal = obj[0];


//     for (let index = 1; index < obj.length; index++) {

//         if (obj[index].salary > max_sal.salary) {

//             max_sal = obj[index];
//         }

//     }
//     console.log(max_sal)


// }

// getHighestPaidEmployee(employees)




// ex8

// function countEmployeesInDepartment(obj){


//     let counter=0;

//   obj.forEach(element => {

//     if (element.department === "Développement") {

//         counter++;
//     }
// });
// console.log(counter)


// }

// countEmployeesInDepartment(employees)



// ex9 (not solve yet)

// function getUniqueDepartments(obj) {

//     let depa = []

    

//     for (let index = 0; index < obj.length; index++) {



//         let checker = 0

//         for (let j = 0; j < depa.length; j++) {
//             if (depa[j] !== obj[index].department) {

//                 checker = 1;


//             }

//         }

//         if (checker) {
//             depa.push(obj[index].department)
//         }

//     }

//     console.log(depa)
// }

// getUniqueDepartments(employees)

