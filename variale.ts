console.log('sample Typescript')

//numer
/*let age=10
age="devi"
console.log(age)*/

let mark:number=95
console.log(mark)

//string 
let name1:string='neethu'
console.log(name1)

//oolean

let isdisplayed:boolean=true
console.log(isdisplayed)

//any can hold any type of value

let data:any=50
data="hello"
console.log(data)


let names:string[]=["neethu", "Ayka","Aylet"]
console.log(names)

let mixed:[string,number]=["neethu",10]
console.log(mixed)

//null
let x:null=null
console.log(x)

//unknown
let y:unknown="playwright"
if(typeof y==="string"){
    console.log(y.toUpperCase())
}