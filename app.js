const request = require ("request")

// const url = "https://api.weatherapi.com/v1/current.json?key=6adc6ca4f2a64d408ba200340262710&q=London"
// request({url} , (error,response)=>{
//     console.log(response.body)
//     const data1 = JSON.parse(response.body)
//     console.log(data1)
//     console.log(data1.location.name)
//     console.log(data1.current.condition.text)
// })

////////////////////////////////////////////////////////////////////////


// const url = "https://api.weatherapi.com/v1/current.json?key=6adc6ca4f2a64d408ba200340262710&q=egypt"
// request({url,json:true},(error,response)=>{
//     console.log(response.body.location.name)
//     console.log(response.body.current.condition.text)
// })


//////////////////////////////////////////////////////////////////////

const url = "https://api.weatherapi.com/v1/current.json?key=6adc6ca4f2a64d408ba200340262710&q=egypt"
request({url,json:true},(error,response)=>{
    if(error){
        console.log("error has occured")
    }else if(response.body.error){
        console.log(response.body.error.message)
    }else{
        console.log(response.body.location.name , response.body.current.condition.text)
    }
})

//////////////////////////////////////////////////////////////////////////


const geocodeURL="https://api.mapbox.com/geocoding/v5/mapbox.places/.json?access_token=pk.eyJ1IjoibWVybmF5b3Vzc2lmNTEiLCJhIjoiY213emdza2k0MHBpZjJ5cXNvMWFsMDdrayJ9.ktX4mnYiBf49lTpHAm0k5g";
request({url:geocodeURL,json:true},(error,response)=>{
    if(error){
        console.log("unable to connect geocode service")
    }
    else if(response.body.message){
        console.log(response.body.message)
    }
    else if(response.body.features == 0){
        console.log("unable to find location")
    }
    else{
        const longtitude = response.body.features[0].center[0]
        const latitude = response.body.features[0].center[1]
        console.log(longtitude , latitude)
    }
})



///////////////////////////////////////////////////////////////////////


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




//////////////////////////////////////////////////////////////////////////////////
const geocode = (address , callback)=>{
const geocodeURL="https://api.mapbox.com/geocoding/v5/mapbox.places/" +address +".json?access_token=pk.eyJ1IjoibWVybmF5b3Vzc2lmNTEiLCJhIjoiY213emdza2k0MHBpZjJ5cXNvMWFsMDdrayJ9.ktX4mnYiBf49lTpHAm0k5g";
request({url:geocodeURL,json:true},(error,response)=>{
    if(error){
       callback("unable to connect geocode service" , undefined)
    }
    else if(response.body.message){
        callback(response.body.message, undefined)
    }
    else if(response.body.features == 0){
        callback("unable to find location" , undefined)
    }
    else{
        callback(undefined , {
            longtitude : response.body.features[0].center[0],
            latitude : response.body.features[0].center[1]
        }) 
    }
})
}
///////////////////////////////////////////////////////////////
const forecast = require("./data1/forecast")
 const geocode = require("./data1/geocode")

 const country = process.argv[2]
 geocode (country  , (error,data)=>{
    console.log ("error:" , error)
    console.log ("data:" , data)

    forecast ( data.latitude , data.longtitude ,  (error , data)=> {
        console.log ("error:" , error)
        console.log ("data:" , data)

})
 })
////////////////////////////////////////////////////////////////
  