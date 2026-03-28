const mongoose =require('mongoose');
const {Schema }=mongoose;

const Indiviualdetail =Schema(
    {
        name:{
            type:String
        },
        indiviualdata:{
            type:[{
                activity:String,
                
            }]
        },
        

    }
)

const indiviualdetail=mongoose.model('indiviualdetail',Indiviualdetail);
module.exports=indiviualdetail;

