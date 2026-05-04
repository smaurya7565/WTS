import express from "express"
import bodyParser from "body-parser";
import jwt from "jsonwebtoken"
import User from "../Models/SuperAdmin/users.js"
import bcrypt from "bcrypt"
import nodemailer from "nodemailer"
import dotenv from "dotenv"
import fs from "fs"
import path from "path";
dotenv.config();

const sendByEmailId = process.env.emailID
const EmailKey = process.env.passKey
const toSendEmail = process.env.toSendEmail
const secretKey = process.env.SECRET_KEY || "WorkTimeSuduler"

// Function to generate a random password
const generateRandomPassword = () => {
    const randomPassword = Math.random().toString(36).slice(-8);
    return randomPassword;
};

const emailTemplate = (email, password, firstname) => {
    let templatePath;
    try {
        const __dirname = path.resolve();
        templatePath = path.join(__dirname, 'src/template', 'password-template.html');
    } catch (error) {
       console.log(error)
       return null;

    }
    let emailTemplate;
    try {
        emailTemplate = fs.readFileSync(templatePath, 'utf8');
        // Define dynamic data
        const data = {
            name: firstname,
            username: email,
            pass: password
        };
        console.log(data)

        // Replace placeholders with dynamic data
        for (const key in data) {
            const placeholder = `{{${key}}}`;
            emailTemplate = emailTemplate.replace(new RegExp(placeholder, 'g'), data[key]);
        }
        return emailTemplate;

    } catch (error) {
        console.error('Error reading the template file:', error);
    }
}

// Function to send email
const sendEmail = async (email, password, firstname) => {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: sendByEmailId,
            pass: EmailKey,
        }
    });
    const mailOptions = {
        from: sendByEmailId,
        to: email,
        subject: "Your Randomly Generated Password",
        html: emailTemplate(email, password, firstname),
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Email sent to ${email}`);
    } catch (error) {
        console.error(`Error sending email to ${email}:`, error);
        throw error; // Re-throw to handle it in signUp
    }
};


const signIn = async (req, res) => {
    // const jwt = require('jsonwebtoken');
    // const secretKey = process.env.SECRET_KEY;

    // const payload = {
    //     userId: 123,
    //     username: 'example_user'
    // };


    try {
        const { username, password } = req.body;

        // Find the user by username
        const foundUser = await User.findOne({ emailid: username });

        // If user not found
        if (!foundUser) {
            return res.status(401).json({ message: 'User not found' });
        }

        // Compare passwords 
        const isPasswordValid = await bcrypt.compare(password, foundUser.password);

        // If password is incorrect
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Incorrect password' });
        }

        const payload = {
            username,
            role: foundUser.usertype,
            id: foundUser.id,
        };

        // Generate a JWT token         
        const token = jwt.sign(payload, secretKey, { expiresIn: '1h' });


        // res.json({ token });
        return res.status(200).json({
            status: "Success",
            message: 'User Login successfully',
            data: foundUser, token
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};



// Admin registration
const signUp = async (req, res) => {
    try {
        const { usertype, firstname, lastname, dob, emailid, mobile, fathername, address, city, state, country, zipcode, imageurl } = req.body;

        // Generate a random password
        const randomPassword = generateRandomPassword();
        // const randomPassword = "Admin@123"

        // Hash the password
        const hashedPassword = await bcrypt.hash(randomPassword, 10);

        // Check if emailid, mobile is already taken
        const existingEmail = await User.findOne({ emailid });
        const existingMobile = await User.findOne({ mobile });

        if (existingEmail) {
            return res.status(400).json({ status: "Fail", message: 'Email Id already Taken' });
        }

        if (existingMobile) {
            return res.status(400).json({ status: "Fail", message: 'Mobile Number already Taken' });
        }

        // Create a new user with hashed password
        const newUser = new User({
            usertype,
            firstname,
            lastname,
            dob,
            emailid,
            mobile,
            fathername,
            address,
            city,
            state,
            country,
            zipcode,
            imageurl,
            password: hashedPassword
        });

        // Save the user to the database
        await newUser.save();

        // Send email with random password
        await sendEmail(emailid, randomPassword, firstname);

        return res.status(200).json({ status: "Success", message: 'User registered successfully' });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ status: "Error", message: 'Internal server error' });
    }
};


export { signIn, signUp }
