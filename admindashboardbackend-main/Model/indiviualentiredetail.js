const mongoose = require('mongoose');
const { Schema } = mongoose;

const Indiviualentiredetail = Schema(
    {
        name: {
            type: String
        },
        indiviualdata: {
            type: [{
                date: {
                    type: String
                },
                activity:[{activity: String,
                timing: Number}]
            }]
        }

    }
)

const indiviualentiredetail = mongoose.model('indiviualentiredetail', Indiviualentiredetail);
module.exports = indiviualentiredetail;

