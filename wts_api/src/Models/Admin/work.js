import mongoose from 'mongoose'
const Schema = mongoose.Schema;


const workSchema = new Schema({
    startDate: {
        type: String,
        required: true,
    },
    startTime: {
        type: String,
        required: true,
    },
    endDate: {
        type: String,
        required: true,
    },
    endTime: {
        type: String,
        required: true,
    },
    tasks: {
        type: String,
        required: true,
    },
    remark: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 250,
    },
    document: {
        type: String,
        required: false,
    },
    repeat: {
        type: String,
        required: true,
    },
    alertMedium: {
        type: String,
        required: true,
    },
    workPriority: {
        type: String,
        required: true,
    },
    createdAt: { type: Date, default: Date.now },
    status:{
        type:String,
        required: true,
    },
    userId:{
        type:String,
        required: true,
    }
});

export default mongoose.model("Work", workSchema);
