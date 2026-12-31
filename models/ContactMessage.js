const mongoose = require('mongoose');
const schema = new mongoose.Schema({name:{type:String,required:true},email:{type:String,required:true},subject:String,message:{type:String,required:true},type:{type:String,default:'contact'},status:{type:String,default:'new'}},{timestamps:true});
module.exports = mongoose.model('ContactMessage', schema);
