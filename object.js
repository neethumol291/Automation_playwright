//creating a strructure that stores data as akey value pair ket:value
const student={
    name:"Neethu",
    rollno:41,
    details:()=>{   
        console.log("hello")               //anonymous functions

    }
}

console.log(student.name)
console.log(student.rollno)
student.details()

//short hand method for arrow function
const employee={
    id:5,
    detail(){
        console.log(this.id) 
    }
}
employee.detail()

//add and delete a pprty

employee.gender="Female"
console.log(employee.gender)
delete employee.gender
console.log(employee.gender)