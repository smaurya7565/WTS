import moment from 'moment'
import schedule from 'node-schedule'
import nodemailer from 'nodemailer'
import User from '../Models/SuperAdmin/users.js'
import dotenv from 'dotenv'
dotenv.config();



const adminList = async (req, res) => {
    try {
        const adminList = await User.find();
        let sendList = adminList.filter((x) => {
            return x.usertype != "super_admin"
        })

        if (!sendList) {
            res.status(404).json({ status: "Fail", message: 'User Not Found' });
        }
        res.status(200).json({ status: "Success", message: 'User Found', data: sendList });

    } catch (err) {
        console.error(error);
        return res.status(500).json({ status: "Error", message: 'Internal server error' });
    }
};



export { adminList }
