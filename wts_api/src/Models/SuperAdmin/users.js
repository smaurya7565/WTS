

// const mongoose = require('mongoose');
import mongoose from "mongoose";
const Schema = mongoose.Schema;


const userSchema = new Schema({
    usertype: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 25,
    },
    firstname: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 25,
    },
    lastname: {
        type: String,
        required: false,
        minlength: 1,
        maxlength: 25,
    },
    dob: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 25,
    },
    emailid: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 100,
    },
    mobile: {
        type: Number,
        required: true,
        minlength: 1,
        maxlength: 25,
    },
    fathername: {
        type: String,
        required: false,
        minlength: 1,
        maxlength: 25,
    },
    address: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 25,
    },
    city: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 25,
    },
    state: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 25,
    },
    country: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 25,
    },
    zipcode: {
        type: Number,
        required: true,
        minlength: 6,
        maxlength: 6,
    },
    imageurl: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 100,
    },
    password: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 100,
    },
});

export default mongoose.model("User", userSchema);
