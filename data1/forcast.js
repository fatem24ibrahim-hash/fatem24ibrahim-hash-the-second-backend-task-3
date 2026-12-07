const request = require("request")

const forcast = (latitude , longtitude , callback) => {
const api ="https://api.weatherapi.com/v1/current.json?key=3d2a6fa093f843238e7123342262810&q="
const url = api + latitude + "," + longtitude;

request({url , json : true} , (error,response)=>{
    if(error){
        callback("can't access" , undefined)
    }else if(response.body.error){
        callback(response.body.error.message , undefined)
    }else{
        callback(undefined , response.body.location.name + " : " + response.body.current.condition.text +" , Temp  "+ response.body.current.temp_c)
    }
})
}


module.exports = forcast