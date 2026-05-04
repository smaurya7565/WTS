    import mongoose from 'mongoose'
    const Schema = mongoose.Schema;


    const taskSchema = new Schema({
        name: {
            type: String,
            required: true,
            minlength: 1,
            maxlength: 25,
        },
        value: {
            type: Number,
            required: true,
            unique:true
        },
        status:{
            type: Boolean,
            required: true,
        }
    });

    export default mongoose.model("Task", taskSchema);
