/*function functionname(){
    //statement
}*/

//non-parameterised function
function sampleTest(){
    console.log("hello world")
}

sampleTest()

//Parameterised function
function sampleTest2(a,b){
    console.log(a+b)

}
sampleTest2(2,3)

//non parameterised  return type
function testReturn(){
    let name=10
    return name
}
//console.log(testReturn())
let name1=testReturn()
console.log(name1)


function product(c,d){
    console.log(c*d)
}
product(2,name1)


//Parameterised --return-----Assignement 

function test2(e,f)
{
    return e*f
}
let value=test2(5,10)
console.log(value)
