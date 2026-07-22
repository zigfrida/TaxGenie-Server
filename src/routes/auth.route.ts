import { Router } from "express";
import { getAuthToken } from "../controllers/auth.controller";

const router = Router();

router.post("/token", getAuthToken);

export default router;
