import express from "express"
import { signIn } from "../Controllers/superAdminLoginController.js";

const router = express.Router();

router.post('/login', signIn);


export default router
