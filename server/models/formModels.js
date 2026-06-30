const mongoose = require('mongoose');

const formSchema = new mongoose.Schema({
    name:{
        required:true,
        type:String
    },
    number:{
        required:true,
        type:Number
    },
    discription:{
        required:true,
        type:String,
        placeholder:"Enter your discription"
    },
    date:{
        type:Date,
        required:true
    }
    

})

module.exports = mongoose.model("Form", formSchema);