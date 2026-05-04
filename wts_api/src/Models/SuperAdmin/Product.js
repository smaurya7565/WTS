import mongoose from 'mongoose'

const Schema = mongoose.Schema;

const productSchema = new Schema({
    id: {
        type: Number,
        required: true,
        index: true,
        unique: true,
        maxlength: 100,
    },
    name: {
        type: String,
        index: true,
        unique: true,
        required: true,
        maxlength: 100,
    },
})


export default mongoose.model('Product', productSchema)