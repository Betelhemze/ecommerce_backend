import {registerUser} from "../controller/authController.js"
import { Router } from "express";

const router = Router();

router.post('/register', registerUser);

export default router;