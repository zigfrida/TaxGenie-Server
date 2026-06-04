import { Router } from "express";
import * as TaxProfileController from "../controllers/taxprofile.controller";

const router = Router();

router.get("/", TaxProfileController.getAll);

router.post("/profile", TaxProfileController.getSecurityProfile);

router.post("/verify", TaxProfileController.verifySecurityAnswer);

export default router;
