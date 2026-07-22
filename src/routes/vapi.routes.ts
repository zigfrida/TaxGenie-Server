import { Router } from "express";
import * as AssistantController from "../controllers/assistant.controller";

const router = Router();

router.get("/", AssistantController.getAllAssistants);

export default router;
