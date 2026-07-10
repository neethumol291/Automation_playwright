class Student{
    constructor(name,id){
        this.name=name
        this.id=id
    }
    detail(){
        console.log(this.name + " " + this.id)
    }
}

const student1=new Student("neethu" ,30)
student1.detail()

const student2=new Student("nithin" ,40)
student2.detail()

//using getter method
class Person{
    age=10
    get location (){
        return "India"
    }
    constructor(firstname,lastname){
        this.firstname=firstname
        this.lastname=lastname
    }
    fullname(){
        console.log(this.firstname)
        console.log(this.lastname)
    }
}
let person1=new Person("Neethu","Ajith")
console.log(person1.location)     //calling getter function
console.log(person1.age)
