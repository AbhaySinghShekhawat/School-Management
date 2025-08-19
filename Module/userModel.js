let mongoose = require('mongoose');
let Schema = mongoose.Schema;
let userSchema = new Schema({
    username:{
        type:String,
        required:true,
    },
    address:{
        type:String,
    },
    latitude:{
        type:Number,
    },  
    longitude:{
        type:Number,
    },
})

let User = mongoose.model('User',userSchema);
module.exports = User;
