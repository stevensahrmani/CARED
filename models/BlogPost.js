const mongoose = require('mongoose');
const blogPostSchema = new mongoose.Schema({
  title: {type:String, required:true, trim:true, maxlength:180},
  slug: {type:String, required:true, unique:true, lowercase:true, trim:true},
  excerpt: {type:String, required:true, maxlength:500},
  body: {type:String, required:true},
  category: {type:String, default:'News'},
  image: {type:String, default:'/assets/field-school-outreach.jpg'},
  author: {type:String, default:'CARED Communications'},
  published: {type:Boolean, default:false},
  publishedAt: {type:Date, default:null}
}, {timestamps:true});
module.exports = mongoose.model('BlogPost', blogPostSchema);
