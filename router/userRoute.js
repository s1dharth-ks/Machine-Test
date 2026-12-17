import { Router } from "express";
import { login, Register } from "../controller/userController.js";

const router = Router()

router.post("/reg",Register)
router.post("/login",login)

export default router