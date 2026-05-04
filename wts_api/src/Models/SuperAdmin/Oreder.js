import mongoose from 'mongoose'

const Schema = mongoose.Schema;

const orderSchema = new Schema({
    name: {
        type: String,
        required: true,
        maxlength: 100,
    },
    mobile: {
        type: Number,
        maxlength: 100,
    },
    product: {
        type: Number,
        required: true,
        maxlength: 10,
    },
    quantity: {
        type: Number,
        required: true,
        maxlength: 100,
    },
    price: {
        type: Number,
        required: true,
        maxlength: 100,
    },
    city: {
        type: Number,
        required: true,
        maxlength: 10,
    },
    state: {
        type: Number,
        required: true,
        maxlength: 10,
    },
    country: {
        type: Number,
        required: true,
        maxlength: 10,
    },
    pincode: {
        type: Number,
        required: true,
        maxlength: 6,
        minlength:6,
    },

})

export default mongoose.model("Oreder", orderSchema);