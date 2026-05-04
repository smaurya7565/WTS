import mongoose from 'mongoose'

const Schema = mongoose.Schema;

const citySchema = new Schema({
    stateID: {
        type: String,
        required: true,
        maxlength: 100,
    },
    cityID: {
        type: String,
        required: true,
        index: true,
        unique: true,
        maxlength: 100,
    },
    name: {
        type: String,
        required: true,
        maxlength: 100,
    },
})


export default mongoose.model('City', citySchema)