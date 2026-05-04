import Task from '../Models/Admin/tasks.js'
import Repeat from '../Models/Admin/repeat.js'
import Priority from '../Models/Admin/priority.js'
import MessageType from '../Models/Admin/messageType.js'
import Work from '../Models/Admin/work.js'
import User from '../Models/SuperAdmin/users.js'
import moment from 'moment'
import schedule from 'node-schedule'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
dotenv.config();
import fs from 'fs'
import path from 'path'
import mongoose from 'mongoose'
import twilio from 'twilio'

const sendByEmailId = process.env.emailID
const EmailKey = process.env.passKey
const toSendEmail = process.env.toSendEmail




const createWork = async (req, res) => {
    try {
        const { startDate, startTime, endDate, endTime, tasks, remark, document, repeat, alertMedium, workPriority, userId } = req.body;

        // Database queries
        const task = await Task.findOne({ value: tasks }, { _id: 0, name: 1 });
        const WorkPriority = await Priority.findOne({ value: Number(workPriority) }, { _id: 0, name: 1 });
        const RepeatName = await Repeat.findOne({ value: Number(repeat) }, { _id: 0, name: 1 });
        const alertMessageType = await MessageType.findOne({ value: Number(alertMedium) }, { _id: 0, name: 1 });
        const userInfo = await User.findOne({ _id: userId });
        const thisEmaildId = userInfo?.emailid

        // Create a new Work document
        const newWork = new Work({
            startDate: startDate,
            startTime: startTime,
            endDate: endDate,
            endTime: endTime,
            tasks: task.name,
            remark: remark,
            document: document,
            repeat: RepeatName.name,
            alertMedium: alertMessageType.name,
            workPriority: WorkPriority.name,
            status: "created",
            userId: userId
        });

        // Save the new Work document to the database
        const savedWork = await newWork.save();

        // IF ALERTTYPE EMAIL ID 
        if (alertMessageType.name == 'Email') {
            const __dirname = path.resolve();
            const templatePath = path.join(__dirname, 'src/Config', 'email-template.html');
            let emailTemplate;
            try {
                emailTemplate = fs.readFileSync(templatePath, 'utf8');
                // Define dynamic data
                const data = {
                    name: "Sanjeev",
                    subject: task.name,
                    text: remark
                };

                // Replace placeholders with dynamic data
                for (const key in data) {
                    const placeholder = `{{${key}}}`;
                    emailTemplate = emailTemplate.replace(new RegExp(placeholder, 'g'), data[key]);
                }

            } catch (error) {
                console.error('Error reading the template file:', error);
            }
            // Parse the startDate and startTime into a JavaScript Date object
            const scheduledDate = new Date(`${startDate}T${startTime}`);
            const dateObj = new Date(scheduledDate);
            dateObj.setHours(dateObj.getHours() + 0);
            // dateObj.setMinutes(dateObj.getMinutes() + 50);
            const updatedDateTime = dateObj.toISOString();
            var date = new Date(Date.now() + 10 * 1 * 1000);
            // console.log(date)
            // console.log(updatedDateTime)
            // Schedule the email to be sent at the specified time
            schedule.scheduleJob(updatedDateTime, async () => {
                try {
                    // Email sending code
                    const transporter = nodemailer.createTransport({
                        service: 'Gmail', // Use the email service you prefer
                        auth: {
                            user: sendByEmailId,
                            pass: EmailKey,
                        },
                    });

                    const mailOptions = {
                        from: sendByEmailId,
                        to: thisEmaildId,
                        subject: `Regarding ${task.name}`,
                        html: emailTemplate,
                    };

                    const info = await transporter.sendMail(mailOptions);
                    console.log('Email sent:', info.response);
                } catch (emailError) {
                    console.error('Error sending email:', emailError);
                    // Handle email sending error if needed
                }
            });
        }
        if (alertMessageType.name == 'Massege') {
            const accountSid = process.env.AcountSId;
            const authToken = process.env.AuthToken;
            const client = twilio(accountSid, authToken);

            const toPhoneNumber = process.env.toPhoneNumber; // Recipient's phone number
            client.messages.create({
                body: `Reminder: ${task.name} - ${remark}`,
                from: process.env.twilioPhoneNumber || '+13204349571',
                to: toPhoneNumber,
            })
                .then((message) => {
                    console.log('Message sent:', message.sid);
                })
                .catch((error) => {
                    console.error('Error sending message:', error);
                });

        }

        // Respond to the HTTP request immediately
        res.status(201).json({
            message: 'Work created successfully',
            status: "Success",
            newWorkId: savedWork._id
        });
    } catch (err) {
        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(error => error.message);
            res.status(400).json({ message: 'Validation error', errors });
        } else if (err.name === 'MongoError' && err.code === 11000) {
            // Duplicate key error
            res.status(400).json({ message: 'Duplicate key error' });
        } else {
            res.status(500).json({ message: 'Database error' });
            console.log(err)
        }
    }
};


