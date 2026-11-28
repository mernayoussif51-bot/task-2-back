const request = require("request")
const geocode = (address , callback)=>{
const geocodeURL="https://api.mapbox.com/geocoding/v5/mapbox.places/" +encodeURIComponent(address) +".json?access_token=pk.eyJ1IjoibWVybmF5b3Vzc2lmNTEiLCJhIjoiY213emdza2k0MHBpZjJ5cXNvMWFsMDdrayJ9.ktX4mnYiBf49lTpHAm0k5g";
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