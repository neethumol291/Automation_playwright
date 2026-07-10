let num=[1,2,3,4]        //Arrays in literal form
console.log(num)

//using array constructor
 let num1=Array(1,2,3,3)
 console.log(num1)

 //new keyword using constructor --new keyword means its a memory allocation
 let num2=new Array(3,4,5,6)
 console.log(num2)

 let num3=Array(3)
 num3[0]=2
 num3[1]=2
 num3[2]=2
 num3[3]=2  //it can be done dynamic allocation will happen 

 console.log(num3)

 num3.push(10)
console.log(num3)

//to store string values
let flowers=["lilly","rose","jasmine"]
console.log(flowers)

//filter function
let numbers=[20,30,40,50,60]
let filtered=numbers.filter(n=>n>50)
console.log(filtered)

//ascending order
numbers.sort((a,b)=> a-b)
console.log(numbers)

//decending order
//ascending order
numbers.sort((a,b)=> b-a)
console.log(numbers)

//string ascending order
flowers.sort()
console.log(flowers)
flowers.reverse()
console.log(flowers)