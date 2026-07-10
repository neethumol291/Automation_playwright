class parentClass{

    constructor(a,b){
        this.a=a
        this.b=b
    }
    add(){
        console.log("Addition "+ (this.a+this.b))
    }
}

class ChildClass extends parentClass{
    constructor(a,b){
        super(a,b)     
    }
    sub(){
        console.log("subtraction "+ (this.a-this.b))
    }

}

 let arith=new ChildClass(10,5)
 arith.add()
 arith.sub()

