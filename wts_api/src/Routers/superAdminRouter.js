// const express = require('express');
import express from "express"
import  { adminList } from "../Controllers/superAdminInfoController.js"
import { signUp } from "../Controllers/superAdminLoginController.js";
import { createCity, createCountry, createState, getCityID, getCountry, getSateByID } from "../Controllers/superAdminSettingController.js";
import verifyToken from '../Middleware/authMiddleware.js'

const router = express.Router();




// post(Create)
router.post("/states/create", verifyToken,    createState)
router.post("/city/create", verifyToken,    createCity)
router.post("/country/create", verifyToken,    createCountry)
router.post('/createUser', verifyToken, signUp);


// get(Get Data)
router.get("/country", verifyToken,    getCountry)
router.get('/states', verifyToken,    getSateByID)
router.get('/city', verifyToken,    getCityID)
router.get('/adminList', verifyToken,  adminList);

export default router;
