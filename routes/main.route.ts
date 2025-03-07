import { Router } from "express";
import { getMain } from "../controllers/main.controller"

const router:Router = Router();

router.get('/', getMain)

export default router;