const createRepeat = async (req, res) => {
    try {
        const { name, value, status } = req.body;

        // Check if a Repeat with the same name exists
        const existingNameRepeat = await Repeat.findOne({ name });
        if (existingNameRepeat) {
            return res.status(400).json({
                message: 'Repeat with the same name already exists',
                status: 'failed',
            });
        }

        // Check if a Repeat with the same value exists
        const existingValueRepeat = await Repeat.findOne({ value });
        if (existingValueRepeat) {
            return res.status(400).json({
                message: 'Repeat with the same value already exists',
                status: 'failed',
            });
        }

        const newRepeat = new Repeat({
            name: name,
            value: value,
            status: status
        });

        await newRepeat.save();

        res.status(201).json({
            message: 'Repeat created successfully',
            status: 'Success',
        });
    } catch (err) {
        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(error => error.message);
            res.status(400).json({ message: 'Validation error', errors });
        } else if (err.name === 'MongoError' && err.code === 11000) {
            // Duplicate key error
            res.status(400).json({ message: 'Duplicate key error' });
        } else {
            res.status(500).json({ message: 'Database error', status: 'failed', error: err });
        }
    }
};
const createTask = async (req, res) => {
    try {
        const { name, value, status } = req.body;

        // Check if a task with the same name exists
        const existingNameTask = await Task.findOne({ name });
        if (existingNameTask) {
            return res.status(400).json({
                message: 'Task with the same name already exists',
                status: 'failed',
            });
        }

        // Check if a task with the same value exists
        const existingValueTask = await Task.findOne({ value });
        if (existingValueTask) {
            return res.status(400).json({
                message: 'Task with the same value already exists',
                status: 'failed',
            });
        }

        const newTask = new Task({
            name: name,
            value: value,
            status: status
        });

        await newTask.save();

        res.status(201).json({
            message: 'Task created successfully',
            status: 'Success',
        });
    } catch (err) {
        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(error => error.message);
            res.status(400).json({ message: 'Validation error', errors });
        } else if (err.name === 'MongoError' && err.code === 11000) {
            // Duplicate key error
            res.status(400).json({ message: 'Duplicate key error' });
        } else {
            res.status(500).json({ message: 'Database error', status: 'failed', error: err });
        }
    }
};
const createMessageType = async (req, res) => {
    try {
        const { name, value, status } = req.body;

        // Check if a MessageType with the same name exists
        const existingNameMessageType = await MessageType.findOne({ name });
        if (existingNameMessageType) {
            return res.status(400).json({
                message: 'MessageType with the same name already exists',
                status: 'failed',
            });
        }

        // Check if a MessageType with the same value exists
        const existingValueMessageType = await MessageType.findOne({ value });
        if (existingValueMessageType) {
            return res.status(400).json({
                message: 'MessageType with the same value already exists',
                status: 'failed',
            });
        }

        const newTask = new MessageType({
            name: name,
            value: value,
            status: status
        });

        await newTask.save();

        res.status(201).json({
            message: 'MessageType created successfully',
            status: 'Success',
        });
    } catch (err) {
        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(error => error.message);
            res.status(400).json({ message: 'Validation error', errors });
        } else if (err.name === 'MongoError' && err.code === 11000) {
            // Duplicate key error
            res.status(400).json({ message: 'Duplicate key error' });
        } else {
            res.status(500).json({ message: 'Database error', status: 'failed', error: err });
        }
    }
};
const createPriority = async (req, res) => {
    try {
        const { name, value, status } = req.body;

        // Check if a Priority with the same name exists
        const existingNamePriority = await Priority.findOne({ name });
        if (existingNamePriority) {
            return res.status(400).json({
                message: 'Priority with the same name already exists',
                status: 'failed',
            });
        }

        // Check if a Priority with the same value exists
        const existingValuePriority = await Priority.findOne({ value });
        if (existingValuePriority) {
            return res.status(400).json({
                message: 'Priority with the same value already exists',
                status: 'failed',
            });
        }

        const newPriority = new Priority({
            name: name,
            value: value,
            status: status
        });

        await newPriority.save();

        res.status(201).json({
            message: 'Priority created successfully',
            status: 'Success',
        });
    } catch (err) {
        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(error => error.message);
            res.status(400).json({ message: 'Validation error', errors });
        } else if (err.name === 'MongoError' && err.code === 11000) {
            // Duplicate key error
            res.status(400).json({ message: 'Duplicate key error' });
        } else {
            res.status(500).json({ message: 'Database error', status: 'failed', error: err });
        }
    }
};

