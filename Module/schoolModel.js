let mongoose = require('mongoose');
let Schema = mongoose.Schema;
let schoolSchema = new Schema({
    name:{
     type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    latitude:{
        type:Number,
        required:true
    },
    longitude:{
        type:Number,
        required:true
    }
})

let School = mongoose.model('School',schoolSchema);
module.exports = School;