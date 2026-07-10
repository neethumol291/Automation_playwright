//fun without parmeter
function add():void{
    let a=10
    let b=20
    let sum=a+b
    console.log(sum)
}
add()

//with parameters
function data2(name:string):void{
    console.log(name)
}
data2("neethu")

//addition==with return type
function addition(a:number,b:number):number{
     
    let sum=a+b
    return sum
}
console.log(addition(20,30))