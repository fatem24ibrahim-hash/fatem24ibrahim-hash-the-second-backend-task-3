const request = require("request")


const geocode = (address , callback) => {
    const api1 =""
    const api2 =""
const geocodeUrl = api1 + address + api2

request({url : geocodeUrl ,json :true}, (error,response)=>{
    if(error){
        callback("unable to connect geocode service" , undefined)
    }else if(response.body.message){
        callback(response.body.message , undefined)
    }else if(response.body.features.length == 0){
        callback("Unable to find location" , undefined)
    }else{
        callback(undefined , {
            longtitude : response.body.features[0].center[0],
            lattitude : response.body.features[0].center[1]
        })
    }
})

}


module.exports = geocode