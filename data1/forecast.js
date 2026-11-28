const request = require("request")
 const forecast = (longtitude , latitude, callback)=>{
    const url = "https://api.weatherapi.com/v1/current.json?key=6adc6ca4f2a64d408ba200340262710&q=egypt"+ latitude + "," + longtitude
    request({url, json:true},(error,response)=>{
        if(error){
            callback ("error has occured" , undefined)
        }
        else if (response.body.error){
            callback(response.body.error.message , undefined)
        }
        else{
            callback(undefined , response.body.location.name , response.body.current.condition.text)
        }
    })

}