// Get all work items
const getAllWork = async (req, res) => {
    const userId = req.query.userId
    try {
        const workItems = await Work.find({userId});
        if (workItems.length === 0) {
            return res.status(404).json({ message: "No work items found.", status: "failed", });
        }
        res.status(200).json({
            status: "Success",
            data: workItems
        });
    } catch (err) {
        res.status(500).json({ error: "Internal server error." });
    }
};
const getWorkByIdE = async (req, res) => {
    try {
        const id = req.query.id; // Access the 'id' query parameter
        const workItem = await Work.findById(id);
        console.log(workItem)

        if (!workItem) {
            return res.status(404).json({ message: "Work item not found.", status: "failed" });
        }

        const task = await Task.findOne({ name: workItem.tasks }, { _id: 0, value: 1 });
        const WorkPriority = await Priority.findOne({ name: workItem.workPriority }, { _id: 0, value: 1 });
        const RepeatName = await Repeat.findOne({ name: workItem.repeat }, { _id: 0, value: 1 });
        const alertMessageType = await MessageType.findOne({ name: workItem.alertMedium }, { _id: 0, value: 1 });

        res.status(200).json({
            status: "Success",
            data: {

                _id: workItem._id,
                startDate: workItem.startDate,
                startTime: workItem.startTime,
                endDate: workItem.endDate,
                endTime: workItem.endTime,
                tasks: task.value,
                remark: workItem.remark,
                document: workItem.document,
                repeat: RepeatName.value,
                alertMedium: alertMessageType.value,
                workPriority: WorkPriority.value,
                __v: 0

            }
        });
    } catch (err) {
        if (err.name === 'CastError') {
            // Invalid ID format
            return res.status(400).json({ message: "Invalid ID format.", status: "failed" });
        }
        res.status(500).json({ error: "Internal server error." });
    }
};
const getWorkByIdW = async (req, res) => {
    try {
        const id = req.query.id; // Access the 'id' query parameter
        const workItem = await Work.findById(id);
        // console.log(workItem)

        if (!workItem) {
            return res.status(404).json({ message: "Work item not found.", status: "failed" });
        }

        // const task = await Task.findOne({ value: workItem.tasks }, { _id: 0, name: 1 });
        // const WorkPriority = await Priority.findOne({ value: workItem.workPriority }, { _id: 0, name: 1 });
        // const RepeatName = await Repeat.findOne({ value: workItem.repeat }, { _id: 0, name: 1 });
        // const alertMessageType = await MessageType.findOne({ value: workItem.alertMedium }, { _id: 0, name: 1 });

        res.status(200).json({
            status: "Success",
            // data: {

            //     _id: workItem._id,
            //     startDate: workItem.startDate,
            //     startTime: workItem.startTime,
            //     endDate: workItem.endDate,
            //     endTime: workItem.endTime,
            //     tasks: task.name,
            //     remark: workItem.remark,
            //     document: workItem.document,
            //     repeat: RepeatName.name,
            //     alertMedium: alertMessageType.name,
            //     workPriority: WorkPriority.name,
            //     __v: 0

            // }
            data: workItem
        });
    } catch (err) {
        if (err.name === 'CastError') {
            // Invalid ID format
            return res.status(400).json({ message: "Invalid ID format.", status: "failed" });
        }
        res.status(500).json({ error: "Internal server error." });
    }
};


// Get all Task items
const getTasks = async (req, res) => {
    try {
        const workItems = await Task.find();
        if (workItems.length === 0) {
            return res.status(404).json({ message: "No work items found.", status: "failed", });
        }
        res.status(200).json({
            status: "Success",
            data: workItems
        });
    } catch (err) {
        res.status(500).json({ error: "Internal server error." });
    }
};

// Get all Repeat items
const getRepeat = async (req, res) => {
    try {
        const repeatItems = await Repeat.find();
        if (repeatItems.length === 0) {
            return res.status(404).json({ message: "No Repeat items found.", status: "failed", });
        }
        res.status(200).json({
            status: "Success",
            data: repeatItems
        });
    } catch (err) {
        res.status(500).json({ error: "Internal server error." });
    }
};

// Get all Repeat items
const getMessageType = async (req, res) => {
    try {
        const getMessageTypeItems = await MessageType.find();
        if (getMessageTypeItems.length === 0) {
            return res.status(404).json({ message: "No MessageType items found.", status: "failed", });
        }
        res.status(200).json({
            status: "Success",
            data: getMessageTypeItems
        });
    } catch (err) {
        res.status(500).json({ error: "Internal server error." });
    }
};

