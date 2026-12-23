const mongoose = require('mongoose');
const equipmntSchema =new mongoose.Schema({
    
        name:{
            type:String,
            required:true
        },
        type:{
            type:String,
            required:true
        },
        status:{
            type:String,
            enum:['Available','In use','Maintenance']
        }


    
});
const Equipment = mongoose.model('Equipment',equipmntSchema);
module.exports = Equipment;