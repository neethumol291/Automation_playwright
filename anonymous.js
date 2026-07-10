//its a function with out a name is calle anonymous function and execute only a single step
//denoted by =>
    const message=() => {
        console.log("hello")
    }
    message()

    const variable=(d,e) =>{
        console.log(d+e)

    }
    variable(2,3)

    //retuern type anonymous functio assignment
    const num=(d,e) =>{
        return (d+e)

    }
    const a=num(3,3)
    console.log(a)


    const numbers=(a,b) =>a+b
    console.log(numbers(7,7))
