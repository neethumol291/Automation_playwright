//Api Request   1.Get-to get data /to retrieve data   
//2.Post --to creat new data
//3.put --entire data update cheyyan
//4.patch --partially update cheyyan
//5.delete - data remove cheyyan

//Api testing is inbuilt in playwright
//Respons codes   200 ok --request successfull
//201--new data successfully created
//400 bad req ---incorrect input /validation failure and wrong input
//401 unauthorised --User not logged in/invalid token
//403 forbidden - User logged in but no permission
//404 Not found  --data available alla or Requested resource does not exist
//500 internal error --server unreachable ,Problem in server/backend errior
//502 Bad gateway --Got invalid response from another server

import {test,expect} from '@playwright/test'
import { request } from 'node:http'
test("Get request-get users",async({request})=>{  //fixture=request because API testing
 const response=await request.get("https://jsonplaceholder.typicode.com/users") //for getting data from an API
 expect(response.ok()).toBeTruthy()//get data values stored in the response variable-for checking the response is TRue=for that we used Truthy
 const body=await response.json()//if it is successful the code should be 200.-converting the API response code to json format to Body
 expect(body.length).toBeGreaterThan(0)// greater than 0, it should show some value
})

test("POSt  request-get data ",async({request})=>{
     const response=await request.post("https://jsonplaceholder.typicode.com/users", {
        data:{
            name: 'Neethu',
            email:'neethu@gmail.com'
        }
        })
        expect(response.status()).toBe(201)
})

test("Patch -partially adding ",async({request})=>{
    const response=await request.patch("https://jsonplaceholder.typicode.com/users/1", {
        data:{ 
            email:'neethu@gmail.com'
        }
        })
        expect(response.status()).toBe(200)
        const responseBody =await response.json()
        expect(responseBody.email).toBe('neethu@gmail.com')

})
test("PUT -fully updation ",async({request})=>{
    const response=await request.put("https://jsonplaceholder.typicode.com/users/10",{
        data:{ 
            name:'neethu',
            email:'neethu@gmail.com'
        }
    })
    expect(response.status()).toBe(200)
    const responseBody =await response.json()
    expect(responseBody.email).toBe('neethu@gmail.com')
})

test.only("DElETE in API testing ",async({request})=>{
    const response=await request.delete("https://jsonplaceholder.typicode.com/users/10",{
        
    })
    expect(response.status()).toBe(200)
    
})
