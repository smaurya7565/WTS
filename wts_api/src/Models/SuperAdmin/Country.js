import mongoose from 'mongoose'

const Schema = mongoose.Schema;

const countrySchema = new Schema({
    countryID: {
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
    abbreviation: {
        type: String,
        required: true,
        maxlength: 100,
    },
})


export default mongoose.model('Country', countrySchema)