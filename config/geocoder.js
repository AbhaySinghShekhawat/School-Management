const NodeGeocoder = require("node-geocoder")

let options ={
    provider: 'openstreetmap',

    
}

let geocoder = NodeGeocoder(options)

module.exports=geocoder;