// Get all Priority items
const getPriority = async (req, res) => {
    try {
        const getPriority = await Priority.find();
        if (getPriority.length === 0) {
            return res.status(404).json({ message: "No Priority items found.", status: "failed", });
        }
        res.status(200).json({
            status: "Success",
            data: getPriority
        });
    } catch (err) {
        res.status(500).json({ error: "Internal server error." });
    }
};
// Get all dashboard card data
const getDashboardData = async (req, res) => {
    const { userId } = req.query
    try {
        let totalWork;
        let completeWork;
        let inCompleteWork;
        let todayWork;


        totalWork = await Work.countDocuments({ userId: userId });
        // today data 
        const todayStart = moment().startOf('day');
        const todayEnd = moment().endOf('day');
        todayWork = await Work.countDocuments({
            createdAt: { $gte: todayStart.format(), $lte: todayEnd.format() }, userId: userId
        });

        // data completed
        completeWork = await Work.countDocuments({ status: 'completed', userId: userId });

        // data created
        inCompleteWork = await Work.countDocuments({ status: 'created', userId: userId });


        res.status(200).json({
            status: "Success",
            data: {
                totalWork: totalWork,
                completeWork: completeWork,
                inCompleteWork: inCompleteWork,
                todayWork: todayWork,
            }
        });
    } catch (err) {
        res.status(500).json({ error: "Internal server error." });
    }
};
const getCompleteWork = async (req, res) => {
    try {
        const userId = req.query.userId;

        // Validate userId - Check if it's a valid ObjectId
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                status: "failed",
                message: "Invalid user ID provided"
            });
        }

        // Attempt to find work data that matches the user ID and has a status of 'completed'
        const completeWork = await Work.find({ userId, status: 'completed' });

        // If no matching work data is found, respond with a 404 status
        if (!completeWork || completeWork.length === 0) {
            return res.status(404).json({
                status: "failed",
                message: "No 'completed' work data found for the provided user ID"
            });
        }

        // If matching work data is found, respond with a 200 status and the data
        res.status(200).json({
            status: "Success",
            data: completeWork,
        });

    } catch (error) {
        console.error(error);

        // Handle different types of errors
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                status: "failed",
                message: "Validation error. Please provide valid data."
            });
        }

        // Handle database errors
        if (error.name === 'MongoError' || error.name === 'CastError') {
            return res.status(500).json({
                status: "failed",
                message: "Internal server error. Please try again later."
            });
        }

        // Catch-all error response
        res.status(500).json({ error: "Internal server error." });
    }
};

const getCreateWork = async (req, res) => {
    try {
        const userId = req.query.userId;

        // Check if userId is not provided or is not a valid ObjectId (assuming you're using MongoDB ObjectId)
        if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                status: "failed",
                message: "Invalid user ID provided"
            });
        }

        // Attempt to find work data that matches the user ID and has a status of 'created'
        const completeWork = await Work.find({ userId, status: 'created' });

        // If no matching work data is found, respond with a 404 status
        if (!completeWork || completeWork.length === 0) {
            return res.status(404).json({
                status: "failed",
                message: "No 'created' work data found for the provided user ID"
            });
        }

        // If matching work data is found, respond with a 200 status and the data
        return res.status(200).json({
            status: "Success",
            data: completeWork
        });

    } catch (err) {
        // If an error occurs during the process, respond with a 500 status and an error message
        console.error(err);
        return res.status(500).json({ error: "Internal server error." });
    }
};

const getDonut = async (req, res) => {

    const { day, userId } = req.query;
    // today data          
    const DaysAgo = moment().subtract(day, 'days').toDate();
    try {
        let totalWork;
        let completeWork;
        let inCompleteWork;

        // Query for documents created in 
        const query = { createdAt: { $gte: DaysAgo }, userId: userId };
        totalWork = await Work.countDocuments(query)

        // data completed
        completeWork = await Work.countDocuments({ status: 'completed', createdAt: { $gte: DaysAgo }, userId: userId });

        // data inComplete
        inCompleteWork = await Work.countDocuments({ status: 'created', createdAt: { $gte: DaysAgo }, userId: userId });



        res.status(200).json({
            status: "Success",
            data: {
                totalWork: totalWork,
                completeWork: completeWork,
                inCompleteWork: inCompleteWork,
            }
        });
    } catch (err) {
        res.status(500).json({ error: "Internal server error.", err });
    }
};
const updateWork = async (req, res) => {

    const  _id  = req.query.workId;
    const status = req.body.status
    try {
        // Find the work by ID and update the data
        const updateWork = await Work.findByIdAndUpdate(_id, {status}, { new: true });


        res.status(200).json({
            status: "Success",
            message:"Work update successfully",
            data: {
                updateWork
            }
        });
    } catch (err) {
        res.status(500).json({ error: "Internal server error.", err });
    }
};


export { updateWork, getDonut, getCreateWork, getCompleteWork, getDashboardData, getAllWork, createPriority, getPriority, getWorkByIdW, getWorkByIdE, createWork, getTasks, createTask, getRepeat, createRepeat, createMessageType, getMessageType }
