const mongoose =require('mongoose');
const {Schema }=mongoose;

const Userdetail = Schema(
    {

        name:{
            type:String
        },
        token:{
            type:String
        },
        gender:{
            type:String
        },
        lastname:{
            type:String
        },
        email:{
            type:String
        },
        
    }
)

const userdetail=mongoose.model("userdetail",Userdetail);

module.exports=userdetail;