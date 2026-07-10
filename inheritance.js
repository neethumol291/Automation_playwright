class Animal{
    constructor(name){
        this.name=name
    }
    sound(){
        console.log(this.name + "  is barking")
    }
}
class Dog extends Animal {
    constructor(name,breed){
        super(name)     //to invoke parent class constructor
        this.breed=breed
    }
    breedType(){
        console.log(this.name)
        console.log(this.breed)
    }
}

let dog1=new Dog("Jimmy","pug")
dog1.breedType()
dog1.sound()


//assignment--add two variables -valu pass in child class 
//parent-add
//child -subtraction
